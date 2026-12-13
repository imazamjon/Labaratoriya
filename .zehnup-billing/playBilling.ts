import { eskizConfigured, jwtSecret } from './config';
import { b64urlEncode, sha256Hex, utf8 } from './crypto';
import { HttpError, json, readJson } from './http';
import type { RouteContext } from './router';
import type { Env } from './types';
import { requireUser } from './users';

const PACKAGE = 'uz.zehnup.app';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const API = 'https://androidpublisher.googleapis.com/androidpublisher/v3/applications/' + PACKAGE;
const unavailable = 'Google Play to‘lovi hozircha mavjud emas';
type Product = { id: string; item: string };
type Receipt = { productId?: string; purchaseState?: number; acknowledgementState?: number; consumptionState?: number; refundableQuantity?: number; obfuscatedExternalAccountId?: string };
type Stored = { token: string; product_id: string };
let access: { credential: string; token: string; expiry: number } | undefined;

function catalog(env: Env): Product[] {
  if (!env.PLAY_BILLING_SERVICE_ACCOUNT || !env.PLAY_BILLING_PRODUCTS) return [];
  try {
    const mapping: unknown = JSON.parse(env.PLAY_BILLING_PRODUCTS);
    if (!mapping || typeof mapping !== 'object' || Array.isArray(mapping)) return [];
    const entries = Object.entries(mapping);
    if (entries.length > 50 || new Set(entries.map(([, item]) => item)).size !== entries.length) return [];
    return entries.flatMap(([id, item]) =>
      /^[a-z0-9][a-z0-9_.]{0,99}$/.test(id) && typeof item === 'string' && /^(?:all:)?[a-z0-9-]{1,60}$/.test(item)
        ? [{ id, item }] : [],
    );
  } catch {
    return [];
  }
}

const accountId = (env: Env, id: string) => sha256Hex(jwtSecret(env) + ':play:' + id);

async function accessToken(env: Env): Promise<string> {
  const credential = env.PLAY_BILLING_SERVICE_ACCOUNT;
  if (!credential) throw new HttpError(503, unavailable);
  if (access?.credential === credential && access.expiry > Date.now()) return access.token;
  try {
    const { client_email, private_key } = JSON.parse(credential) as { client_email: string; private_key: string };
    const keyBytes = Uint8Array.from(atob(private_key.replace(/-----[^-]+-----|\s/g, '')), (x) => x.charCodeAt(0));
    const key = await crypto.subtle.importKey('pkcs8', keyBytes, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
    const iat = Math.floor(Date.now() / 1000);
    const claims = { iss: client_email, scope: 'https://www.googleapis.com/auth/androidpublisher', aud: TOKEN_URL, iat, exp: iat + 3600 };
    const assertion = b64urlEncode(utf8('{"alg":"RS256","typ":"JWT"}')) + '.' + b64urlEncode(utf8(JSON.stringify(claims)));
    const signature = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, utf8(assertion));
    const response = await fetch(TOKEN_URL, {
      method: 'POST',
      body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: assertion + '.' + b64urlEncode(new Uint8Array(signature)) }),
      signal: AbortSignal.timeout(4000),
    });
    const data = await response.json() as { access_token?: string; expires_in?: number };
    if (!response.ok || !data.access_token) throw new Error('OAuth failed');
    access = { credential, token: data.access_token, expiry: Date.now() + Math.max(0, (data.expires_in ?? 0) - 60) * 1000 };
    return data.access_token;
  } catch {
    throw new HttpError(503, unavailable);
  }
}

const receiptUrl = (id: string, token: string) => API + '/purchases/products/' + encodeURIComponent(id) + '/tokens/' + encodeURIComponent(token);

async function google(url: string, token: string, method = 'GET') {
  try {
    return await fetch(url, { method, headers: { Authorization: 'Bearer ' + token, ...(method === 'POST' ? { 'Content-Type': 'application/json' } : {}) },
      body: method === 'POST' ? '{}' : undefined, signal: AbortSignal.timeout(4000) });
  } catch {
    throw new HttpError(503, unavailable);
  }
}

export async function publicSmsStatus({ env }: RouteContext) {
  return json({ available: eskizConfigured(env) });
}

export async function playCatalog({ req, env }: RouteContext) {
  const me = await requireUser(req, env);
  return json({ accountId: await accountId(env, me.id), products: catalog(env) });
}

const revoked = (receipt: Receipt) => receipt.purchaseState === 1 || receipt.refundableQuantity === 0;

export async function verifyPlayPurchase({ req, env }: RouteContext) {
  const me = await requireUser(req, env);
  const { productId, purchaseToken } = await readJson(req);
  if (typeof productId !== 'string' || typeof purchaseToken !== 'string' || purchaseToken.length < 1 || purchaseToken.length > 4096) {
    throw new HttpError(400, 'Xarid ma’lumotlari noto‘g‘ri');
  }
  const product = catalog(env).find(({ id }) => id === productId);
  if (!product) throw new HttpError(404, 'Mahsulot topilmadi');
  const bearer = await accessToken(env);
  const url = receiptUrl(product.id, purchaseToken);
  const response = await google(url, bearer);
  if (!response.ok) throw new HttpError(response.status === 400 || response.status === 404 ? 400 : 503, 'Google Play xaridni tasdiqlamadi');
  const receipt = await response.json() as Receipt;
  if (receipt.obfuscatedExternalAccountId !== await accountId(env, me.id) || (receipt.productId && receipt.productId !== product.id)) {
    throw new HttpError(409, 'Xarid boshqa ZehnUp hisobiga tegishli');
  }
  if (receipt.purchaseState === 2) return json({ state: 'pending' });
  if (receipt.purchaseState !== 0 || revoked(receipt) || receipt.consumptionState !== 0) throw new HttpError(400, 'Xarid faol emas');

  // Persist ownership before acknowledging. A retry can complete an interrupted acknowledgement.
  await env.DB.prepare('INSERT INTO play_purchases (token, user_id, product_id, item, checked_at) VALUES (?1, ?2, ?3, ?4, ?5) ON CONFLICT(token) DO NOTHING')
    .bind(purchaseToken, me.id, product.id, product.item, Date.now()).run();
  const owner = await env.DB.prepare('SELECT user_id, item, product_id FROM play_purchases WHERE token = ?1').bind(purchaseToken)
    .first<{ user_id: string | null; item: string; product_id: string }>();
  if (owner?.user_id !== me.id || owner.item !== product.item || owner.product_id !== product.id) throw new HttpError(409, 'Xarid boshqa hisobga bog‘langan');
  if (receipt.acknowledgementState !== 1) {
    const ack = await google(url + ':acknowledge', bearer, 'POST');
    if (!ack.ok) {
      // A second device may have acknowledged this same purchase concurrently.
      const again = await google(url, bearer);
      if (!again.ok || (await again.json() as Receipt).acknowledgementState !== 1) throw new HttpError(503, 'Xaridni tasdiqlash davom etmoqda. Xaridni tiklashni bosing.');
    }
  }
  await env.DB.prepare('UPDATE play_purchases SET active = 1, checked_at = ?2 WHERE token = ?1').bind(purchaseToken, Date.now()).run();
  return json({ state: 'active', item: product.item });
}

export async function refreshPlayPurchases(env: Env, userId: string) {
  if (!env.PLAY_BILLING_SERVICE_ACCOUNT) return;
  const now = Date.now();
  const { results } = await env.DB.prepare('SELECT token, product_id FROM play_purchases WHERE user_id = ?1 AND active = 1 AND checked_at < ?2 ORDER BY checked_at LIMIT 5')
    .bind(userId, now - 60_000).all<Stored>();
  if (!results.length) return;
  const bearer = await accessToken(env);
  await Promise.all(results.map(async ({ token, product_id }) => {
    const response = await google(receiptUrl(product_id, token), bearer);
    if (!response.ok) return;
    const receipt = await response.json() as Receipt;
    if (receipt.purchaseState === 0 || revoked(receipt)) {
      await env.DB.prepare('UPDATE play_purchases SET active = ?2, checked_at = ?3 WHERE token = ?1')
        .bind(token, +!revoked(receipt), now).run();
    }
  }));
}
