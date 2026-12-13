// server/deploy/voice-sidecar.ts
import { createServer } from "node:http";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// server/src/router.ts
var Router = class {
  routes = [];
  on(method, path, handler) {
    const keys = [];
    const pattern = path.replace(/\/:([A-Za-z_][A-Za-z0-9_]*)/g, (_m, key) => {
      keys.push(key);
      return "/([^/]+)";
    });
    this.routes.push({ method, re: new RegExp(`^${pattern === "/" ? "" : pattern}/?$`), keys, handler });
    return this;
  }
  match(method, pathname) {
    const allowed = [];
    for (const r of this.routes) {
      const m = r.re.exec(pathname);
      if (!m) continue;
      if (r.method !== method) {
        allowed.push(r.method);
        continue;
      }
      const params = {};
      r.keys.forEach((k, i) => {
        const raw = m[i + 1] ?? "";
        try {
          params[k] = decodeURIComponent(raw);
        } catch {
          params[k] = raw;
        }
      });
      return { kind: "ok", handler: r.handler, params };
    }
    return allowed.length ? { kind: "method", allowed } : { kind: "none" };
  }
};

// server/src/messages.ts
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

// server/src/http.ts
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
function errorResponse(status, message, extraHeaders) {
  return json({ error: message }, status, extraHeaders);
}
function preflight() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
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

// src/data/voiceRooms.ts
var VOICE_ROOMS = [
  { id: "first-steps", title: "First Steps", level: "A1\u2013A2", topic: "Tanishuv va kundalik hayot", prompt: "What do you like to do on weekends?" },
  { id: "everyday-english", title: "Everyday English", level: "B1", topic: "Sayohat, ish va qiziqishlar", prompt: "Which city would you like to visit, and why?" },
  { id: "open-conversation", title: "Open Conversation", level: "B2+", topic: "Erkin fikr almashish", prompt: "What is one skill everyone should learn?" }
];
function findVoiceRoom(id) {
  return VOICE_ROOMS.find((room) => room.id === id);
}

// server/src/config.ts
var OTP_TTL_MS = 5 * 60 * 1e3;
var OTP_RESEND_MS = 60 * 1e3;
var OTP_KEEP_MS = 24 * 60 * 60 * 1e3;
var isProduction = (env2) => env2.ENVIRONMENT === "production";
var DEV_JWT_SECRET = "zehnup-local-dev-only-secret-do-not-use-in-production";
var warnedDevSecret = false;
function jwtSecret(env2) {
  if (env2.JWT_SECRET) return env2.JWT_SECRET;
  if (!isProduction(env2)) {
    if (!warnedDevSecret) {
      console.warn("JWT_SECRET is not set: using the built-in development secret (never do this in production).");
      warnedDevSecret = true;
    }
    return DEV_JWT_SECRET;
  }
  console.error("JWT_SECRET is not set. Run: npx wrangler secret put JWT_SECRET");
  throw new HttpError(500, MSG.notConfigured);
}

// server/src/crypto.ts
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

// server/src/jwt.ts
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
async function verifyJwt(token, secret, nowMs = Date.now()) {
  const c = await verify(token, secret, nowMs);
  if (!c || c.kind !== void 0) return null;
  return { sub: c.sub, phone: String(c.phone ?? ""), iat: Number(c.iat ?? 0), exp: c.exp };
}
async function verifyAdminJwt(token, secret, nowMs = Date.now()) {
  const c = await verify(token, secret, nowMs);
  if (!c || c.kind !== "admin" || typeof c.v !== "string") return null;
  return { sub: c.sub, kind: "admin", v: c.v, iat: Number(c.iat ?? 0), exp: c.exp };
}
function bearerToken(req) {
  const m = /^Bearer\s+(\S+)\s*$/i.exec(req.headers.get("Authorization") ?? "");
  return m && m[1] ? m[1] : null;
}

// server/src/admin-auth.ts
var ENV_SUPER_ID = "env-super";
var LOCK_MS = 15 * 60 * 1e3;
function toAdmin(r) {
  return { id: r.id, login: r.login, name: r.name, role: r.role, orgId: r.org_id ?? null, orgName: r.org_name ?? null };
}
function envAdminConfigured(env2) {
  return !!(env2.ADMIN_LOGIN && env2.ADMIN_LOGIN.trim() && env2.ADMIN_PASSWORD);
}
function envSuper(env2) {
  return { id: ENV_SUPER_ID, login: (env2.ADMIN_LOGIN ?? "").trim(), name: "Bosh admin", role: "super", orgId: null, orgName: null };
}
async function envFingerprint(env2) {
  return (await sha256Hex(`env-super|${env2.ADMIN_LOGIN}|${env2.ADMIN_PASSWORD}|${jwtSecret(env2)}`)).slice(0, 12);
}
var rowFingerprint = (r) => r.pass_salt.slice(0, 12);
var SELECT_ADMIN = `SELECT a.*, o.name AS org_name FROM admins a LEFT JOIN orgs o ON o.id = a.org_id`;
async function requireAdmin(req, env2) {
  const token = bearerToken(req);
  if (!token) throw new HttpError(401, MSG.relogin);
  const claims = await verifyAdminJwt(token, jwtSecret(env2));
  if (!claims) throw new HttpError(401, MSG.relogin);
  if (claims.sub === ENV_SUPER_ID) {
    if (!envAdminConfigured(env2) || claims.v !== await envFingerprint(env2)) throw new HttpError(401, MSG.relogin);
    return envSuper(env2);
  }
  const row = await env2.DB.prepare(`${SELECT_ADMIN} WHERE a.id = ?1`).bind(claims.sub).first();
  if (!row || rowFingerprint(row) !== claims.v) throw new HttpError(401, MSG.relogin);
  return toAdmin(row);
}
function requireSuper(a) {
  if (a.role !== "super") throw new HttpError(403, MSG.superOnly);
}

// server/src/users.ts
async function requireUser(req, env2) {
  const header = req.headers.get("Authorization") ?? "";
  const m = /^Bearer\s+(\S+)\s*$/i.exec(header);
  if (!m || !m[1]) throw new HttpError(401, MSG.relogin);
  const claims = await verifyJwt(m[1], jwtSecret(env2));
  if (!claims) throw new HttpError(401, MSG.relogin);
  const user = await env2.DB.prepare("SELECT * FROM users WHERE id = ?1").bind(claims.sub).first();
  if (!user) throw new HttpError(401, MSG.relogin);
  return user;
}

// server/src/voiceRooms.ts
var unavailable = "Ovozli xonalar hozircha mavjud emas";
var roomUrl = (env2) => env2.LIVEKIT_URL?.trim();
var ready = (env2) => Boolean(env2.VOICE_ROOMS_ENABLED === "1" && roomUrl(env2)?.startsWith("wss://") && env2.LIVEKIT_API_KEY && env2.LIVEKIT_API_SECRET);
var liveName = (id) => "zehnup-en-" + id;
async function delegatedAuth(env2, req, path) {
  const authorization = req.headers.get("Authorization");
  if (!authorization) throw new HttpError(401, "Qayta kiring");
  const response = await fetch(new URL(path, env2.VOICE_AUTH_ORIGIN), {
    headers: { Authorization: authorization },
    redirect: "error",
    signal: AbortSignal.timeout(3500)
  });
  if (!response.ok) throw new HttpError(response.status === 401 ? 401 : 503, "Hisobni tekshirib bo\u2018lmadi");
  return response.json();
}
async function requireVoiceUser(req, env2) {
  if (!env2.VOICE_AUTH_ORIGIN) return requireUser(req, env2);
  const { user } = await delegatedAuth(env2, req, "/me");
  if (!user?.id) throw new HttpError(401, "Qayta kiring");
  await env2.DB.prepare("INSERT OR IGNORE INTO users(id) VALUES (?1)").bind(user.id).run();
  return { id: user.id, name: user.name };
}
async function requireVoiceModerator(req, env2) {
  if (!env2.VOICE_AUTH_ORIGIN) {
    requireSuper(await requireAdmin(req, env2));
    return;
  }
  const { admin } = await delegatedAuth(env2, req, "/admin/me");
  if (admin?.role !== "super") throw new HttpError(403, "Moderator ruxsati kerak");
}
async function liveToken(env2, claims) {
  const now = Math.floor(Date.now() / 1e3);
  const header = b64urlEncode(utf8('{"alg":"HS256","typ":"JWT"}'));
  const payload = b64urlEncode(utf8(JSON.stringify({ iss: env2.LIVEKIT_API_KEY, iat: now, nbf: now - 5, exp: now + 120, ...claims })));
  const message = header + "." + payload;
  const key = await crypto.subtle.importKey("raw", utf8(env2.LIVEKIT_API_SECRET ?? ""), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return message + "." + b64urlEncode(new Uint8Array(await crypto.subtle.sign("HMAC", key, utf8(message))));
}
async function voiceStatus({ env: env2 }) {
  return json({ available: ready(env2) });
}
async function joinVoiceRoom({ env: env2, req, params }) {
  const me = await requireVoiceUser(req, env2);
  const room = findVoiceRoom(params.id);
  if (!room) throw new HttpError(404, "Xona topilmadi");
  if (!ready(env2)) throw new HttpError(503, unavailable);
  const body = await readJson(req);
  if (body.acceptRules !== true) throw new HttpError(400, "Suhbat qoidalarini tasdiqlang");
  if (!me.name?.trim()) throw new HttpError(403, "Avval profilingizga ism kiriting");
  if (await env2.DB.prepare("SELECT 1 FROM voice_bans WHERE user_id = ?1").bind(me.id).first()) {
    throw new HttpError(403, "Ovozli xonalarga kirish cheklangan");
  }
  const token = await liveToken(env2, {
    sub: me.id,
    name: me.name.trim(),
    video: { room: liveName(room.id), roomJoin: true, canSubscribe: true, canPublish: true, canPublishSources: ["microphone"], canPublishData: false }
  });
  return json({ token, url: roomUrl(env2) });
}
async function voiceBlocks({ env: env2, req }) {
  const me = await requireVoiceUser(req, env2);
  const { results } = await env2.DB.prepare("SELECT blocker, blocked FROM voice_blocks WHERE blocker = ?1 OR blocked = ?1").bind(me.id).all();
  return json({
    mine: results.filter((r) => r.blocker === me.id).map((r) => r.blocked),
    excluded: [...new Set(results.map((r) => r.blocker === me.id ? r.blocked : r.blocker))]
  });
}
async function targetUser(env2, from, target) {
  if (typeof target !== "string" || !target || target === from || target.length > 100 || !await env2.DB.prepare("SELECT 1 FROM users WHERE id = ?1").bind(target).first()) {
    throw new HttpError(400, "Ishtirokchi topilmadi");
  }
  return target;
}
async function putVoiceBlock({ env: env2, req, params }) {
  const me = await requireVoiceUser(req, env2);
  const target = await targetUser(env2, me.id, params.user);
  if (req.method === "DELETE") {
    await env2.DB.prepare("DELETE FROM voice_blocks WHERE blocker = ?1 AND blocked = ?2").bind(me.id, target).run();
  } else {
    await env2.DB.prepare("INSERT OR IGNORE INTO voice_blocks (blocker, blocked) VALUES (?1, ?2)").bind(me.id, target).run();
  }
  return json({ ok: true });
}
async function reportVoiceUser({ env: env2, req, params }) {
  const me = await requireVoiceUser(req, env2);
  const room = findVoiceRoom(params.id);
  if (!room) throw new HttpError(404, "Xona topilmadi");
  const body = await readJson(req);
  const target = await targetUser(env2, me.id, body.userId);
  const reason = typeof body.reason === "string" ? body.reason.trim() : "";
  if (reason.length < 3 || reason.length > 300) throw new HttpError(400, "Sababni 3\u2013300 belgi bilan yozing");
  const now = Date.now();
  const result = await env2.DB.prepare(
    "INSERT INTO voice_reports (id, reporter, reported, room, reason, created_at) SELECT ?1, ?2, ?3, ?4, ?5, ?6 WHERE (SELECT COUNT(*) FROM voice_reports WHERE reporter = ?2 AND created_at > ?7) < 8"
  ).bind(crypto.randomUUID(), me.id, target, room.id, reason, now, now - 36e5).run();
  if (!result.meta.changes) throw new HttpError(429, "So\u2018rovlar ko\u2018payib ketdi. Keyinroq qayta urining.");
  return json({ ok: true }, 201);
}
async function listVoiceReports({ env: env2, req }) {
  await requireVoiceModerator(req, env2);
  const { results } = await env2.DB.prepare(
    "SELECT r.id, r.room, r.reason, r.created_at, r.reported AS userId, u.name FROM voice_reports r LEFT JOIN users u ON u.id = r.reported WHERE r.resolved_at IS NULL ORDER BY r.created_at LIMIT 100"
  ).all();
  return json({ reports: results });
}
async function resolveVoiceReport({ env: env2, req, params }) {
  await requireVoiceModerator(req, env2);
  const report = await env2.DB.prepare("SELECT reported FROM voice_reports WHERE id = ?1 AND resolved_at IS NULL").bind(params.id).first();
  if (!report) throw new HttpError(404, "Shikoyat topilmadi");
  const { suspend } = await readJson(req);
  if (suspend === true && report.reported) {
    await env2.DB.prepare("INSERT OR IGNORE INTO voice_bans (user_id) VALUES (?1)").bind(report.reported).run();
    if (ready(env2)) {
      const host = new URL(env2.LIVEKIT_ADMIN_URL || roomUrl(env2));
      if (host.protocol === "wss:") host.protocol = "https:";
      host.pathname = host.pathname.replace(/\/$/, "") + "/twirp/livekit.RoomService/RemoveParticipant";
      for (const room of VOICE_ROOMS) {
        const name = liveName(room.id);
        const token = await liveToken(env2, { sub: "zehnup-moderation", video: { roomAdmin: true, room: name } });
        const response = await fetch(host, {
          method: "POST",
          headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
          body: JSON.stringify({ room: name, identity: report.reported }),
          signal: AbortSignal.timeout(2500)
        });
        if (!response.ok && response.status !== 404) throw new HttpError(502, "Xonadan chiqarish amalga oshmadi. Qayta urining.");
      }
    }
  }
  await env2.DB.prepare("UPDATE voice_reports SET resolved_at = ?2 WHERE id = ?1").bind(params.id, Date.now()).run();
  return json({ ok: true });
}

// server/deploy/voice-sidecar.ts
var db = new DatabaseSync(join(process.env.STATE_DIRECTORY, "voice.sqlite"));
db.exec("PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY);");
db.exec(readFileSync(new URL("./voice.sql", import.meta.url), "utf8"));
var storage = {
  prepare(sql) {
    const bind = (...values) => {
      const args = [];
      const st = db.prepare(sql.replace(/\?(\d+)/g, (_, i) => {
        args.push(values[Number(i) - 1]);
        return "?";
      }));
      return { first: async () => st.get(...args) ?? null, all: async () => ({ results: st.all(...args) }), run: async () => ({ meta: st.run(...args) }) };
    };
    return { bind, all: () => bind().all() };
  }
};
var env = { ...process.env, DB: storage, VOICE_AUTH_ORIGIN: "http://127.0.0.1:8788" };
var router = new Router().on("GET", "/voice/status", voiceStatus).on("GET", "/voice/blocks", voiceBlocks).on("PUT", "/voice/blocks/:user", putVoiceBlock).on("DELETE", "/voice/blocks/:user", putVoiceBlock).on("POST", "/voice/rooms/:id/join", joinVoiceRoom).on("POST", "/voice/rooms/:id/reports", reportVoiceUser).on("GET", "/admin/voice/reports", listVoiceReports).on("POST", "/admin/voice/reports/:id/resolve", resolveVoiceReport);
createServer(async (incoming, outgoing) => {
  let response;
  try {
    const url = new URL(incoming.url ?? "/", "http://localhost");
    const method = incoming.method ?? "GET";
    const route = router.match(method, url.pathname);
    if (method === "OPTIONS") response = preflight();
    else if (route.kind !== "ok") response = errorResponse(route.kind === "method" ? 405 : 404, "Manzil topilmadi");
    else {
      const chunks = [];
      let size = 0;
      for await (const chunk of incoming) {
        size += chunk.length;
        if (size > 16384) throw new HttpError(413, "So\u2018rov juda katta");
        chunks.push(chunk);
      }
      const headers = new Headers();
      for (const [name, value] of Object.entries(incoming.headers)) {
        if (value !== void 0) headers.set(name, Array.isArray(value) ? value.join(", ") : value);
      }
      const req = new Request(url, { method, headers, body: chunks.length ? Buffer.concat(chunks).toString("utf8") : void 0 });
      response = await route.handler({ req, url, env, params: route.params, ctx: { waitUntil: () => {
      } } });
    }
  } catch (error) {
    if (!(error instanceof HttpError)) console.error("Unhandled voice API error", error instanceof Error ? error.name : "unknown");
    response = error instanceof HttpError ? errorResponse(error.status, error.message) : errorResponse(500, "Ovoz serverida xatolik");
  }
  outgoing.writeHead(response.status, Object.fromEntries(response.headers.entries()));
  outgoing.end(Buffer.from(await response.arrayBuffer()));
}).listen(8790, "127.0.0.1");
