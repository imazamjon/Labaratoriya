import { findVoiceRoom, VOICE_ROOMS } from '../../src/data/voiceRooms';
import { requireAdmin, requireSuper } from './admin-auth';
import { b64urlEncode, utf8 } from './crypto';
import { HttpError, json, readJson } from './http';
import type { RouteContext } from './router';
import type { Env } from './types';
import { requireUser } from './users';

const unavailable = 'Ovozli xonalar hozircha mavjud emas';
const roomUrl = (env: Env) => env.LIVEKIT_URL?.trim();
const ready = (env: Env) => Boolean(env.VOICE_ROOMS_ENABLED === '1' && roomUrl(env)?.startsWith('wss://') && env.LIVEKIT_API_KEY && env.LIVEKIT_API_SECRET);
const liveName = (id: string) => 'zehnup-en-' + id;

async function liveToken(env: Env, claims: Record<string, unknown>) {
  const now = Math.floor(Date.now() / 1000);
  const header = b64urlEncode(utf8('{"alg":"HS256","typ":"JWT"}'));
  const payload = b64urlEncode(utf8(JSON.stringify({ iss: env.LIVEKIT_API_KEY, iat: now, nbf: now - 5, exp: now + 120, ...claims })));
  const message = header + '.' + payload;
  const key = await crypto.subtle.importKey('raw', utf8(env.LIVEKIT_API_SECRET ?? ''), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return message + '.' + b64urlEncode(new Uint8Array(await crypto.subtle.sign('HMAC', key, utf8(message))));
}

export async function voiceStatus({ env }: RouteContext) {
  return json({ available: ready(env) });
}

export async function joinVoiceRoom({ env, req, params }: RouteContext) {
  const me = await requireUser(req, env);
  const room = findVoiceRoom(params.id);
  if (!room) throw new HttpError(404, 'Xona topilmadi');
  if (!ready(env)) throw new HttpError(503, unavailable);
  const body = await readJson(req);
  if (body.acceptRules !== true) throw new HttpError(400, 'Suhbat qoidalarini tasdiqlang');
  if (!me.name?.trim()) throw new HttpError(403, 'Avval profilingizga ism kiriting');
  if (await env.DB.prepare('SELECT 1 FROM voice_bans WHERE user_id = ?1').bind(me.id).first()) {
    throw new HttpError(403, 'Ovozli xonalarga kirish cheklangan');
  }
  const token = await liveToken(env, {
    sub: me.id, name: me.name.trim(),
    video: { room: liveName(room.id), roomJoin: true, canSubscribe: true, canPublish: true, canPublishSources: ['microphone'], canPublishData: false },
  });
  return json({ token, url: roomUrl(env) });
}

export async function voiceBlocks({ env, req }: RouteContext) {
  const me = await requireUser(req, env);
  const { results } = await env.DB.prepare('SELECT blocker, blocked FROM voice_blocks WHERE blocker = ?1 OR blocked = ?1')
    .bind(me.id).all<{ blocker: string; blocked: string }>();
  return json({
    mine: results.filter((r) => r.blocker === me.id).map((r) => r.blocked),
    excluded: [...new Set(results.map((r) => r.blocker === me.id ? r.blocked : r.blocker))],
  });
}

async function targetUser(env: Env, from: string, target: unknown): Promise<string> {
  if (typeof target !== 'string' || !target || target === from || target.length > 100 ||
      !await env.DB.prepare('SELECT 1 FROM users WHERE id = ?1').bind(target).first()) {
    throw new HttpError(400, 'Ishtirokchi topilmadi');
  }
  return target;
}

export async function putVoiceBlock({ env, req, params }: RouteContext) {
  const me = await requireUser(req, env);
  const target = await targetUser(env, me.id, params.user);
  if (req.method === 'DELETE') {
    await env.DB.prepare('DELETE FROM voice_blocks WHERE blocker = ?1 AND blocked = ?2').bind(me.id, target).run();
  } else {
    await env.DB.prepare('INSERT OR IGNORE INTO voice_blocks (blocker, blocked) VALUES (?1, ?2)').bind(me.id, target).run();
  }
  return json({ ok: true });
}

export async function reportVoiceUser({ env, req, params }: RouteContext) {
  const me = await requireUser(req, env);
  const room = findVoiceRoom(params.id);
  if (!room) throw new HttpError(404, 'Xona topilmadi');
  const body = await readJson(req);
  const target = await targetUser(env, me.id, body.userId);
  const reason = typeof body.reason === 'string' ? body.reason.trim() : '';
  if (reason.length < 3 || reason.length > 300) throw new HttpError(400, 'Sababni 3–300 belgi bilan yozing');
  const now = Date.now();
  const result = await env.DB.prepare(
    'INSERT INTO voice_reports (id, reporter, reported, room, reason, created_at) SELECT ?1, ?2, ?3, ?4, ?5, ?6 WHERE (SELECT COUNT(*) FROM voice_reports WHERE reporter = ?2 AND created_at > ?7) < 8',
  ).bind(crypto.randomUUID(), me.id, target, room.id, reason, now, now - 3600000).run();
  if (!result.meta.changes) throw new HttpError(429, 'So‘rovlar ko‘payib ketdi. Keyinroq qayta urining.');
  return json({ ok: true }, 201);
}

export async function listVoiceReports({ env, req }: RouteContext) {
  requireSuper(await requireAdmin(req, env));
  const { results } = await env.DB.prepare(
    'SELECT r.id, r.room, r.reason, r.created_at, r.reported AS userId, u.name FROM voice_reports r LEFT JOIN users u ON u.id = r.reported WHERE r.resolved_at IS NULL ORDER BY r.created_at LIMIT 100',
  ).all();
  return json({ reports: results });
}

export async function resolveVoiceReport({ env, req, params }: RouteContext) {
  requireSuper(await requireAdmin(req, env));
  const report = await env.DB.prepare('SELECT reported FROM voice_reports WHERE id = ?1 AND resolved_at IS NULL').bind(params.id).first<{ reported: string | null }>();
  if (!report) throw new HttpError(404, 'Shikoyat topilmadi');
  const { suspend } = await readJson(req);
  if (suspend === true && report.reported) {
    await env.DB.prepare('INSERT OR IGNORE INTO voice_bans (user_id) VALUES (?1)').bind(report.reported).run();
    if (ready(env)) {
      const host = new URL(roomUrl(env)!);
      host.protocol = 'https:';
      host.pathname = '/twirp/livekit.RoomService/RemoveParticipant';
      for (const room of VOICE_ROOMS) {
        const name = liveName(room.id);
        const token = await liveToken(env, { sub: 'zehnup-moderation', video: { roomAdmin: true, room: name } });
        const response = await fetch(host, { method: 'POST', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
          body: JSON.stringify({ room: name, identity: report.reported }), signal: AbortSignal.timeout(2500) });
        if (!response.ok && response.status !== 404) throw new HttpError(502, 'Xonadan chiqarish amalga oshmadi. Qayta urining.');
      }
    }
  }
  await env.DB.prepare('UPDATE voice_reports SET resolved_at = ?2 WHERE id = ?1').bind(params.id, Date.now()).run();
  return json({ ok: true });
}
