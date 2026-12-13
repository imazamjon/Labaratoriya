// ../zehnup/zehnup/server/src/messages.ts
var MSG = {
  // fixed by docs/API.md
  tooMany: "Juda ko\u2018p urinish. Birozdan so\u2018ng qayta urinib ko\u2018ring",
  wrongCode: "Kod noto\u2018g\u2018ri",
  expired: "Kod muddati tugagan, qayta yuboring",
  relogin: "Qayta kiring",
  // general
  badRequest: "So\u2018rov noto\u2018g\u2018ri",
  tooLarge: "So\u2018rov juda katta",
  notFound: "Topilmadi",
  methodNotAllowed: "Bu so\u2018rov turi qo\u2018llab-quvvatlanmaydi",
  server: "Serverda xatolik. Birozdan so\u2018ng qayta urinib ko\u2018ring",
  notConfigured: "Server sozlanmagan",
  conflict: "Ma\u2019lumot o\u2018zgardi, qayta urinib ko\u2018ring",
  // auth
  badPhone: "Telefon raqam noto\u2018g\u2018ri. Masalan: +998901234567",
  smsFailed: "SMS yuborib bo\u2018lmadi. Birozdan so\u2018ng qayta urinib ko\u2018ring",
  /** POST /auth/firebase: missing / invalid / expired Firebase ID token */
  badIdToken: "Kirish ma\u2019lumoti noto\u2018g\u2018ri yoki muddati tugagan. Qayta kiring",
  // payments
  badItem: "Bunday mahsulot topilmadi",
  alreadyOwned: "Bu etap allaqachon sotib olingan",
  badProvider: "Bu to\u2018lov usuli hozircha mavjud emas",
  orderNotFound: "Buyurtma topilmadi",
  devPayOnly: "Test to\u2018lovi faqat sinov rejimida ishlaydi",
  // profile
  badName: "Ism 2 tadan 24 tagacha belgidan iborat bo\u2018lsin",
  badAvatar: "Avatar noto\u2018g\u2018ri",
  badPushToken: "Push token noto\u2018g\u2018ri",
  // friends
  badFriendCode: "Kod 6 ta belgidan iborat bo\u2018lishi kerak",
  ownCode: "Bu sizning o\u2018z kodingiz",
  unknownCode: "Bunday kodli foydalanuvchi topilmadi",
  alreadyFriends: "Bu do\u2018st allaqachon qo\u2018shilgan",
  // battles
  notFriend: "Faqat do\u2018stlaringizni battle\u2019ga chaqirish mumkin",
  battleNotFound: "Battle topilmadi",
  notPlayer: "Siz bu battle ishtirokchisi emassiz",
  badLang: "Til noto\u2018g\u2018ri (en yoki ru)",
  badSeed: "Seed noto\u2018g\u2018ri",
  badWords: "So\u2018zlar soni 1 tadan 20 tagacha bo\u2018lishi kerak",
  battleDeclined: "Bu battle rad etilgan",
  battleFinished: "Bu battle allaqachon yakunlangan",
  alreadyScored: "Natijangiz allaqachon yuborilgan",
  badScore: "Natija noto\u2018g\u2018ri",
  onlyOpponentDeclines: "Faqat chaqirilgan o\u2018yinchi rad eta oladi",
  alreadyPlayed: "Siz allaqachon o\u2018ynagansiz, endi rad etib bo\u2018lmaydi",
  // xp & leaderboard
  badXp: "XP miqdori 1 dan 500 gacha bo\u2018lishi kerak",
  badPeriod: "period faqat day yoki week bo\u2018lishi mumkin",
  badScope: "scope faqat friends yoki all bo\u2018lishi mumkin",
  /** Shown instead of a name for users who have not picked one yet (Profile/LeaderRow name is a string). */
  defaultName: "Foydalanuvchi",
  // admin panel: auth & roles
  badAdminCredentials: "Login yoki parol noto\u2018g\u2018ri",
  adminLocked: "Juda ko\u2018p xato urinish. 15 daqiqadan so\u2018ng qayta urinib ko\u2018ring",
  forbidden: "Bu amal uchun ruxsat yo\u2018q",
  superOnly: "Bu amal faqat bosh admin uchun",
  // content
  badLangCode: "Til noto\u2018g\u2018ri (en yoki ru)",
  langNotFound: "Til topilmadi",
  stageNotFound: "Bosqich topilmadi",
  wordNotFound: "So\u2018z topilmadi",
  badStageTitle: "Bosqich nomi 1 tadan 80 tagacha belgidan iborat bo\u2018lsin",
  badNumber: (field) => `\u201C${field}\u201D maydoni noto\u2018g\u2018ri son`,
  badText: (field) => `\u201C${field}\u201D maydoni noto\u2018g\u2018ri yoki juda uzun`,
  badBool: (field) => `\u201C${field}\u201D maydoni true yoki false bo\u2018lishi kerak`,
  wordRequired: "So\u2018z va tarjima majburiy",
  badMnemonic: "Mnemonika noto\u2018g\u2018ri: izoh (hint) majburiy, highlight so\u2018z harflari oralig\u2018ida bo\u2018lsin",
  badQuiz: "Test noto\u2018g\u2018ri: savol majburiy, 2\u20136 ta variant, javob variantlar ichida bo\u2018lsin",
  stageLangMismatch: "So\u2018zni faqat shu tildagi bosqichga ko\u2018chirish mumkin",
  nothingToUpdate: "O\u2018zgartirish uchun maydon yuborilmadi",
  // media
  mediaNotConfigured: "Media ombori (R2) sozlanmagan",
  badMediaType: "Fayl turi qo\u2018llab-quvvatlanmaydi",
  mediaTooLarge: (mb) => `Fayl juda katta (ko\u2018pi bilan ${mb} MB)`,
  lengthRequired: "Fayl hajmi (Content-Length) ko\u2018rsatilmagan",
  emptyFile: "Fayl bo\u2018sh",
  badRange: "So\u2018ralgan oraliq noto\u2018g\u2018ri",
  // centers / admins / groups
  orgNotFound: "O\u2018quv markaz topilmadi",
  orgRequired: "O\u2018quv markaz tanlanmagan",
  badOrgName: "Markaz nomi 2 tadan 80 tagacha belgidan iborat bo\u2018lsin",
  badColor: "Rang #RRGGBB ko\u2018rinishida bo\u2018lsin",
  badLangs: "Tillar ro\u2018yxati noto\u2018g\u2018ri (en, ru)",
  badSeats: "O\u2018rinlar soni musbat butun son yoki bo\u2018sh bo\u2018lsin",
  badExpires: "Muddat noto\u2018g\u2018ri (millisekund yoki bo\u2018sh)",
  adminNotFound: "Admin topilmadi",
  badAdminLogin: "Login 3\u201332 belgi: lotin harflari, raqamlar, nuqta, _ yoki -",
  badAdminPassword: "Parol kamida 8 belgidan iborat bo\u2018lsin",
  badAdminName: "Ism 2 tadan 60 tagacha belgidan iborat bo\u2018lsin",
  badRole: "Rol noto\u2018g\u2018ri (super yoki center)",
  loginTaken: "Bu login band",
  cannotDeleteSelf: "O\u2018zingizni o\u2018chira olmaysiz",
  envAdminReadonly: "Bu admin server sozlamalaridan olinadi, uni bu yerda o\u2018zgartirib bo\u2018lmaydi",
  groupNotFound: "Guruh topilmadi",
  badGroupName: "Guruh nomi 1 tadan 60 tagacha belgidan iborat bo\u2018lsin",
  // students (app)
  badGroupCode: "Guruh kodi 6 ta belgidan iborat bo\u2018lishi kerak",
  unknownGroupCode: "Bunday kodli guruh topilmadi",
  orgInactive: "O\u2018quv markaz faol emas yoki litsenziya muddati tugagan",
  noSeats: "O\u2018quv markazda bo\u2018sh o\u2018rin qolmagan",
  badProgress: "Natija ma\u2019lumotlari noto\u2018g\u2018ri"
};

// ../zehnup/zehnup/server/src/http.ts
var CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, HEAD, POST, PUT, DELETE, OPTIONS",
  // Content-Type: JSON and raw media uploads; If-None-Match: GET /content, /media; Range: audio seeking
  "Access-Control-Allow-Headers": "Authorization, Content-Type, If-None-Match, Range",
  // so web clients can read them (ETag caching of /content, partial audio responses)
  "Access-Control-Expose-Headers": "ETag, Content-Length, Content-Range, Accept-Ranges",
  "Access-Control-Max-Age": "86400"
};
var HttpError = class extends Error {
  status;
  headers;
  constructor(status, message, headers) {
    super(message);
    this.status = status;
    this.headers = headers;
  }
};
function json(data, status = 200, extraHeaders) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...CORS_HEADERS,
      ...extraHeaders
    }
  });
}
var MAX_BODY = 16 * 1024;
async function readJson(req) {
  const text = await req.text();
  if (text.length > MAX_BODY) throw new HttpError(413, MSG.tooLarge);
  if (!text.trim()) return {};
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new HttpError(400, MSG.badRequest);
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) throw new HttpError(400, MSG.badRequest);
  return data;
}

// ../zehnup/zehnup/server/src/config.ts
var OTP_TTL_MS = 5 * 60 * 1e3;
var OTP_RESEND_MS = 60 * 1e3;
var OTP_KEEP_MS = 24 * 60 * 60 * 1e3;
var isProduction = (env) => env.ENVIRONMENT === "production";
var eskizConfigured = (env) => !!(env.ESKIZ_EMAIL && env.ESKIZ_PASSWORD);
var DEV_JWT_SECRET = "zehnup-local-dev-only-secret-do-not-use-in-production";
var warnedDevSecret = false;
function jwtSecret(env) {
  if (env.JWT_SECRET) return env.JWT_SECRET;
  if (!isProduction(env)) {
    if (!warnedDevSecret) {
      console.warn("JWT_SECRET is not set: using the built-in development secret (never do this in production).");
      warnedDevSecret = true;
    }
    return DEV_JWT_SECRET;
  }
  console.error("JWT_SECRET is not set. Run: npx wrangler secret put JWT_SECRET");
  throw new HttpError(500, MSG.notConfigured);
}

// ../zehnup/zehnup/server/src/crypto.ts
var enc = new TextEncoder();
function utf8(s) {
  return enc.encode(s);
}
function toHex(buf) {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function sha256Hex(s) {
  return toHex(await crypto.subtle.digest("SHA-256", utf8(s)));
}
function b64urlEncode(bytes) {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function b64urlDecode(s) {
  if (!/^[A-Za-z0-9_-]*$/.test(s)) return null;
  try {
    const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - s.length % 4) % 4));
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  } catch {
    return null;
  }
}

// ../zehnup/zehnup/server/src/jwt.ts
var TOKEN_TTL_SECONDS = 90 * 24 * 60 * 60;
var ADMIN_TOKEN_TTL_SECONDS = 12 * 60 * 60;
var HEADER = b64urlEncode(utf8(JSON.stringify({ alg: "HS256", typ: "JWT" })));
var cached = null;
function hmacKey(secret) {
  if (!cached || cached.secret !== secret) {
    cached = {
      secret,
      key: crypto.subtle.importKey("raw", utf8(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"])
    };
  }
  return cached.key;
}
async function sign(payload, secret) {
  const body = `${HEADER}.${b64urlEncode(utf8(JSON.stringify(payload)))}`;
  const sig = await crypto.subtle.sign("HMAC", await hmacKey(secret), utf8(body));
  return `${body}.${b64urlEncode(new Uint8Array(sig))}`;
}
async function verify(token, secret, nowMs) {
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [h, p, s] = parts;
  const headerBytes = b64urlDecode(h);
  const payloadBytes = b64urlDecode(p);
  const sig = b64urlDecode(s);
  if (!headerBytes || !payloadBytes || !sig) return null;
  try {
    const header = JSON.parse(new TextDecoder().decode(headerBytes));
    if (header.alg !== "HS256") return null;
    const ok = await crypto.subtle.verify("HMAC", await hmacKey(secret), sig, utf8(`${h}.${p}`));
    if (!ok) return null;
    const c = JSON.parse(new TextDecoder().decode(payloadBytes));
    if (!c || typeof c !== "object" || typeof c.sub !== "string" || typeof c.exp !== "number") return null;
    if (c.exp <= Math.floor(nowMs / 1e3)) return null;
    return c;
  } catch {
    return null;
  }
}
async function signJwt(claims, secret, nowMs = Date.now()) {
  const iat = Math.floor(nowMs / 1e3);
  const payload = { sub: claims.sub, phone: claims.phone, iat, exp: iat + TOKEN_TTL_SECONDS };
  return sign(payload, secret);
}
async function verifyJwt(token, secret, nowMs = Date.now()) {
  const c = await verify(token, secret, nowMs);
  if (!c || c.kind !== void 0) return null;
  return { sub: c.sub, phone: String(c.phone ?? ""), iat: Number(c.iat ?? 0), exp: c.exp };
}

// ../zehnup/zehnup/server/src/users.ts
async function requireUser(req, env) {
  const header = req.headers.get("Authorization") ?? "";
  const m = /^Bearer\s+(\S+)\s*$/i.exec(header);
  if (!m || !m[1]) throw new HttpError(401, MSG.relogin);
  const claims = await verifyJwt(m[1], jwtSecret(env));
  if (!claims) throw new HttpError(401, MSG.relogin);
  const user = await env.DB.prepare("SELECT * FROM users WHERE id = ?1").bind(claims.sub).first();
  if (!user) throw new HttpError(401, MSG.relogin);
  return user;
}

// ../zehnup/zehnup/server/src/playBilling.ts
var PACKAGE = "uz.zehnup.app";
var TOKEN_URL = "https://oauth2.googleapis.com/token";
var API = "https://androidpublisher.googleapis.com/androidpublisher/v3/applications/" + PACKAGE;
var unavailable = "Google Play to\u2018lovi hozircha mavjud emas";
var access;
function catalog(env) {
  if (!env.PLAY_BILLING_SERVICE_ACCOUNT || !env.PLAY_BILLING_PRODUCTS) return [];
  try {
    const mapping = JSON.parse(env.PLAY_BILLING_PRODUCTS);
    if (!mapping || typeof mapping !== "object" || Array.isArray(mapping)) return [];
    const entries = Object.entries(mapping);
    if (entries.length > 50 || new Set(entries.map(([, item]) => item)).size !== entries.length) return [];
    return entries.flatMap(
      ([id, item]) => /^[a-z0-9][a-z0-9_.]{0,99}$/.test(id) && typeof item === "string" && /^(?:all:)?[a-z0-9-]{1,60}$/.test(item) ? [{ id, item }] : []
    );
  } catch {
    return [];
  }
}
var accountId = (env, id) => sha256Hex(jwtSecret(env) + ":play:" + id);
async function accessToken(env) {
  const credential = env.PLAY_BILLING_SERVICE_ACCOUNT;
  if (!credential) throw new HttpError(503, unavailable);
  if (access?.credential === credential && access.expiry > Date.now()) return access.token;
  try {
    const { client_email, private_key } = JSON.parse(credential);
    const keyBytes = Uint8Array.from(atob(private_key.replace(/-----[^-]+-----|\s/g, "")), (x) => x.charCodeAt(0));
    const key = await crypto.subtle.importKey("pkcs8", keyBytes, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
    const iat = Math.floor(Date.now() / 1e3);
    const claims = { iss: client_email, scope: "https://www.googleapis.com/auth/androidpublisher", aud: TOKEN_URL, iat, exp: iat + 3600 };
    const assertion = b64urlEncode(utf8('{"alg":"RS256","typ":"JWT"}')) + "." + b64urlEncode(utf8(JSON.stringify(claims)));
    const signature = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, utf8(assertion));
    const response = await fetch(TOKEN_URL, {
      method: "POST",
      body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: assertion + "." + b64urlEncode(new Uint8Array(signature)) }),
      signal: AbortSignal.timeout(4e3)
    });
    const data = await response.json();
    if (!response.ok || !data.access_token) throw new Error("OAuth failed");
    access = { credential, token: data.access_token, expiry: Date.now() + Math.max(0, (data.expires_in ?? 0) - 60) * 1e3 };
    return data.access_token;
  } catch {
    throw new HttpError(503, unavailable);
  }
}
var receiptUrl = (id, token) => API + "/purchases/products/" + encodeURIComponent(id) + "/tokens/" + encodeURIComponent(token);
async function google(url, token, method = "GET") {
  try {
    return await fetch(url, {
      method,
      headers: { Authorization: "Bearer " + token, ...method === "POST" ? { "Content-Type": "application/json" } : {} },
      body: method === "POST" ? "{}" : void 0,
      signal: AbortSignal.timeout(4e3)
    });
  } catch {
    throw new HttpError(503, unavailable);
  }
}
async function availableCatalog(env) {
  const configured = catalog(env);
  if (!configured.length) return [];
  const { results } = await env.DB.prepare(
    "SELECT id AS item FROM content_stages WHERE org_id IS NULL AND free = 0 AND price > 0 UNION SELECT 'all:' || l.code FROM content_languages l WHERE l.bundle_price > 0 AND EXISTS (SELECT 1 FROM content_stages s WHERE s.lang = l.code AND s.org_id IS NULL AND s.free = 0 AND s.price > 0)"
  ).all();
  const sellable = new Set(results.map(({ item }) => item));
  return configured.filter(({ item }) => sellable.has(item));
}
async function playCatalog({ req, env }) {
  const me = await requireUser(req, env);
  return json({ accountId: await accountId(env, me.id), products: await availableCatalog(env) });
}
var revoked = (receipt) => receipt.purchaseState === 1 || receipt.refundableQuantity === 0;
async function verifyPlayPurchase({ req, env }) {
  const me = await requireUser(req, env);
  const { productId, purchaseToken } = await readJson(req);
  if (typeof productId !== "string" || typeof purchaseToken !== "string" || purchaseToken.length < 1 || purchaseToken.length > 4096) {
    throw new HttpError(400, "Xarid ma\u2019lumotlari noto\u2018g\u2018ri");
  }
  const linked = await env.DB.prepare("SELECT item, product_id AS id, user_id FROM play_purchases WHERE token = ?1").bind(purchaseToken).first();
  const product = linked?.user_id === me.id && linked.id === productId ? linked : (await availableCatalog(env)).find(({ id }) => id === productId);
  if (!product) throw new HttpError(404, "Mahsulot topilmadi");
  const bearer = await accessToken(env);
  const url = receiptUrl(product.id, purchaseToken);
  const response = await google(url, bearer);
  if (!response.ok) throw new HttpError(response.status === 400 || response.status === 404 ? 400 : 503, "Google Play xaridni tasdiqlamadi");
  const receipt = await response.json();
  if (receipt.obfuscatedExternalAccountId !== await accountId(env, me.id) || receipt.productId && receipt.productId !== product.id) {
    throw new HttpError(409, "Xarid boshqa ZehnUp hisobiga tegishli");
  }
  if (receipt.purchaseState === 2) return json({ state: "pending" });
  if (receipt.purchaseState !== 0 || revoked(receipt) || receipt.consumptionState !== 0) throw new HttpError(400, "Xarid faol emas");
  await env.DB.prepare("INSERT INTO play_purchases (token, user_id, product_id, item, checked_at) VALUES (?1, ?2, ?3, ?4, ?5) ON CONFLICT(token) DO NOTHING").bind(purchaseToken, me.id, product.id, product.item, Date.now()).run();
  const owner = await env.DB.prepare("SELECT user_id, item, product_id FROM play_purchases WHERE token = ?1").bind(purchaseToken).first();
  if (owner?.user_id !== me.id || owner.item !== product.item || owner.product_id !== product.id) throw new HttpError(409, "Xarid boshqa hisobga bog\u2018langan");
  if (receipt.acknowledgementState !== 1) {
    const ack = await google(url + ":acknowledge", bearer, "POST");
    if (!ack.ok) {
      const again = await google(url, bearer);
      if (!again.ok || (await again.json()).acknowledgementState !== 1) throw new HttpError(503, "Xaridni tasdiqlash davom etmoqda. Xaridni tiklashni bosing.");
    }
  }
  await env.DB.prepare("UPDATE play_purchases SET active = 1, checked_at = ?2 WHERE token = ?1").bind(purchaseToken, Date.now()).run();
  return json({ state: "active", item: product.item });
}
async function refreshPlayPurchases(env, userId) {
  if (!env.PLAY_BILLING_SERVICE_ACCOUNT) return;
  const now = Date.now();
  const { results } = await env.DB.prepare("SELECT token, product_id FROM play_purchases WHERE user_id = ?1 AND active = 1 AND checked_at < ?2 ORDER BY checked_at LIMIT 5").bind(userId, now - 6e4).all();
  if (!results.length) return;
  const bearer = await accessToken(env);
  await Promise.all(results.map(async ({ token, product_id }) => {
    const response = await google(receiptUrl(product_id, token), bearer);
    if (!response.ok) {
      if (response.status === 410) {
        await env.DB.prepare("UPDATE play_purchases SET active = 0, checked_at = ?2 WHERE token = ?1").bind(token, now).run();
      }
      return;
    }
    const receipt = await response.json();
    if (receipt.purchaseState === 0 || revoked(receipt)) {
      await env.DB.prepare("UPDATE play_purchases SET active = ?2, checked_at = ?3 WHERE token = ?1").bind(token, +!revoked(receipt), now).run();
    }
  }));
}

// ../zehnup/zehnup/server/src/eskiz.ts
var TOKEN_TTL_MS = 29 * 24 * 60 * 60 * 1e3;

// ../zehnup/zehnup/server/src/firebase.ts
var CLOCK_SKEW_S = 5 * 60;
var DEFAULT_MAX_AGE_S = 60 * 60;
var MAX_MAX_AGE_S = 24 * 60 * 60;
var MIN_REFETCH_MS = 60 * 1e3;

// ../zehnup/zehnup/server/src/auth.ts
var HOUR_MS = 60 * 60 * 1e3;
async function publicSmsStatus({ env }) {
  return json({ available: eskizConfigured(env) });
}

// ../zehnup/zehnup/server/src/payments.ts
async function myPurchases({ req, env }) {
  const me = await requireUser(req, env);
  await refreshPlayPurchases(env, me.id).catch(() => {
  });
  const { results } = await env.DB.prepare(
    "SELECT item FROM purchases WHERE user_id = ?1 UNION SELECT item FROM play_purchases WHERE user_id = ?1 AND active = 1 ORDER BY item"
  ).bind(me.id).all();
  return json({ items: results.map((r) => r.item) });
}
var PAYME_TIMEOUT_MS = 12 * 60 * 60 * 1e3;
var PE = {
  auth: -32504,
  method: -32601,
  parse: -32700,
  request: -32600,
  amount: -31001,
  txNotFound: -31003,
  cannotCancel: -31007,
  cannotPerform: -31008,
  account: -31050
};
var PAYME_TEXT = {
  [PE.auth]: { uz: "Ruxsat yo\u2018q", ru: "\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u043F\u0440\u0438\u0432\u0438\u043B\u0435\u0433\u0438\u0439", en: "Insufficient privileges" },
  [PE.method]: { uz: "Metod topilmadi", ru: "\u041C\u0435\u0442\u043E\u0434 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D", en: "Method not found" },
  [PE.parse]: { uz: "JSON xato", ru: "\u041E\u0448\u0438\u0431\u043A\u0430 \u043F\u0430\u0440\u0441\u0438\u043D\u0433\u0430 JSON", en: "Parse error" },
  [PE.request]: { uz: "So\u2018rov noto\u2018g\u2018ri", ru: "\u041D\u0435\u0432\u0435\u0440\u043D\u044B\u0439 \u0437\u0430\u043F\u0440\u043E\u0441", en: "Invalid request" },
  [PE.amount]: { uz: "Summa noto\u2018g\u2018ri", ru: "\u041D\u0435\u0432\u0435\u0440\u043D\u0430\u044F \u0441\u0443\u043C\u043C\u0430", en: "Wrong amount" },
  [PE.txNotFound]: { uz: "Tranzaksiya topilmadi", ru: "\u0422\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u044F \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430", en: "Transaction not found" },
  [PE.cannotCancel]: { uz: "Bekor qilib bo\u2018lmaydi", ru: "\u041D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E \u043E\u0442\u043C\u0435\u043D\u0438\u0442\u044C", en: "Cannot cancel" },
  [PE.cannotPerform]: { uz: "Bajarib bo\u2018lmaydi", ru: "\u041D\u0435\u0432\u043E\u0437\u043C\u043E\u0436\u043D\u043E \u0432\u044B\u043F\u043E\u043B\u043D\u0438\u0442\u044C \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u044E", en: "Cannot perform" },
  [PE.account]: { uz: "Buyurtma topilmadi yoki to\u2018langan", ru: "\u0417\u0430\u043A\u0430\u0437 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D \u0438\u043B\u0438 \u0443\u0436\u0435 \u043E\u043F\u043B\u0430\u0447\u0435\u043D", en: "Order not found or unavailable" }
};
var CE = {
  ok: 0,
  sign: -1,
  amount: -2,
  action: -3,
  alreadyPaid: -4,
  order: -5,
  txNotFound: -6,
  request: -8,
  cancelled: -9
};
var CLICK_NOTE = {
  [CE.ok]: "Success",
  [CE.sign]: "SIGN CHECK FAILED!",
  [CE.amount]: "Incorrect parameter amount",
  [CE.action]: "Action not found",
  [CE.alreadyPaid]: "Already paid",
  [CE.order]: "Order does not exist",
  [CE.txNotFound]: "Transaction does not exist",
  [CE.request]: "Error in request from click",
  [CE.cancelled]: "Transaction cancelled"
};
export {
  myPurchases,
  playCatalog,
  publicSmsStatus,
  refreshPlayPurchases,
  signJwt,
  verifyPlayPurchase
};
