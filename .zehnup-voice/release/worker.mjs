var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/messages.ts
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
  badNumber: /* @__PURE__ */ __name((field) => `\u201C${field}\u201D maydoni noto\u2018g\u2018ri son`, "badNumber"),
  badText: /* @__PURE__ */ __name((field) => `\u201C${field}\u201D maydoni noto\u2018g\u2018ri yoki juda uzun`, "badText"),
  badBool: /* @__PURE__ */ __name((field) => `\u201C${field}\u201D maydoni true yoki false bo\u2018lishi kerak`, "badBool"),
  wordRequired: "So\u2018z va tarjima majburiy",
  badMnemonic: "Mnemonika noto\u2018g\u2018ri: izoh (hint) majburiy, highlight so\u2018z harflari oralig\u2018ida bo\u2018lsin",
  badQuiz: "Test noto\u2018g\u2018ri: savol majburiy, 2\u20136 ta variant, javob variantlar ichida bo\u2018lsin",
  stageLangMismatch: "So\u2018zni faqat shu tildagi bosqichga ko\u2018chirish mumkin",
  nothingToUpdate: "O\u2018zgartirish uchun maydon yuborilmadi",
  // media
  mediaNotConfigured: "Media ombori (R2) sozlanmagan",
  badMediaType: "Fayl turi qo\u2018llab-quvvatlanmaydi",
  mediaTooLarge: /* @__PURE__ */ __name((mb) => `Fayl juda katta (ko\u2018pi bilan ${mb} MB)`, "mediaTooLarge"),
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
var PUSH = {
  battleCreated: /* @__PURE__ */ __name((name, battleId) => ({
    title: "\u2694\uFE0F Battle\u2019ga chaqiruv",
    body: `${name} sizni so\u2018z battle\u2019iga chaqirdi`,
    data: { type: "battle", battleId }
  }), "battleCreated"),
  battleFinished: /* @__PURE__ */ __name((name, battleId) => ({
    title: "\u{1F3C1} Battle natijasi",
    body: `${name} bilan battle yakunlandi \u2014 natijani ko\u2018ring`,
    data: { type: "battle", battleId }
  }), "battleFinished"),
  friendAdded: /* @__PURE__ */ __name((name) => ({
    title: "\u{1F44B} Yangi do\u2018st",
    body: `${name} sizni do\u2018stlarga qo\u2018shdi`,
    data: { type: "friend" }
  }), "friendAdded")
};

// src/http.ts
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
  static {
    __name(this, "HttpError");
  }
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
__name(json, "json");
function errorResponse(status, message, extraHeaders) {
  return json({ error: message }, status, extraHeaders);
}
__name(errorResponse, "errorResponse");
function preflight() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}
__name(preflight, "preflight");
function etagMatches(ifNoneMatch, etag) {
  if (!ifNoneMatch) return false;
  if (ifNoneMatch.trim() === "*") return true;
  const strip = /* @__PURE__ */ __name((t) => t.trim().replace(/^W\//, ""), "strip");
  const want = strip(etag);
  return ifNoneMatch.split(",").some((t) => strip(t) === want);
}
__name(etagMatches, "etagMatches");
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
__name(readJson, "readJson");

// src/config.ts
var OTP_TTL_MS = 5 * 60 * 1e3;
var OTP_MAX_ATTEMPTS = 5;
var OTP_RESEND_MS = 60 * 1e3;
var OTP_PER_PHONE_PER_HOUR = 5;
var OTP_PER_IP_PER_HOUR = 20;
var OTP_RETRY_AFTER_S = 60;
var OTP_KEEP_MS = 24 * 60 * 60 * 1e3;
var TEST_CODE = "123456";
var isProduction = /* @__PURE__ */ __name((env) => env.ENVIRONMENT === "production", "isProduction");
var eskizConfigured = /* @__PURE__ */ __name((env) => !!(env.ESKIZ_EMAIL && env.ESKIZ_PASSWORD), "eskizConfigured");
var smsTestMode = /* @__PURE__ */ __name((env) => !isProduction(env), "smsTestMode");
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
__name(jwtSecret, "jwtSecret");

// src/types.ts
var AVATARS = ["blue", "green", "gold", "red", "purple", "teal"];
var LANG_CODES = ["en", "ru"];

// src/crypto.ts
var enc = new TextEncoder();
function utf8(s) {
  return enc.encode(s);
}
__name(utf8, "utf8");
function toHex(buf) {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
__name(toHex, "toHex");
async function sha256Hex(s) {
  return toHex(await crypto.subtle.digest("SHA-256", utf8(s)));
}
__name(sha256Hex, "sha256Hex");
function randomDigits6() {
  const buf = new Uint32Array(1);
  const limit = 4294e6;
  for (; ; ) {
    crypto.getRandomValues(buf);
    const n = buf[0] ?? 0;
    if (n < limit) return String(n % 1e6).padStart(6, "0");
  }
}
__name(randomDigits6, "randomDigits6");
var CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
var FRIEND_CODE_RE = /^[A-HJ-NP-Z2-9]{6}$/;
function randomFriendCode() {
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  let s = "";
  for (const b of bytes) s += CODE_CHARS[b & 31];
  return s;
}
__name(randomFriendCode, "randomFriendCode");
var randomGroupCode = randomFriendCode;
var ID_CHARS = "abcdefghijkmnpqrstuvwxyz23456789";
function randomId(n) {
  const bytes = new Uint8Array(n);
  crypto.getRandomValues(bytes);
  let s = "";
  for (const b of bytes) s += ID_CHARS[b & 31];
  return s;
}
__name(randomId, "randomId");
function fromHex(hex) {
  const out = new Uint8Array(hex.length >> 1);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}
__name(fromHex, "fromHex");
var PBKDF2_ITERATIONS = 1e5;
async function pbkdf2Hex(password, saltHex, iterations = PBKDF2_ITERATIONS) {
  const key = await crypto.subtle.importKey("raw", utf8(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: fromHex(saltHex), iterations }, key, 256);
  return toHex(bits);
}
__name(pbkdf2Hex, "pbkdf2Hex");
function randomSaltHex() {
  const b = new Uint8Array(16);
  crypto.getRandomValues(b);
  return toHex(b.buffer);
}
__name(randomSaltHex, "randomSaltHex");
function randomAvatar() {
  const b = new Uint8Array(1);
  for (; ; ) {
    crypto.getRandomValues(b);
    const n = b[0] ?? 0;
    if (n < 252) return AVATARS[n % AVATARS.length];
  }
}
__name(randomAvatar, "randomAvatar");
function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
__name(timingSafeEqual, "timingSafeEqual");
function b64urlEncode(bytes) {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
__name(b64urlEncode, "b64urlEncode");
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
__name(b64urlDecode, "b64urlDecode");

// src/jwt.ts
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
__name(hmacKey, "hmacKey");
async function sign(payload, secret) {
  const body = `${HEADER}.${b64urlEncode(utf8(JSON.stringify(payload)))}`;
  const sig = await crypto.subtle.sign("HMAC", await hmacKey(secret), utf8(body));
  return `${body}.${b64urlEncode(new Uint8Array(sig))}`;
}
__name(sign, "sign");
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
__name(verify, "verify");
async function signJwt(claims, secret, nowMs = Date.now()) {
  const iat = Math.floor(nowMs / 1e3);
  const payload = { sub: claims.sub, phone: claims.phone, iat, exp: iat + TOKEN_TTL_SECONDS };
  return sign(payload, secret);
}
__name(signJwt, "signJwt");
async function verifyJwt(token, secret, nowMs = Date.now()) {
  const c = await verify(token, secret, nowMs);
  if (!c || c.kind !== void 0) return null;
  return { sub: c.sub, phone: String(c.phone ?? ""), iat: Number(c.iat ?? 0), exp: c.exp };
}
__name(verifyJwt, "verifyJwt");
async function signAdminJwt(claims, secret, nowMs = Date.now()) {
  const iat = Math.floor(nowMs / 1e3);
  const payload = { sub: claims.sub, kind: "admin", v: claims.v, iat, exp: iat + ADMIN_TOKEN_TTL_SECONDS };
  return sign(payload, secret);
}
__name(signAdminJwt, "signAdminJwt");
async function verifyAdminJwt(token, secret, nowMs = Date.now()) {
  const c = await verify(token, secret, nowMs);
  if (!c || c.kind !== "admin" || typeof c.v !== "string") return null;
  return { sub: c.sub, kind: "admin", v: c.v, iat: Number(c.iat ?? 0), exp: c.exp };
}
__name(verifyAdminJwt, "verifyAdminJwt");
function bearerToken(req) {
  const m = /^Bearer\s+(\S+)\s*$/i.exec(req.headers.get("Authorization") ?? "");
  return m && m[1] ? m[1] : null;
}
__name(bearerToken, "bearerToken");

// src/admin-auth.ts
var ENV_SUPER_ID = "env-super";
var MAX_FAILS = 5;
var LOCK_MS = 15 * 60 * 1e3;
var DUMMY_SALT = "00000000000000000000000000000000";
function toAdmin(r) {
  return { id: r.id, login: r.login, name: r.name, role: r.role, orgId: r.org_id ?? null, orgName: r.org_name ?? null };
}
__name(toAdmin, "toAdmin");
function envAdminConfigured(env) {
  return !!(env.ADMIN_LOGIN && env.ADMIN_LOGIN.trim() && env.ADMIN_PASSWORD);
}
__name(envAdminConfigured, "envAdminConfigured");
function envSuper(env) {
  return { id: ENV_SUPER_ID, login: (env.ADMIN_LOGIN ?? "").trim(), name: "Bosh admin", role: "super", orgId: null, orgName: null };
}
__name(envSuper, "envSuper");
async function envFingerprint(env) {
  return (await sha256Hex(`env-super|${env.ADMIN_LOGIN}|${env.ADMIN_PASSWORD}|${jwtSecret(env)}`)).slice(0, 12);
}
__name(envFingerprint, "envFingerprint");
var rowFingerprint = /* @__PURE__ */ __name((r) => r.pass_salt.slice(0, 12), "rowFingerprint");
var isEnvAdminLogin = /* @__PURE__ */ __name((env, login2) => envAdminConfigured(env) && login2.trim().toLowerCase() === (env.ADMIN_LOGIN ?? "").trim().toLowerCase(), "isEnvAdminLogin");
var SELECT_ADMIN = `SELECT a.*, o.name AS org_name FROM admins a LEFT JOIN orgs o ON o.id = a.org_id`;
async function requireAdmin(req, env) {
  const token = bearerToken(req);
  if (!token) throw new HttpError(401, MSG.relogin);
  const claims = await verifyAdminJwt(token, jwtSecret(env));
  if (!claims) throw new HttpError(401, MSG.relogin);
  if (claims.sub === ENV_SUPER_ID) {
    if (!envAdminConfigured(env) || claims.v !== await envFingerprint(env)) throw new HttpError(401, MSG.relogin);
    return envSuper(env);
  }
  const row = await env.DB.prepare(`${SELECT_ADMIN} WHERE a.id = ?1`).bind(claims.sub).first();
  if (!row || rowFingerprint(row) !== claims.v) throw new HttpError(401, MSG.relogin);
  return toAdmin(row);
}
__name(requireAdmin, "requireAdmin");
function requireSuper(a) {
  if (a.role !== "super") throw new HttpError(403, MSG.superOnly);
}
__name(requireSuper, "requireSuper");
function assertOrgAccess(a, orgId) {
  if (a.role === "super") return;
  if (!orgId || orgId !== a.orgId) throw new HttpError(403, MSG.forbidden);
}
__name(assertOrgAccess, "assertOrgAccess");
async function adminLogin({ req, env }) {
  const body = await readJson(req);
  const login2 = typeof body.login === "string" ? body.login.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!login2 || !password || login2.length > 64 || password.length > 256) throw new HttpError(401, MSG.badAdminCredentials);
  const key = login2.toLowerCase();
  const now = Date.now();
  const secret = jwtSecret(env);
  const att = await env.DB.prepare("SELECT fails, locked_until FROM admin_login_attempts WHERE login = ?1").bind(key).first();
  if (att && att.locked_until > now) {
    throw new HttpError(429, MSG.adminLocked, { "Retry-After": String(Math.ceil((att.locked_until - now) / 1e3)) });
  }
  let admin = null;
  let v = "";
  if (isEnvAdminLogin(env, login2)) {
    const [a, b] = await Promise.all([sha256Hex(password), sha256Hex(env.ADMIN_PASSWORD ?? "")]);
    if (timingSafeEqual(a, b)) {
      admin = envSuper(env);
      v = await envFingerprint(env);
    }
  }
  if (!admin) {
    const row = await env.DB.prepare(`${SELECT_ADMIN} WHERE a.login = ?1`).bind(login2).first();
    const hash = await pbkdf2Hex(password, row?.pass_salt ?? DUMMY_SALT, Number(row?.pass_iter ?? PBKDF2_ITERATIONS));
    if (row && timingSafeEqual(hash, row.pass_hash)) {
      admin = toAdmin(row);
      v = rowFingerprint(row);
    }
  }
  if (!admin) {
    const reset = `(admin_login_attempts.locked_until > 0 OR admin_login_attempts.updated_at < ?4)`;
    const newFails = `CASE WHEN ${reset} THEN 1 ELSE admin_login_attempts.fails + 1 END`;
    const r = await env.DB.prepare(
      `INSERT INTO admin_login_attempts (login, fails, locked_until, updated_at) VALUES (?1, 1, 0, ?2)
       ON CONFLICT (login) DO UPDATE SET
         fails = ${newFails},
         locked_until = CASE WHEN ${newFails} >= ?3 THEN ?2 + ?5 ELSE 0 END,
         updated_at = ?2
       RETURNING fails, locked_until`
    ).bind(key, now, MAX_FAILS, now - LOCK_MS, LOCK_MS).first();
    console.log(`admin login failed (${Number(r?.fails ?? 1)}/${MAX_FAILS})`);
    if (r && r.locked_until > now) throw new HttpError(429, MSG.adminLocked, { "Retry-After": String(Math.ceil(LOCK_MS / 1e3)) });
    throw new HttpError(401, MSG.badAdminCredentials);
  }
  if (att) await env.DB.prepare("DELETE FROM admin_login_attempts WHERE login = ?1").bind(key).run();
  const token = await signAdminJwt({ sub: admin.id, v }, secret, now);
  console.log(`admin login: ${admin.role} ${admin.id}`);
  return json({ token, admin });
}
__name(adminLogin, "adminLogin");
async function adminMe({ req, env }) {
  return json({ admin: await requireAdmin(req, env) });
}
__name(adminMe, "adminMe");

// src/validate.ts
var CONTROL = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;
function optText(body, key, opts) {
  const v = body[key];
  if (v === void 0) return void 0;
  if (v === null && opts.nullable) return "";
  if (typeof v !== "string") throw new HttpError(400, opts.msg ?? MSG.badText(key));
  const s = v.trim();
  if (s.length < (opts.min ?? 0) || s.length > opts.max || CONTROL.test(s)) throw new HttpError(400, opts.msg ?? MSG.badText(key));
  return s;
}
__name(optText, "optText");
function reqText(body, key, opts) {
  const s = optText(body, key, { ...opts, min: Math.max(1, opts.min ?? 1) });
  if (s === void 0) throw new HttpError(400, opts.msg ?? MSG.badText(key));
  return s;
}
__name(reqText, "reqText");
function optInt(body, key, opts) {
  const v = body[key];
  if (v === void 0) return void 0;
  if (v === null && opts.nullable) return null;
  if (typeof v !== "number" || !Number.isInteger(v) || v < opts.min || v > opts.max) throw new HttpError(400, opts.msg ?? MSG.badNumber(key));
  return v;
}
__name(optInt, "optInt");
function optBool(body, key) {
  const v = body[key];
  if (v === void 0) return void 0;
  if (typeof v !== "boolean") throw new HttpError(400, MSG.badBool(key));
  return v;
}
__name(optBool, "optBool");
var isLang = /* @__PURE__ */ __name((v) => typeof v === "string" && LANG_CODES.includes(v), "isLang");
function reqLang(v) {
  if (!isLang(v)) throw new HttpError(400, MSG.badLangCode);
  return v;
}
__name(reqLang, "reqLang");
function requireSome(values) {
  if (values.every((v) => v === void 0)) throw new HttpError(400, MSG.nothingToUpdate);
}
__name(requireSome, "requireSome");

// src/admin-admins.ts
var LOGIN_RE = /^[A-Za-z0-9._-]{3,32}$/;
var SELECT = `SELECT a.id, a.login, a.name, a.role, a.org_id, a.created_at, o.name AS org_name
  FROM admins a LEFT JOIN orgs o ON o.id = a.org_id`;
var toListed = /* @__PURE__ */ __name((r) => ({ ...toAdmin(r), createdAt: Number(r.created_at) }), "toListed");
async function loadAdmin(env, id) {
  if (id === ENV_SUPER_ID) throw new HttpError(403, MSG.envAdminReadonly);
  const r = await env.DB.prepare(`${SELECT} WHERE a.id = ?1`).bind(id).first();
  if (!r) throw new HttpError(404, MSG.adminNotFound);
  return r;
}
__name(loadAdmin, "loadAdmin");
function parseRole(v) {
  if (v === void 0) return void 0;
  if (v !== "super" && v !== "center") throw new HttpError(400, MSG.badRole);
  return v;
}
__name(parseRole, "parseRole");
function parsePassword(v) {
  if (v === void 0) return void 0;
  if (typeof v !== "string" || v.length < 8 || v.length > 128) throw new HttpError(400, MSG.badAdminPassword);
  return v;
}
__name(parsePassword, "parsePassword");
async function orgExists(env, id) {
  const r = await env.DB.prepare("SELECT 1 AS x FROM orgs WHERE id = ?1").bind(id).first();
  if (!r) throw new HttpError(404, MSG.orgNotFound);
}
__name(orgExists, "orgExists");
async function resolveRole(env, me, role, orgId) {
  if (me.role === "center") {
    if (role !== "center") throw new HttpError(403, MSG.forbidden);
    if (orgId && orgId !== me.orgId) throw new HttpError(403, MSG.forbidden);
    return { role, orgId: me.orgId };
  }
  if (role === "super") return { role, orgId: null };
  if (!orgId) throw new HttpError(400, MSG.orgRequired);
  await orgExists(env, orgId);
  return { role, orgId };
}
__name(resolveRole, "resolveRole");
async function listAdmins({ req, env, url }) {
  const me = await requireAdmin(req, env);
  const org = me.role === "center" ? me.orgId : url.searchParams.get("org") || null;
  const stmt = org ? env.DB.prepare(`${SELECT} WHERE a.org_id = ?1 ORDER BY a.created_at, a.id`).bind(org) : env.DB.prepare(`${SELECT} ORDER BY (a.role = 'center'), o.name, a.created_at, a.id`);
  const { results } = await stmt.all();
  return json({ admins: results.map(toListed) });
}
__name(listAdmins, "listAdmins");
async function createAdmin({ req, env }) {
  const me = await requireAdmin(req, env);
  const body = await readJson(req);
  const login2 = typeof body.login === "string" ? body.login.trim() : "";
  if (!LOGIN_RE.test(login2)) throw new HttpError(400, MSG.badAdminLogin);
  const password = parsePassword(body.password);
  if (password === void 0) throw new HttpError(400, MSG.badAdminPassword);
  const name = optText(body, "name", { min: 2, max: 60, msg: MSG.badAdminName });
  if (name === void 0) throw new HttpError(400, MSG.badAdminName);
  const requestedOrg = typeof body.orgId === "string" ? body.orgId : body.orgId === null || body.orgId === void 0 ? null : "";
  if (requestedOrg === "") throw new HttpError(400, MSG.orgRequired);
  const { role, orgId } = await resolveRole(env, me, parseRole(body.role) ?? "center", requestedOrg);
  if (isEnvAdminLogin(env, login2)) throw new HttpError(409, MSG.loginTaken);
  const salt = randomSaltHex();
  const hash = await pbkdf2Hex(password, salt);
  const id = crypto.randomUUID();
  const now = Date.now();
  try {
    await env.DB.prepare(
      `INSERT INTO admins (id, login, name, role, org_id, pass_hash, pass_salt, pass_iter, created_at, updated_at)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?9)`
    ).bind(id, login2.toLowerCase(), name, role, orgId, hash, salt, PBKDF2_ITERATIONS, now).run();
  } catch (e) {
    if (/UNIQUE/i.test(e instanceof Error ? e.message : String(e))) throw new HttpError(409, MSG.loginTaken);
    throw e;
  }
  return json({ admin: toListed(await loadAdmin(env, id)) });
}
__name(createAdmin, "createAdmin");
async function updateAdmin({ req, env, params }) {
  const me = await requireAdmin(req, env);
  const target = await loadAdmin(env, params.id ?? "");
  if (me.role === "center") assertOrgAccess(me, target.org_id);
  const body = await readJson(req);
  const name = optText(body, "name", { min: 2, max: 60, msg: MSG.badAdminName });
  const password = parsePassword(body.password);
  const role = parseRole(body.role);
  if (body.orgId !== void 0 && body.orgId !== null && typeof body.orgId !== "string") throw new HttpError(400, MSG.orgRequired);
  const orgIdIn = body.orgId;
  requireSome([name, password, role, orgIdIn]);
  const sets = [];
  const binds = [target.id];
  const set = /* @__PURE__ */ __name((col, v) => {
    binds.push(v);
    sets.push(`${col} = ?${binds.length}`);
  }, "set");
  if (role !== void 0 || orgIdIn !== void 0) {
    if (target.id === me.id && (role ?? target.role) !== me.role) throw new HttpError(403, MSG.forbidden);
    const next = await resolveRole(env, me, role ?? target.role, orgIdIn === void 0 ? target.org_id : orgIdIn);
    set("role", next.role);
    set("org_id", next.orgId);
  }
  if (name !== void 0) set("name", name);
  if (password !== void 0) {
    const salt = randomSaltHex();
    set("pass_hash", await pbkdf2Hex(password, salt));
    set("pass_salt", salt);
    set("pass_iter", PBKDF2_ITERATIONS);
  }
  set("updated_at", Date.now());
  await env.DB.prepare(`UPDATE admins SET ${sets.join(", ")} WHERE id = ?1`).bind(...binds).run();
  return json({ admin: toListed(await loadAdmin(env, target.id)) });
}
__name(updateAdmin, "updateAdmin");
async function deleteAdmin({ req, env, params }) {
  const me = await requireAdmin(req, env);
  const id = params.id ?? "";
  if (id === me.id) throw new HttpError(400, MSG.cannotDeleteSelf);
  const target = await loadAdmin(env, id);
  if (me.role === "center") assertOrgAccess(me, target.org_id);
  await env.DB.prepare("DELETE FROM admins WHERE id = ?1").bind(target.id).run();
  return json({ ok: true });
}
__name(deleteAdmin, "deleteAdmin");

// src/media.ts
var IMAGE_TYPES = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp" };
var AUDIO_TYPES = {
  "audio/mpeg": "mp3",
  "audio/mp4": "m4a",
  "audio/x-m4a": "m4a",
  "audio/aac": "aac",
  "audio/wav": "wav",
  "audio/x-wav": "wav"
};
var MB = 1024 * 1024;
var KEY_RE = /^[A-Za-z0-9][A-Za-z0-9._-]{0,199}$/;
var IMMUTABLE = "public, max-age=31536000, immutable";
function bucket(env) {
  if (!env.MEDIA) {
    console.error("R2 binding MEDIA is missing (wrangler.toml [[r2_buckets]])");
    throw new HttpError(500, MSG.mediaNotConfigured);
  }
  return env.MEDIA;
}
__name(bucket, "bucket");
function mediaUrl(origin, key) {
  return key ? `${origin}/media/${encodeURIComponent(key)}` : void 0;
}
__name(mediaUrl, "mediaUrl");
function deleteMediaLater(ctx, env, keys) {
  const list = keys.filter((k) => !!k);
  if (!list.length || !env.MEDIA) return;
  const media = env.MEDIA;
  ctx.waitUntil(
    (async () => {
      for (let i = 0; i < list.length; i += 1e3) await media.delete(list.slice(i, i + 1e3));
    })().catch((e) => console.error("media delete failed:", e instanceof Error ? e.message : String(e)))
  );
}
__name(deleteMediaLater, "deleteMediaLater");
async function storeUpload(req, env, opts) {
  const media = bucket(env);
  const type = (req.headers.get("Content-Type") ?? "").split(";")[0].trim().toLowerCase();
  const ext = opts.types[type];
  if (!ext) throw new HttpError(415, MSG.badMediaType);
  const lenHeader = req.headers.get("Content-Length");
  if (lenHeader === null) throw new HttpError(411, MSG.lengthRequired);
  const len = Number(lenHeader);
  if (!Number.isSafeInteger(len) || len < 0) throw new HttpError(400, MSG.badRequest);
  if (len > opts.maxBytes) throw new HttpError(413, MSG.mediaTooLarge(Math.round(opts.maxBytes / MB)));
  if (len === 0 || !req.body) throw new HttpError(400, MSG.emptyFile);
  const key = `${opts.prefix}-${randomId(6)}.${ext}`;
  await media.put(key, req.body, { httpMetadata: { contentType: type, cacheControl: IMMUTABLE } });
  return key;
}
__name(storeUpload, "storeUpload");
function parseRange(header) {
  if (!header) return null;
  const m = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!m) return null;
  const [, a, b] = m;
  if (!a && !b) return null;
  if (!a) return { suffix: Number(b) };
  const offset = Number(a);
  if (!b) return { offset };
  const end = Number(b);
  if (end < offset) return null;
  return { offset, length: end - offset + 1 };
}
__name(parseRange, "parseRange");
function baseHeaders() {
  const h = new Headers(CORS_HEADERS);
  h.set("Cache-Control", IMMUTABLE);
  h.set("Accept-Ranges", "bytes");
  return h;
}
__name(baseHeaders, "baseHeaders");
async function getMedia({ req, env, params }) {
  const key = params.key ?? "";
  if (!KEY_RE.test(key)) return errorResponse(404, MSG.notFound);
  const media = bucket(env);
  const range = parseRange(req.headers.get("Range"));
  let obj;
  try {
    obj = await media.get(key, { onlyIf: req.headers, ...range ? { range } : {} });
  } catch {
    const head = await media.head(key);
    if (!head) return errorResponse(404, MSG.notFound);
    return errorResponse(416, MSG.badRange, { "Content-Range": `bytes */${head.size}` });
  }
  if (!obj) return errorResponse(404, MSG.notFound);
  const headers = baseHeaders();
  obj.writeHttpMetadata(headers);
  headers.set("Cache-Control", IMMUTABLE);
  headers.set("ETag", obj.httpEtag);
  if (!obj.body) return new Response(null, { status: 304, headers });
  if (range && obj.range) {
    const r = obj.range;
    const offset = r.suffix !== void 0 ? Math.max(0, obj.size - r.suffix) : r.offset ?? 0;
    const length = Math.min(r.suffix !== void 0 ? r.suffix : r.length ?? obj.size, obj.size - offset);
    headers.set("Content-Range", `bytes ${offset}-${offset + length - 1}/${obj.size}`);
    return new Response(obj.body, { status: 206, headers });
  }
  return new Response(obj.body, { status: 200, headers });
}
__name(getMedia, "getMedia");
async function headMedia({ env, params }) {
  const key = params.key ?? "";
  const obj = KEY_RE.test(key) ? await bucket(env).head(key) : null;
  if (!obj) return new Response(null, { status: 404, headers: CORS_HEADERS });
  const headers = baseHeaders();
  obj.writeHttpMetadata(headers);
  headers.set("Cache-Control", IMMUTABLE);
  headers.set("ETag", obj.httpEtag);
  headers.set("Content-Length", String(obj.size));
  return new Response(null, { status: 200, headers });
}
__name(headMedia, "headMedia");

// src/content.ts
var VERSION_MEMO_MS = 2e3;
var versionMemo = null;
async function readVersion(env) {
  const now = Date.now();
  if (versionMemo && now - versionMemo.at < VERSION_MEMO_MS) return versionMemo.version;
  const row = await env.DB.prepare("SELECT version FROM content_meta WHERE id = 1").first();
  const version = Number(row?.version ?? 0);
  versionMemo = { version, at: now };
  return version;
}
__name(readVersion, "readVersion");
async function commitContent(env, statements) {
  const bump = env.DB.prepare("UPDATE content_meta SET version = version + 1, updated_at = ?1 WHERE id = 1").bind(Date.now());
  const results = await env.DB.batch([...statements, bump]);
  versionMemo = null;
  return results.slice(0, statements.length);
}
__name(commitContent, "commitContent");
function parseJson(s) {
  if (!s) return void 0;
  try {
    return JSON.parse(s);
  } catch {
    return void 0;
  }
}
__name(parseJson, "parseJson");
function toLanguageInfo(r) {
  return {
    code: r.code,
    name: r.name,
    short: r.short,
    label: r.label,
    level: r.level,
    speech: r.speech,
    reverseLabel: r.reverse_label,
    bundlePrice: Number(r.bundle_price) || 0
  };
}
__name(toLanguageInfo, "toLanguageInfo");
function toWord(r, origin) {
  const w = {
    id: r.id,
    word: r.word,
    ipa: r.ipa,
    pos: r.pos,
    translation: r.translation,
    definition: r.definition,
    example: r.example,
    exampleUz: r.example_uz
  };
  const mnemonic = parseJson(r.mnemonic);
  if (mnemonic) w.mnemonic = mnemonic;
  const quiz = parseJson(r.quiz);
  if (quiz && quiz.length) w.quiz = quiz;
  const cardNumber = /^en-card-([1-9]\d?|100)$/.exec(r.id)?.[1];
  const card = cardNumber ? `${origin}/english-cards/${cardNumber}` : void 0;
  if (card) w.backImage = `${card}-back.jpg`;
  const image = mediaUrl(origin, r.image_key) ?? (card && `${card}-front.jpg`);
  if (image) w.image = image;
  const audio = mediaUrl(origin, r.audio_key) ?? (cardNumber && Number(cardNumber) >= 51 ? `${card}.wav` : void 0);
  if (audio) w.audio = audio;
  return w;
}
__name(toWord, "toWord");
function toAppStage(r, words) {
  const org = !!r.org_id;
  const s = {
    id: r.id,
    lang: r.lang,
    order: Number(r.ord),
    title: r.title,
    topics: Number(r.topics) || 0,
    free: org ? true : !!r.free,
    price: org ? 0 : Number(r.price) || 0,
    words
  };
  if (!org && r.old_price !== null && r.old_price !== void 0) s.oldPrice = Number(r.old_price);
  if (org) s.orgId = r.org_id;
  const { words: w, ...rest } = s;
  return { ...rest, words: w };
}
__name(toAppStage, "toAppStage");
function toOrgBrief(r, origin) {
  return { id: r.id, name: r.name, color: r.color, logo: mediaUrl(origin, r.logo_key) ?? null };
}
__name(toOrgBrief, "toOrgBrief");
function groupWords(rows, origin) {
  const byStage = /* @__PURE__ */ new Map();
  for (const r of rows) {
    let list = byStage.get(r.stage_id);
    if (!list) byStage.set(r.stage_id, list = []);
    list.push(toWord(r, origin));
  }
  return byStage;
}
__name(groupWords, "groupWords");
var memory = /* @__PURE__ */ new Map();
var CACHE_TTL_S = 7 * 24 * 3600;
function cacheKey(origin, version) {
  return new Request(`${origin}/__cache/content-global/v${version}`);
}
__name(cacheKey, "cacheKey");
function remember(origin, gp) {
  const cur = memory.get(origin);
  if (cur && cur.version > gp.version) return;
  if (!cur && memory.size >= 8) memory.clear();
  memory.set(origin, gp);
}
__name(remember, "remember");
async function buildGlobal(env, origin) {
  const [v, l, s, w] = await env.DB.batch([
    env.DB.prepare("SELECT version FROM content_meta WHERE id = 1"),
    env.DB.prepare("SELECT * FROM content_languages ORDER BY ord, code"),
    env.DB.prepare("SELECT * FROM content_stages WHERE org_id IS NULL ORDER BY lang, ord, id"),
    env.DB.prepare(
      `SELECT w.* FROM content_words w JOIN content_stages s ON s.id = w.stage_id
       WHERE s.org_id IS NULL ORDER BY w.stage_id, w.ord, w.id`
    )
  ]);
  const version = Number(v?.results[0]?.version ?? 0);
  const words = groupWords(w?.results ?? [], origin);
  const stagesByLang = /* @__PURE__ */ new Map();
  for (const r of s?.results ?? []) {
    let list = stagesByLang.get(r.lang);
    if (!list) stagesByLang.set(r.lang, list = []);
    list.push(r);
  }
  const gp = { version, langs: [], paid: {} };
  for (const lr of l?.results ?? []) {
    const stages = stagesByLang.get(lr.code) ?? [];
    const stageJson = stages.map((st) => JSON.stringify(toAppStage(st, words.get(st.id) ?? [])));
    const base = JSON.stringify(toLanguageInfo(lr));
    gp.langs.push({ code: lr.code, head: `${base.slice(0, -1)},"stages":[${stageJson.join(",")}`, hasStages: stageJson.length > 0 });
    gp.paid[lr.code] = stages.filter((st) => !st.free).map((st) => st.id);
  }
  return gp;
}
__name(buildGlobal, "buildGlobal");
async function getGlobal(env, ctx, origin, version) {
  const hit = memory.get(origin);
  if (hit && hit.version >= version) return hit;
  try {
    const cached2 = await caches.default.match(cacheKey(origin, version));
    if (cached2) {
      const gp2 = await cached2.json();
      remember(origin, gp2);
      return gp2;
    }
  } catch (e) {
    console.warn("content cache read failed:", e instanceof Error ? e.message : String(e));
  }
  const gp = await buildGlobal(env, origin);
  remember(origin, gp);
  const res = new Response(JSON.stringify(gp), {
    headers: { "Content-Type": "application/json", "Cache-Control": `public, max-age=${CACHE_TTL_S}` }
  });
  ctx.waitUntil(caches.default.put(cacheKey(origin, gp.version), res).catch(() => void 0));
  return gp;
}
__name(getGlobal, "getGlobal");
var ACTIVE_ORGS_OF_USER = `SELECT o.id FROM orgs o
  WHERE o.id IN (SELECT org_id FROM memberships WHERE user_id = ?1)
    AND o.active = 1 AND (o.expires_at IS NULL OR o.expires_at > ?2)`;
function respond(body, status, etag, isPrivate) {
  return new Response(body, {
    status,
    headers: {
      ...body !== null ? { "Content-Type": "application/json; charset=utf-8" } : {},
      ETag: etag,
      "Cache-Control": isPrivate ? "private, no-cache" : "public, max-age=60",
      Vary: "Authorization",
      ...CORS_HEADERS
    }
  });
}
__name(respond, "respond");
function assemble(gp, version, orgStages, unlocked, orgs) {
  const langs = gp.langs.map((l) => {
    const extra = orgStages.get(l.code);
    const tail = extra && extra.length ? (l.hasStages ? "," : "") + extra.join(",") : "";
    return `${l.head}${tail}]}`;
  });
  return `{"version":${JSON.stringify(version)},"languages":[${langs.join(",")}],"unlocked":${JSON.stringify(unlocked)},"orgs":${JSON.stringify(orgs)}}`;
}
__name(assemble, "assemble");
async function getContent({ req, env, ctx, url }) {
  const origin = url.origin;
  const token = bearerToken(req);
  const claims = token ? await verifyJwt(token, jwtSecret(env)) : null;
  const isPrivate = token !== null;
  const ifNoneMatch = req.headers.get("If-None-Match");
  if (!claims) {
    const version2 = await readVersion(env);
    if (etagMatches(ifNoneMatch, `"c${version2}"`)) return respond(null, 304, `"c${version2}"`, isPrivate);
    const gp2 = await getGlobal(env, ctx, origin, version2);
    const tag2 = `c${gp2.version}`;
    return respond(assemble(gp2, tag2, /* @__PURE__ */ new Map(), [], []), 200, `"${tag2}"`, isPrivate);
  }
  const now = Date.now();
  const [v, o, s, w] = await env.DB.batch([
    env.DB.prepare("SELECT version FROM content_meta WHERE id = 1"),
    env.DB.prepare(
      `SELECT id, name, color, logo_key, unlock_all, langs FROM orgs
       WHERE id IN (${ACTIVE_ORGS_OF_USER}) ORDER BY name, id`
    ).bind(claims.sub, now),
    env.DB.prepare(`SELECT * FROM content_stages WHERE org_id IN (${ACTIVE_ORGS_OF_USER}) ORDER BY lang, ord, id`).bind(claims.sub, now),
    env.DB.prepare(
      `SELECT w.* FROM content_words w JOIN content_stages s ON s.id = w.stage_id
       WHERE s.org_id IN (${ACTIVE_ORGS_OF_USER}) ORDER BY w.stage_id, w.ord, w.id`
    ).bind(claims.sub, now)
  ]);
  const version = Number(v?.results[0]?.version ?? 0);
  const orgRows = o?.results ?? [];
  const userTag = orgRows.length ? "-" + (await sha256Hex(JSON.stringify(orgRows))).slice(0, 8) : "";
  if (etagMatches(ifNoneMatch, `"c${version}${userTag}"`)) return respond(null, 304, `"c${version}${userTag}"`, true);
  const gp = await getGlobal(env, ctx, origin, version);
  const words = groupWords(w?.results ?? [], origin);
  const orgStages = /* @__PURE__ */ new Map();
  for (const st of s?.results ?? []) {
    let list = orgStages.get(st.lang);
    if (!list) orgStages.set(st.lang, list = []);
    list.push(JSON.stringify(toAppStage(st, words.get(st.id) ?? [])));
  }
  const unlocked = /* @__PURE__ */ new Set();
  for (const org of orgRows) {
    if (!org.unlock_all) continue;
    for (const lang of parseJson(org.langs) ?? []) for (const id of gp.paid[lang] ?? []) unlocked.add(id);
  }
  const orgs = orgRows.map((r) => toOrgBrief(r, origin));
  const tag = `c${gp.version}${userTag}`;
  return respond(assemble(gp, tag, orgStages, [...unlocked], orgs), 200, `"${tag}"`, true);
}
__name(getContent, "getContent");

// src/admin-content.ts
var MAX_PRICE = 1e8;
var MAX_ORDER = 1e5;
var MEDIA_MAX_BYTES = 5 * MB;
function toAdminStage(r, admin) {
  return {
    id: r.id,
    lang: r.lang,
    order: Number(r.ord),
    title: r.title,
    topics: Number(r.topics) || 0,
    free: !!r.free,
    price: Number(r.price) || 0,
    oldPrice: r.old_price === null || r.old_price === void 0 ? null : Number(r.old_price),
    orgId: r.org_id ?? null,
    wordCount: Number(r.word_count ?? 0),
    imageCount: Number(r.image_count ?? 0),
    audioCount: Number(r.audio_count ?? 0),
    updatedAt: Number(r.updated_at),
    ...admin.role === "center" ? { readOnly: r.org_id !== admin.orgId } : {}
  };
}
__name(toAdminStage, "toAdminStage");
function toAdminWord(r, origin) {
  return { ...toWord(r, origin), stageId: r.stage_id, order: Number(r.ord), updatedAt: Number(r.updated_at) };
}
__name(toAdminWord, "toAdminWord");
async function loadStage(env, id) {
  const s = await env.DB.prepare("SELECT * FROM content_stages WHERE id = ?1").bind(id).first();
  if (!s) throw new HttpError(404, MSG.stageNotFound);
  return s;
}
__name(loadStage, "loadStage");
async function loadStageForWrite(env, admin, id) {
  const s = await loadStage(env, id);
  if (admin.role !== "super") assertOrgAccess(admin, s.org_id);
  return s;
}
__name(loadStageForWrite, "loadStageForWrite");
async function loadWordForWrite(env, admin, id) {
  const w = await env.DB.prepare("SELECT w.*, s.org_id FROM content_words w JOIN content_stages s ON s.id = w.stage_id WHERE w.id = ?1").bind(id).first();
  if (!w) throw new HttpError(404, MSG.wordNotFound);
  if (admin.role !== "super") assertOrgAccess(admin, w.org_id);
  return w;
}
__name(loadWordForWrite, "loadWordForWrite");
var STAGE_WITH_COUNTS = `SELECT s.*, COUNT(w.id) AS word_count, COUNT(w.image_key) AS image_count, COUNT(w.audio_key) AS audio_count
  FROM content_stages s LEFT JOIN content_words w ON w.stage_id = s.id`;
async function stageWithCounts(env, id) {
  const r = await env.DB.prepare(`${STAGE_WITH_COUNTS} WHERE s.id = ?1 GROUP BY s.id`).bind(id).first();
  if (!r) throw new HttpError(404, MSG.stageNotFound);
  return r;
}
__name(stageWithCounts, "stageWithCounts");
async function listLanguages({ req, env }) {
  await requireAdmin(req, env);
  const { results } = await env.DB.prepare("SELECT * FROM content_languages ORDER BY ord, code").all();
  return json({ languages: results.map(toLanguageInfo) });
}
__name(listLanguages, "listLanguages");
async function updateLanguage({ req, env, params }) {
  requireSuper(await requireAdmin(req, env));
  const code = params.code ?? "";
  if (!isLang(code)) throw new HttpError(404, MSG.langNotFound);
  const body = await readJson(req);
  const f = {
    name: optText(body, "name", { min: 1, max: 40 }),
    short: optText(body, "short", { min: 1, max: 8 }),
    label: optText(body, "label", { min: 1, max: 40 }),
    level: optText(body, "level", { min: 1, max: 20 }),
    speech: optText(body, "speech", { min: 2, max: 20 }),
    reverseLabel: optText(body, "reverseLabel", { min: 1, max: 60 }),
    bundlePrice: optInt(body, "bundlePrice", { min: 0, max: MAX_PRICE })
  };
  requireSome(Object.values(f));
  const [r] = await commitContent(env, [
    env.DB.prepare(
      `UPDATE content_languages SET name = COALESCE(?2, name), short = COALESCE(?3, short), label = COALESCE(?4, label),
         level = COALESCE(?5, level), speech = COALESCE(?6, speech), reverse_label = COALESCE(?7, reverse_label),
         bundle_price = COALESCE(?8, bundle_price), updated_at = ?9
       WHERE code = ?1 RETURNING *`
    ).bind(code, f.name ?? null, f.short ?? null, f.label ?? null, f.level ?? null, f.speech ?? null, f.reverseLabel ?? null, f.bundlePrice ?? null, Date.now())
  ]);
  const row = r?.results[0];
  if (!row) throw new HttpError(404, MSG.langNotFound);
  return json({ language: toLanguageInfo(row) });
}
__name(updateLanguage, "updateLanguage");
async function listStages({ req, env, url }) {
  const admin = await requireAdmin(req, env);
  const lang = url.searchParams.get("lang");
  if (lang && !isLang(lang)) throw new HttpError(400, MSG.badLangCode);
  const where = [];
  const binds = [];
  if (lang) {
    binds.push(lang);
    where.push(`s.lang = ?${binds.length}`);
  }
  if (admin.role === "center") {
    binds.push(admin.orgId);
    where.push(`(s.org_id IS NULL OR s.org_id = ?${binds.length})`);
  } else {
    const org = url.searchParams.get("org") ?? "global";
    if (org === "global" || org === "") where.push("s.org_id IS NULL");
    else if (org !== "all") {
      binds.push(org);
      where.push(`s.org_id = ?${binds.length}`);
    }
  }
  const { results } = await env.DB.prepare(
    `${STAGE_WITH_COUNTS} ${where.length ? "WHERE " + where.join(" AND ") : ""}
     GROUP BY s.id ORDER BY s.lang, (s.org_id IS NOT NULL), s.org_id, s.ord, s.id`
  ).bind(...binds).all();
  return json({ stages: results.map((r) => toAdminStage(r, admin)) });
}
__name(listStages, "listStages");
function stageFields(body) {
  return {
    title: optText(body, "title", { min: 1, max: 80, msg: MSG.badStageTitle }),
    order: optInt(body, "order", { min: 1, max: MAX_ORDER }),
    topics: optInt(body, "topics", { min: 0, max: 1e3 }),
    free: optBool(body, "free"),
    price: optInt(body, "price", { min: 0, max: MAX_PRICE }),
    oldPrice: optInt(body, "oldPrice", { min: 0, max: MAX_PRICE, nullable: true })
  };
}
__name(stageFields, "stageFields");
async function createStage({ req, env }) {
  const admin = await requireAdmin(req, env);
  const body = await readJson(req);
  const lang = reqLang(body.lang);
  const title = reqText(body, "title", { max: 80, msg: MSG.badStageTitle });
  const f = stageFields(body);
  let orgId = null;
  if (admin.role === "center") orgId = admin.orgId;
  else if (typeof body.orgId === "string" && body.orgId) {
    const org = await env.DB.prepare("SELECT id FROM orgs WHERE id = ?1").bind(body.orgId).first();
    if (!org) throw new HttpError(404, MSG.orgNotFound);
    orgId = org.id;
  } else if (body.orgId !== void 0 && body.orgId !== null && body.orgId !== "") throw new HttpError(400, MSG.badText("orgId"));
  const isOrg = orgId !== null;
  const now = Date.now();
  for (let attempt = 0; attempt < 5; attempt++) {
    let id;
    if (isOrg) id = `${lang}-o${randomId(6)}`;
    else {
      const { results } = await env.DB.prepare("SELECT id FROM content_stages WHERE lang = ?1 AND org_id IS NULL").bind(lang).all();
      const re = new RegExp(`^${lang}-(\\d+)$`);
      const max = results.reduce((m, r) => Math.max(m, Number(re.exec(r.id)?.[1] ?? 0)), 0);
      id = `${lang}-${max + 1 + attempt}`;
    }
    const order = f.order ?? Number(
      (await env.DB.prepare("SELECT COALESCE(MAX(ord), 0) + 1 AS n FROM content_stages WHERE lang = ?1 AND (org_id IS NULL OR org_id = ?2)").bind(lang, orgId).first())?.n ?? 1
    );
    try {
      await commitContent(env, [
        env.DB.prepare(
          `INSERT INTO content_stages (id, lang, org_id, ord, title, topics, free, price, old_price, created_at, updated_at)
           VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?10)`
        ).bind(
          id,
          lang,
          orgId,
          order,
          title,
          f.topics ?? 0,
          isOrg ? 1 : f.free ? 1 : 0,
          isOrg ? 0 : f.price ?? 0,
          isOrg ? null : f.oldPrice ?? null,
          now
        )
      ]);
      return json({ stage: toAdminStage(await stageWithCounts(env, id), admin) });
    } catch (e) {
      if (!/UNIQUE|PRIMARY KEY/i.test(e instanceof Error ? e.message : String(e))) throw e;
    }
  }
  throw new HttpError(409, MSG.conflict);
}
__name(createStage, "createStage");
async function updateStage({ req, env, params }) {
  const admin = await requireAdmin(req, env);
  const stage = await loadStageForWrite(env, admin, params.id ?? "");
  const body = await readJson(req);
  const f = stageFields(body);
  requireSome(Object.values(f));
  const isOrg = stage.org_id !== null;
  const sets = [];
  const binds = [stage.id];
  const set = /* @__PURE__ */ __name((col, v) => {
    binds.push(v);
    sets.push(`${col} = ?${binds.length}`);
  }, "set");
  if (f.title !== void 0) set("title", f.title);
  if (f.order !== void 0) set("ord", f.order);
  if (f.topics !== void 0) set("topics", f.topics);
  if (!isOrg) {
    if (f.free !== void 0) set("free", f.free ? 1 : 0);
    if (f.price !== void 0) set("price", f.price);
    if (f.oldPrice !== void 0) set("old_price", f.oldPrice);
  }
  set("updated_at", Date.now());
  await commitContent(env, [env.DB.prepare(`UPDATE content_stages SET ${sets.join(", ")} WHERE id = ?1`).bind(...binds)]);
  return json({ stage: toAdminStage(await stageWithCounts(env, stage.id), admin) });
}
__name(updateStage, "updateStage");
async function deleteStage({ req, env, ctx, params }) {
  const admin = await requireAdmin(req, env);
  const stage = await loadStageForWrite(env, admin, params.id ?? "");
  const { results } = await env.DB.prepare("SELECT image_key, audio_key FROM content_words WHERE stage_id = ?1").bind(stage.id).all();
  await commitContent(env, [
    env.DB.prepare("DELETE FROM content_words WHERE stage_id = ?1").bind(stage.id),
    env.DB.prepare("DELETE FROM content_stages WHERE id = ?1").bind(stage.id)
  ]);
  deleteMediaLater(
    ctx,
    env,
    results.flatMap((r) => [r.image_key, r.audio_key])
  );
  return json({ ok: true });
}
__name(deleteStage, "deleteStage");
async function listStageWords({ req, env, url, params }) {
  const admin = await requireAdmin(req, env);
  const id = params.id ?? "";
  const [s, w] = await env.DB.batch([
    env.DB.prepare("SELECT * FROM content_stages WHERE id = ?1").bind(id),
    env.DB.prepare("SELECT * FROM content_words WHERE stage_id = ?1 ORDER BY ord, id").bind(id)
  ]);
  const stage = s?.results[0];
  if (!stage) throw new HttpError(404, MSG.stageNotFound);
  if (admin.role === "center" && stage.org_id !== null) assertOrgAccess(admin, stage.org_id);
  return json({ words: (w?.results ?? []).map((r) => toAdminWord(r, url.origin)) });
}
__name(listStageWords, "listStageWords");
var RU_TRANSLIT = {
  \u0430: "a",
  \u0431: "b",
  \u0432: "v",
  \u0433: "g",
  \u0434: "d",
  \u0435: "e",
  \u0451: "yo",
  \u0436: "zh",
  \u0437: "z",
  \u0438: "i",
  \u0439: "y",
  \u043A: "k",
  \u043B: "l",
  \u043C: "m",
  \u043D: "n",
  \u043E: "o",
  \u043F: "p",
  \u0440: "r",
  \u0441: "s",
  \u0442: "t",
  \u0443: "u",
  \u0444: "f",
  \u0445: "kh",
  \u0446: "ts",
  \u0447: "ch",
  \u0448: "sh",
  \u0449: "shch",
  \u044A: "",
  \u044B: "y",
  \u044C: "",
  \u044D: "e",
  \u044E: "yu",
  \u044F: "ya",
  \u045E: "o",
  \u049B: "q",
  \u0493: "g",
  \u04B3: "h"
};
function slugify(word) {
  const s = word.toLowerCase().replace(/[Ѐ-ӿ]/g, (ch) => RU_TRANSLIT[ch] ?? "").normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-").replace(/^-|-$/g, "").slice(0, 40).replace(/-$/, "");
  return s || randomId(6);
}
__name(slugify, "slugify");
function validMnemonic(v, word) {
  if (v === null) return null;
  if (!v || typeof v !== "object" || Array.isArray(v)) throw new HttpError(400, MSG.badMnemonic);
  const m = v;
  const hint = typeof m.hint === "string" ? m.hint.trim() : "";
  if (!hint || hint.length > 200) throw new HttpError(400, MSG.badMnemonic);
  const out = { hint };
  if (m.art !== void 0 && m.art !== null) {
    if (m.art !== "gift" && m.art !== "dlina") throw new HttpError(400, MSG.badMnemonic);
    out.art = m.art;
  }
  if (m.highlight !== void 0 && m.highlight !== null) {
    const h = m.highlight;
    if (typeof h !== "number" || !Number.isInteger(h) || h < 0 || h > word.length - 1) throw new HttpError(400, MSG.badMnemonic);
    out.highlight = h;
  }
  return JSON.stringify({ ...out.art ? { art: out.art } : {}, ...out.highlight !== void 0 ? { highlight: out.highlight } : {}, hint: out.hint });
}
__name(validMnemonic, "validMnemonic");
function validQuiz(v) {
  if (v === null) return null;
  if (!Array.isArray(v) || v.length > 10) throw new HttpError(400, MSG.badQuiz);
  if (!v.length) return null;
  const items = v.map((q) => {
    if (!q || typeof q !== "object") throw new HttpError(400, MSG.badQuiz);
    const { question, options, answer } = q;
    const qs = typeof question === "string" ? question.trim() : "";
    if (!qs || qs.length > 200 || !Array.isArray(options) || options.length < 2 || options.length > 6) throw new HttpError(400, MSG.badQuiz);
    const opts = options.map((o) => typeof o === "string" ? o.trim() : "");
    if (opts.some((o) => !o || o.length > 100)) throw new HttpError(400, MSG.badQuiz);
    const ans = typeof answer === "string" ? answer.trim() : "";
    if (!opts.includes(ans)) throw new HttpError(400, MSG.badQuiz);
    return { question: qs, options: opts, answer: ans };
  });
  return JSON.stringify(items);
}
__name(validQuiz, "validQuiz");
function wordFields(body, current) {
  const c = {
    word: optText(body, "word", { min: 1, max: 100, msg: MSG.wordRequired }),
    translation: optText(body, "translation", { min: 1, max: 200, msg: MSG.wordRequired }),
    ipa: optText(body, "ipa", { max: 100, nullable: true }),
    pos: optText(body, "pos", { max: 60, nullable: true }),
    definition: optText(body, "definition", { max: 500, nullable: true }),
    example: optText(body, "example", { max: 500, nullable: true }),
    example_uz: optText(body, "exampleUz", { max: 500, nullable: true })
  };
  const finalWord = c.word ?? current?.word ?? "";
  if (body.mnemonic !== void 0) c.mnemonic = validMnemonic(body.mnemonic, finalWord);
  else if (current && c.word !== void 0) {
    const m = parseJson(current.mnemonic);
    if (m && typeof m.highlight === "number" && m.highlight > finalWord.length - 1) throw new HttpError(400, MSG.badMnemonic);
  }
  if (body.quiz !== void 0) c.quiz = validQuiz(body.quiz);
  return c;
}
__name(wordFields, "wordFields");
async function nextWordOrder(env, stageId) {
  const r = await env.DB.prepare("SELECT COALESCE(MAX(ord), 0) + 1 AS n FROM content_words WHERE stage_id = ?1").bind(stageId).first();
  return Number(r?.n ?? 1);
}
__name(nextWordOrder, "nextWordOrder");
async function loadWord(env, id) {
  const w = await env.DB.prepare("SELECT * FROM content_words WHERE id = ?1").bind(id).first();
  if (!w) throw new HttpError(404, MSG.wordNotFound);
  return w;
}
__name(loadWord, "loadWord");
async function createWord({ req, env, url }) {
  const admin = await requireAdmin(req, env);
  const body = await readJson(req);
  if (typeof body.stageId !== "string" || !body.stageId) throw new HttpError(404, MSG.stageNotFound);
  const stage = await loadStageForWrite(env, admin, body.stageId);
  const c = wordFields(body);
  if (!c.word || !c.translation) throw new HttpError(400, MSG.wordRequired);
  const order = optInt(body, "order", { min: 1, max: MAX_ORDER }) ?? await nextWordOrder(env, stage.id);
  const base = `${stage.lang}-${slugify(c.word)}`;
  const now = Date.now();
  for (let attempt = 0; attempt < 5; attempt++) {
    const { results } = await env.DB.prepare("SELECT id FROM content_words WHERE id = ?1 OR id LIKE ?2").bind(base, `${base}-%`).all();
    const taken = new Set(results.map((r) => r.id));
    let id = base;
    for (let n = 2; taken.has(id); n++) id = `${base}-${n}`;
    try {
      await commitContent(env, [
        env.DB.prepare(
          `INSERT INTO content_words (id, stage_id, lang, ord, word, ipa, pos, translation, definition, example, example_uz,
             mnemonic, quiz, image_key, audio_key, created_at, updated_at)
           VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, NULL, NULL, ?14, ?14)`
        ).bind(
          id,
          stage.id,
          stage.lang,
          order,
          c.word,
          c.ipa ?? "",
          c.pos ?? "",
          c.translation,
          c.definition ?? "",
          c.example ?? "",
          c.example_uz ?? "",
          c.mnemonic ?? null,
          c.quiz ?? null,
          now
        )
      ]);
      return json({ word: toAdminWord(await loadWord(env, id), url.origin) });
    } catch (e) {
      if (!/UNIQUE|PRIMARY KEY/i.test(e instanceof Error ? e.message : String(e))) throw e;
    }
  }
  throw new HttpError(409, MSG.conflict);
}
__name(createWord, "createWord");
async function updateWord({ req, env, url, params }) {
  const admin = await requireAdmin(req, env);
  const word = await loadWordForWrite(env, admin, params.id ?? "");
  const body = await readJson(req);
  const c = wordFields(body, word);
  let order = optInt(body, "order", { min: 1, max: MAX_ORDER });
  let stageId;
  if (body.stageId !== void 0 && body.stageId !== word.stage_id) {
    if (typeof body.stageId !== "string" || !body.stageId) throw new HttpError(404, MSG.stageNotFound);
    const target = await loadStageForWrite(env, admin, body.stageId);
    if (target.lang !== word.lang) throw new HttpError(400, MSG.stageLangMismatch);
    stageId = target.id;
    order ??= await nextWordOrder(env, target.id);
  }
  requireSome([...Object.values(c), order, stageId]);
  const sets = [];
  const binds = [word.id];
  const set = /* @__PURE__ */ __name((col, v) => {
    binds.push(v);
    sets.push(`${col} = ?${binds.length}`);
  }, "set");
  for (const [col, v] of Object.entries(c)) if (v !== void 0) set(col, v);
  if (stageId !== void 0) set("stage_id", stageId);
  if (order !== void 0) set("ord", order);
  set("updated_at", Date.now());
  await commitContent(env, [env.DB.prepare(`UPDATE content_words SET ${sets.join(", ")} WHERE id = ?1`).bind(...binds)]);
  return json({ word: toAdminWord(await loadWord(env, word.id), url.origin) });
}
__name(updateWord, "updateWord");
async function deleteWord({ req, env, ctx, params }) {
  const admin = await requireAdmin(req, env);
  const word = await loadWordForWrite(env, admin, params.id ?? "");
  await commitContent(env, [env.DB.prepare("DELETE FROM content_words WHERE id = ?1").bind(word.id)]);
  deleteMediaLater(ctx, env, [word.image_key, word.audio_key]);
  return json({ ok: true });
}
__name(deleteWord, "deleteWord");
var MEDIA_COL = { image: "image_key", audio: "audio_key" };
async function putWordMedia(c, kind) {
  const { req, env, ctx, url, params } = c;
  const admin = await requireAdmin(req, env);
  const word = await loadWordForWrite(env, admin, params.id ?? "");
  const col = MEDIA_COL[kind];
  const key = await storeUpload(req, env, {
    prefix: `${kind === "image" ? "img" : "aud"}-${word.id.replace(/[^A-Za-z0-9-]/g, "")}`,
    types: kind === "image" ? IMAGE_TYPES : AUDIO_TYPES,
    maxBytes: MEDIA_MAX_BYTES
  });
  const old = word[col];
  const [r] = await commitContent(env, [
    env.DB.prepare(`UPDATE content_words SET ${col} = ?1, updated_at = ?2 WHERE id = ?3 AND ${col} IS ?4`).bind(key, Date.now(), word.id, old)
  ]);
  if (!r?.meta.changes) {
    deleteMediaLater(ctx, env, [key]);
    throw new HttpError(409, MSG.conflict);
  }
  deleteMediaLater(ctx, env, [old]);
  return json({ [kind]: mediaUrl(url.origin, key) });
}
__name(putWordMedia, "putWordMedia");
async function deleteWordMedia(c, kind) {
  const { req, env, ctx, params } = c;
  const admin = await requireAdmin(req, env);
  const word = await loadWordForWrite(env, admin, params.id ?? "");
  const col = MEDIA_COL[kind];
  const old = word[col];
  if (old) {
    await commitContent(env, [env.DB.prepare(`UPDATE content_words SET ${col} = NULL, updated_at = ?1 WHERE id = ?2`).bind(Date.now(), word.id)]);
    deleteMediaLater(ctx, env, [old]);
  }
  return json({ ok: true });
}
__name(deleteWordMedia, "deleteWordMedia");
var putWordImage = /* @__PURE__ */ __name((c) => putWordMedia(c, "image"), "putWordImage");
var putWordAudio = /* @__PURE__ */ __name((c) => putWordMedia(c, "audio"), "putWordAudio");
var deleteWordImage = /* @__PURE__ */ __name((c) => deleteWordMedia(c, "image"), "deleteWordImage");
var deleteWordAudio = /* @__PURE__ */ __name((c) => deleteWordMedia(c, "audio"), "deleteWordAudio");

// src/phone.ts
function normalizePhone(input) {
  if (typeof input !== "string" || input.length > 32) return null;
  let d = input.replace(/\D/g, "");
  if (d.startsWith("998") && d.length === 12) d = d.slice(3);
  if (d.length !== 9) return null;
  return `+998${d}`;
}
__name(normalizePhone, "normalizePhone");
var FIREBASE_PHONE_PREFIX = "fb:";
function realPhone(stored) {
  return stored && !stored.startsWith(FIREBASE_PHONE_PREFIX) ? stored : null;
}
__name(realPhone, "realPhone");
function maskPhone(phone) {
  if (phone.length < 8) return "***";
  return `${phone.slice(0, 6)}${"*".repeat(phone.length - 8)}${phone.slice(-2)}`;
}
__name(maskPhone, "maskPhone");
function scrubPhones(text) {
  return text.replace(/\+?\d{9,15}/g, (m) => maskPhone(m));
}
__name(scrubPhones, "scrubPhones");

// src/time.ts
var TASHKENT_OFFSET_MS = 5 * 60 * 60 * 1e3;
var DAY_MS = 24 * 60 * 60 * 1e3;
var pad = /* @__PURE__ */ __name((n) => String(n).padStart(2, "0"), "pad");
var ymd = /* @__PURE__ */ __name((d) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`, "ymd");
function periodStarts(now = Date.now()) {
  const localMidnight = Math.floor((now + TASHKENT_OFFSET_MS) / DAY_MS) * DAY_MS;
  const sinceMonday = (new Date(localMidnight).getUTCDay() + 6) % 7;
  return { day: localMidnight - TASHKENT_OFFSET_MS, week: localMidnight - sinceMonday * DAY_MS - TASHKENT_OFFSET_MS };
}
__name(periodStarts, "periodStarts");
function periodKeys(now = Date.now()) {
  const local = new Date(now + TASHKENT_OFFSET_MS);
  const sinceMonday = (local.getUTCDay() + 6) % 7;
  const monday = new Date(local.getTime() - sinceMonday * DAY_MS);
  return { day: `d-${ymd(local)}`, week: `w-${ymd(monday)}` };
}
__name(periodKeys, "periodKeys");

// src/users.ts
var isAvatar = /* @__PURE__ */ __name((a) => typeof a === "string" && AVATARS.includes(a), "isAvatar");
var asAvatar = /* @__PURE__ */ __name((a) => isAvatar(a) ? a : "blue", "asAvatar");
var displayName = /* @__PURE__ */ __name((name) => name && name.trim() ? name : MSG.defaultName, "displayName");
function toUser(row) {
  return {
    id: row.id,
    phone: realPhone(row.phone),
    email: row.email ?? null,
    name: row.name ?? null,
    avatar: asAvatar(row.avatar),
    code: row.code
  };
}
__name(toUser, "toUser");
function toProfile(row) {
  return { id: row.id, name: displayName(row.name), avatar: asAvatar(row.avatar), code: row.code };
}
__name(toProfile, "toProfile");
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
__name(requireUser, "requireUser");

// src/admin-groups.ts
var SELECT2 = `SELECT g.*, o.name AS org_name, (SELECT COUNT(*) FROM memberships m WHERE m.group_id = g.id) AS students
  FROM groups g JOIN orgs o ON o.id = g.org_id`;
function toAdminGroup(r) {
  return {
    id: r.id,
    orgId: r.org_id,
    orgName: r.org_name,
    name: r.name,
    lang: r.lang,
    code: r.code,
    students: Number(r.students ?? 0),
    createdAt: Number(r.created_at)
  };
}
__name(toAdminGroup, "toAdminGroup");
async function loadGroup(env, admin, id) {
  const g = await env.DB.prepare(`${SELECT2} WHERE g.id = ?1`).bind(id).first();
  if (!g) throw new HttpError(404, MSG.groupNotFound);
  assertOrgAccess(admin, g.org_id);
  return g;
}
__name(loadGroup, "loadGroup");
var isUniqueError = /* @__PURE__ */ __name((e) => /UNIQUE/i.test(e instanceof Error ? e.message : String(e)), "isUniqueError");
async function listGroups({ req, env, url }) {
  const admin = await requireAdmin(req, env);
  const org = admin.role === "center" ? admin.orgId : url.searchParams.get("org") || null;
  const stmt = org ? env.DB.prepare(`${SELECT2} WHERE g.org_id = ?1 ORDER BY g.created_at DESC, g.id`).bind(org) : env.DB.prepare(`${SELECT2} ORDER BY o.name, g.created_at DESC, g.id`);
  const { results } = await stmt.all();
  return json({ groups: results.map(toAdminGroup) });
}
__name(listGroups, "listGroups");
async function createGroup({ req, env }) {
  const admin = await requireAdmin(req, env);
  const body = await readJson(req);
  const name = reqText(body, "name", { max: 60, msg: MSG.badGroupName });
  const lang = reqLang(body.lang);
  let orgId;
  if (admin.role === "center") {
    if (typeof body.orgId === "string" && body.orgId && body.orgId !== admin.orgId) throw new HttpError(403, MSG.forbidden);
    orgId = admin.orgId ?? "";
  } else {
    if (typeof body.orgId !== "string" || !body.orgId) throw new HttpError(400, MSG.orgRequired);
    orgId = body.orgId;
  }
  const org = await env.DB.prepare("SELECT id FROM orgs WHERE id = ?1").bind(orgId).first();
  if (!org) throw new HttpError(404, MSG.orgNotFound);
  const id = crypto.randomUUID();
  const now = Date.now();
  for (let i = 0; i < 10; i++) {
    try {
      await env.DB.prepare("INSERT INTO groups (id, org_id, name, lang, code, created_at, updated_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?6)").bind(id, orgId, name, lang, randomGroupCode(), now).run();
      return json({ group: toAdminGroup(await loadGroup(env, admin, id)) });
    } catch (e) {
      if (!isUniqueError(e)) throw e;
    }
  }
  throw new HttpError(409, MSG.conflict);
}
__name(createGroup, "createGroup");
async function updateGroup({ req, env, params }) {
  const admin = await requireAdmin(req, env);
  const g = await loadGroup(env, admin, params.id ?? "");
  const body = await readJson(req);
  const name = optText(body, "name", { min: 1, max: 60, msg: MSG.badGroupName });
  const lang = body.lang === void 0 ? void 0 : reqLang(body.lang);
  requireSome([name, lang]);
  await env.DB.prepare("UPDATE groups SET name = COALESCE(?2, name), lang = COALESCE(?3, lang), updated_at = ?4 WHERE id = ?1").bind(g.id, name ?? null, lang ?? null, Date.now()).run();
  return json({ group: toAdminGroup(await loadGroup(env, admin, g.id)) });
}
__name(updateGroup, "updateGroup");
async function regenerateGroupCode({ req, env, params }) {
  const admin = await requireAdmin(req, env);
  const g = await loadGroup(env, admin, params.id ?? "");
  for (let i = 0; i < 10; i++) {
    const code = randomGroupCode();
    try {
      await env.DB.prepare("UPDATE groups SET code = ?2, updated_at = ?3 WHERE id = ?1").bind(g.id, code, Date.now()).run();
      return json({ code, group: toAdminGroup(await loadGroup(env, admin, g.id)) });
    } catch (e) {
      if (!isUniqueError(e)) throw e;
    }
  }
  throw new HttpError(409, MSG.conflict);
}
__name(regenerateGroupCode, "regenerateGroupCode");
async function deleteGroup({ req, env, params }) {
  const admin = await requireAdmin(req, env);
  const g = await loadGroup(env, admin, params.id ?? "");
  await env.DB.batch([
    env.DB.prepare("DELETE FROM memberships WHERE group_id = ?1").bind(g.id),
    env.DB.prepare("DELETE FROM groups WHERE id = ?1").bind(g.id)
  ]);
  return json({ ok: true });
}
__name(deleteGroup, "deleteGroup");
function maskPhoneForTeacher(stored) {
  const phone = realPhone(stored);
  if (!phone) return "";
  const d = phone.replace(/\D/g, "");
  if (d.length !== 12) return "***";
  return `+${d.slice(0, 3)} ${d.slice(3, 5)} *** ** ${d.slice(-2)}`;
}
__name(maskPhoneForTeacher, "maskPhoneForTeacher");
async function listStudents({ req, env, params }) {
  const admin = await requireAdmin(req, env);
  const id = params.id ?? "";
  const [g, s] = await env.DB.batch([
    env.DB.prepare("SELECT * FROM groups WHERE id = ?1").bind(id),
    env.DB.prepare(
      `SELECT m.user_id, m.joined_at, u.name, u.phone,
              p.learned, p.xp, p.quiz_correct, p.quiz_total, p.streak, p.today_count, p.stages, p.updated_at
       FROM memberships m
       JOIN groups g ON g.id = m.group_id
       JOIN users u ON u.id = m.user_id
       LEFT JOIN student_progress p ON p.user_id = m.user_id AND p.lang = g.lang
       WHERE m.group_id = ?1
       ORDER BY COALESCE(p.xp, 0) DESC, m.joined_at ASC`
    ).bind(id)
  ]);
  const group = g?.results[0];
  if (!group) throw new HttpError(404, MSG.groupNotFound);
  assertOrgAccess(admin, group.org_id);
  const today = periodStarts().day;
  const students = (s?.results ?? []).map((r) => {
    const quizCorrect = Number(r.quiz_correct ?? 0);
    const quizTotal = Number(r.quiz_total ?? 0);
    const lastActive = r.updated_at === null ? null : Number(r.updated_at);
    return {
      userId: r.user_id,
      name: displayName(r.name),
      phone: maskPhoneForTeacher(r.phone),
      joinedAt: Number(r.joined_at),
      lang: group.lang,
      learned: Number(r.learned ?? 0),
      xp: Number(r.xp ?? 0),
      quizCorrect,
      quizTotal,
      accuracy: quizTotal > 0 ? Math.round(quizCorrect / quizTotal * 100) : 0,
      streak: Number(r.streak ?? 0),
      // "today" from a report sent on an earlier day is 0
      todayCount: lastActive !== null && lastActive >= today ? Number(r.today_count ?? 0) : 0,
      lastActive,
      stages: parseJson(r.stages) ?? {}
    };
  });
  return json({ students });
}
__name(listStudents, "listStudents");
async function removeStudent({ req, env, params }) {
  const admin = await requireAdmin(req, env);
  const g = await loadGroup(env, admin, params.id ?? "");
  await env.DB.prepare("DELETE FROM memberships WHERE group_id = ?1 AND user_id = ?2").bind(g.id, params.userId ?? "").run();
  return json({ ok: true });
}
__name(removeStudent, "removeStudent");

// src/admin-orgs.ts
var LOGO_MAX_BYTES = 2 * MB;
var COLOR_RE = /^#[0-9A-Fa-f]{6}$/;
function toAdminOrg(r, origin) {
  return {
    id: r.id,
    name: r.name,
    color: r.color,
    logo: mediaUrl(origin, r.logo_key) ?? null,
    unlockAll: !!r.unlock_all,
    langs: parseJson(r.langs) ?? [],
    seats: r.seats ?? null,
    expiresAt: r.expires_at ?? null,
    active: !!r.active,
    contactName: r.contact_name ?? null,
    contactPhone: r.contact_phone ?? null,
    note: r.note ?? null,
    students: Number(r.students ?? 0),
    groups: Number(r.groups_count ?? 0),
    createdAt: Number(r.created_at)
  };
}
__name(toAdminOrg, "toAdminOrg");
var ORG_WITH_COUNTS = `SELECT o.*,
    (SELECT COUNT(DISTINCT m.user_id) FROM memberships m WHERE m.org_id = o.id) AS students,
    (SELECT COUNT(*) FROM groups g WHERE g.org_id = o.id) AS groups_count
  FROM orgs o`;
async function orgWithCounts(env, id) {
  const r = await env.DB.prepare(`${ORG_WITH_COUNTS} WHERE o.id = ?1`).bind(id).first();
  if (!r) throw new HttpError(404, MSG.orgNotFound);
  return r;
}
__name(orgWithCounts, "orgWithCounts");
function orgFields(body) {
  const color = optText(body, "color", { max: 7, msg: MSG.badColor });
  if (color !== void 0 && !COLOR_RE.test(color)) throw new HttpError(400, MSG.badColor);
  let langs;
  if (body.langs !== void 0) {
    const v = body.langs;
    if (!Array.isArray(v) || !v.every(isLang) || new Set(v).size !== v.length) throw new HttpError(400, MSG.badLangs);
    langs = JSON.stringify(v);
  }
  const nullIfEmpty = /* @__PURE__ */ __name((s) => s === void 0 ? void 0 : s || null, "nullIfEmpty");
  return {
    name: optText(body, "name", { min: 2, max: 80, msg: MSG.badOrgName }),
    color: color?.toUpperCase(),
    unlockAll: optBool(body, "unlockAll"),
    langs,
    seats: optInt(body, "seats", { min: 1, max: 1e6, nullable: true, msg: MSG.badSeats }),
    expiresAt: optInt(body, "expiresAt", { min: 0, max: 864e13, nullable: true, msg: MSG.badExpires }),
    active: optBool(body, "active"),
    contactName: nullIfEmpty(optText(body, "contactName", { max: 80, nullable: true })),
    contactPhone: nullIfEmpty(optText(body, "contactPhone", { max: 32, nullable: true })),
    note: nullIfEmpty(optText(body, "note", { max: 1e3, nullable: true }))
  };
}
__name(orgFields, "orgFields");
async function listOrgs({ req, env, url }) {
  requireSuper(await requireAdmin(req, env));
  const { results } = await env.DB.prepare(`${ORG_WITH_COUNTS} ORDER BY o.created_at DESC, o.id`).all();
  return json({ orgs: results.map((r) => toAdminOrg(r, url.origin)) });
}
__name(listOrgs, "listOrgs");
async function createOrg({ req, env, url }) {
  requireSuper(await requireAdmin(req, env));
  const body = await readJson(req);
  const name = reqText(body, "name", { min: 2, max: 80, msg: MSG.badOrgName });
  const f = orgFields(body);
  const id = `o${randomId(9)}`;
  const now = Date.now();
  await env.DB.prepare(
    `INSERT INTO orgs (id, name, color, logo_key, unlock_all, langs, seats, expires_at, active, contact_name, contact_phone, note, created_at, updated_at)
     VALUES (?1, ?2, ?3, NULL, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?12)`
  ).bind(
    id,
    name,
    f.color ?? "#1F4E9C",
    f.unlockAll === false ? 0 : 1,
    f.langs ?? '["en","ru"]',
    f.seats ?? null,
    f.expiresAt ?? null,
    f.active === false ? 0 : 1,
    f.contactName ?? null,
    f.contactPhone ?? null,
    f.note ?? null,
    now
  ).run();
  return json({ org: toAdminOrg(await orgWithCounts(env, id), url.origin) });
}
__name(createOrg, "createOrg");
async function updateOrg({ req, env, url, params }) {
  requireSuper(await requireAdmin(req, env));
  const id = params.id ?? "";
  const body = await readJson(req);
  const f = orgFields(body);
  requireSome(Object.values(f));
  const cols = [
    ["name", f.name],
    ["color", f.color],
    ["unlock_all", f.unlockAll === void 0 ? void 0 : f.unlockAll ? 1 : 0],
    ["langs", f.langs],
    ["seats", f.seats],
    ["expires_at", f.expiresAt],
    ["active", f.active === void 0 ? void 0 : f.active ? 1 : 0],
    ["contact_name", f.contactName],
    ["contact_phone", f.contactPhone],
    ["note", f.note]
  ];
  const sets = [];
  const binds = [id];
  for (const [col, v] of cols) {
    if (v === void 0) continue;
    binds.push(v);
    sets.push(`${col} = ?${binds.length}`);
  }
  binds.push(Date.now());
  sets.push(`updated_at = ?${binds.length}`);
  const r = await env.DB.prepare(`UPDATE orgs SET ${sets.join(", ")} WHERE id = ?1`).bind(...binds).run();
  if (!r.meta.changes) throw new HttpError(404, MSG.orgNotFound);
  return json({ org: toAdminOrg(await orgWithCounts(env, id), url.origin) });
}
__name(updateOrg, "updateOrg");
async function deleteOrg({ req, env, ctx, params }) {
  requireSuper(await requireAdmin(req, env));
  const id = params.id ?? "";
  const [o, m] = await env.DB.batch([
    env.DB.prepare("SELECT logo_key FROM orgs WHERE id = ?1").bind(id),
    env.DB.prepare(
      `SELECT w.image_key, w.audio_key FROM content_words w JOIN content_stages s ON s.id = w.stage_id
       WHERE s.org_id = ?1 AND (w.image_key IS NOT NULL OR w.audio_key IS NOT NULL)`
    ).bind(id)
  ]);
  const org = o?.results[0];
  if (!org) throw new HttpError(404, MSG.orgNotFound);
  await commitContent(env, [
    env.DB.prepare("DELETE FROM memberships WHERE org_id = ?1").bind(id),
    env.DB.prepare("DELETE FROM groups WHERE org_id = ?1").bind(id),
    env.DB.prepare("DELETE FROM admins WHERE org_id = ?1").bind(id),
    env.DB.prepare("DELETE FROM content_words WHERE stage_id IN (SELECT id FROM content_stages WHERE org_id = ?1)").bind(id),
    env.DB.prepare("DELETE FROM content_stages WHERE org_id = ?1").bind(id),
    env.DB.prepare("DELETE FROM orgs WHERE id = ?1").bind(id)
  ]);
  const media = m?.results ?? [];
  deleteMediaLater(ctx, env, [org.logo_key, ...media.flatMap((r) => [r.image_key, r.audio_key])]);
  return json({ ok: true });
}
__name(deleteOrg, "deleteOrg");
async function putOrgLogo({ req, env, ctx, url, params }) {
  requireSuper(await requireAdmin(req, env));
  const id = params.id ?? "";
  const org = await env.DB.prepare("SELECT id, logo_key FROM orgs WHERE id = ?1").bind(id).first();
  if (!org) throw new HttpError(404, MSG.orgNotFound);
  const key = await storeUpload(req, env, { prefix: `logo-${org.id}`, types: IMAGE_TYPES, maxBytes: LOGO_MAX_BYTES });
  const r = await env.DB.prepare("UPDATE orgs SET logo_key = ?1, updated_at = ?2 WHERE id = ?3 AND logo_key IS ?4").bind(key, Date.now(), org.id, org.logo_key).run();
  if (!r.meta.changes) {
    deleteMediaLater(ctx, env, [key]);
    throw new HttpError(409, MSG.conflict);
  }
  deleteMediaLater(ctx, env, [org.logo_key]);
  return json({ logo: mediaUrl(url.origin, key) });
}
__name(putOrgLogo, "putOrgLogo");
async function stats({ req, env, url }) {
  const admin = await requireAdmin(req, env);
  const orgId = admin.role === "center" ? admin.orgId : url.searchParams.get("org") || null;
  const { day, week } = periodStarts();
  let row;
  if (orgId) {
    if (admin.role === "super") {
      const exists = await env.DB.prepare("SELECT 1 AS x FROM orgs WHERE id = ?1").bind(orgId).first();
      if (!exists) throw new HttpError(404, MSG.orgNotFound);
    }
    const members = "SELECT user_id FROM memberships WHERE org_id = ?1";
    const words = `FROM content_words w JOIN content_stages s ON s.id = w.stage_id WHERE s.org_id = ?1`;
    row = await env.DB.prepare(
      `SELECT
         (SELECT COUNT(DISTINCT user_id) FROM memberships WHERE org_id = ?1) AS students,
         (SELECT COUNT(*) FROM groups WHERE org_id = ?1) AS groups_count,
         (SELECT COUNT(DISTINCT user_id) FROM student_progress WHERE updated_at >= ?2 AND user_id IN (${members})) AS active_today,
         (SELECT COUNT(DISTINCT user_id) FROM student_progress WHERE updated_at >= ?3 AND user_id IN (${members})) AS active_week,
         (SELECT COUNT(*) ${words}) AS words,
         (SELECT COUNT(w.image_key) ${words}) AS with_image,
         (SELECT COUNT(w.audio_key) ${words}) AS with_audio,
         1 AS orgs`
    ).bind(orgId, day, week).first();
  } else {
    const words = `FROM content_words w JOIN content_stages s ON s.id = w.stage_id WHERE s.org_id IS NULL`;
    row = await env.DB.prepare(
      `SELECT
         (SELECT COUNT(*) FROM users) AS students,
         (SELECT COUNT(*) FROM groups) AS groups_count,
         (SELECT COUNT(DISTINCT user_id) FROM student_progress WHERE updated_at >= ?1) AS active_today,
         (SELECT COUNT(DISTINCT user_id) FROM student_progress WHERE updated_at >= ?2) AS active_week,
         (SELECT COUNT(*) ${words}) AS words,
         (SELECT COUNT(w.image_key) ${words}) AS with_image,
         (SELECT COUNT(w.audio_key) ${words}) AS with_audio,
         (SELECT COUNT(*) FROM orgs) AS orgs`
    ).bind(day, week).first();
  }
  const n = /* @__PURE__ */ __name((k) => Number(row?.[k] ?? 0), "n");
  return json({
    students: n("students"),
    groups: n("groups_count"),
    activeToday: n("active_today"),
    activeWeek: n("active_week"),
    words: n("words"),
    wordsWithImage: n("with_image"),
    wordsWithAudio: n("with_audio"),
    orgs: n("orgs")
  });
}
__name(stats, "stats");

// src/eskiz.ts
var BASE = "https://notify.eskiz.uz/api";
var KV_KEY = "eskiz_token";
var TOKEN_TTL_MS = 29 * 24 * 60 * 60 * 1e3;
var memToken = null;
async function login(env) {
  const form = new FormData();
  form.append("email", env.ESKIZ_EMAIL ?? "");
  form.append("password", env.ESKIZ_PASSWORD ?? "");
  const res = await fetch(`${BASE}/auth/login`, { method: "POST", body: form });
  const text = await res.text();
  let token;
  try {
    token = JSON.parse(text).data?.token;
  } catch {
    token = void 0;
  }
  if (!res.ok || !token) throw new Error(`Eskiz login failed: HTTP ${res.status} ${scrubPhones(text.slice(0, 300))}`);
  const expiresAt = Date.now() + TOKEN_TTL_MS;
  memToken = { token, expiresAt };
  await env.DB.prepare(
    "INSERT INTO kv (key, value, expires_at) VALUES (?1, ?2, ?3) ON CONFLICT(key) DO UPDATE SET value = excluded.value, expires_at = excluded.expires_at"
  ).bind(KV_KEY, token, expiresAt).run();
  return token;
}
__name(login, "login");
async function getToken(env, fresh) {
  const now = Date.now();
  if (!fresh) {
    if (memToken && memToken.expiresAt > now) return memToken.token;
    const row = await env.DB.prepare("SELECT value, expires_at FROM kv WHERE key = ?1").bind(KV_KEY).first();
    if (row && row.expires_at > now) {
      memToken = { token: row.value, expiresAt: row.expires_at };
      return row.value;
    }
  }
  return login(env);
}
__name(getToken, "getToken");
async function sendSms(env, phoneE164, message) {
  const mobile = phoneE164.replace(/\D/g, "");
  const send = /* @__PURE__ */ __name((token) => {
    const form = new FormData();
    form.append("mobile_phone", mobile);
    form.append("message", message);
    form.append("from", env.SMS_SENDER || "4546");
    return fetch(`${BASE}/message/sms/send`, { method: "POST", headers: { Authorization: `Bearer ${token}` }, body: form });
  }, "send");
  let res = await send(await getToken(env, false));
  if (res.status === 401) {
    memToken = null;
    res = await send(await getToken(env, true));
  }
  const text = await res.text();
  let status;
  try {
    status = JSON.parse(text).status;
  } catch {
    status = void 0;
  }
  if (!res.ok || status === "error") {
    throw new Error(`Eskiz send failed: HTTP ${res.status} ${scrubPhones(text.slice(0, 300))}`);
  }
}
__name(sendSms, "sendSms");

// src/firebase.ts
var FIREBASE_JWKS_URL = "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com";
var ISSUER_PREFIX = "https://securetoken.google.com/";
var CLOCK_SKEW_S = 5 * 60;
var DEFAULT_MAX_AGE_S = 60 * 60;
var MIN_MAX_AGE_S = 60;
var MAX_MAX_AGE_S = 24 * 60 * 60;
var MIN_REFETCH_MS = 60 * 1e3;
var RSA = { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" };
var keySet = null;
function maxAgeSeconds(cacheControl) {
  const m = /(?:^|[\s,])max-age\s*=\s*"?(\d+)/i.exec(cacheControl ?? "");
  const s = m && m[1] ? Number(m[1]) : DEFAULT_MAX_AGE_S;
  return Math.min(Math.max(s, MIN_MAX_AGE_S), MAX_MAX_AGE_S);
}
__name(maxAgeSeconds, "maxAgeSeconds");
async function fetchKeySet(nowMs) {
  const res = await fetch(FIREBASE_JWKS_URL, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`Firebase public keys: HTTP ${res.status}`);
  const data = await res.json();
  const jwks = /* @__PURE__ */ new Map();
  for (const k of Array.isArray(data?.keys) ? data.keys : []) {
    if (!k || typeof k !== "object") continue;
    const { kty, kid, n, e, alg, use } = k;
    if (kty !== "RSA" || typeof kid !== "string" || !kid || typeof n !== "string" || typeof e !== "string") continue;
    if (alg !== void 0 && alg !== "RS256" || use !== void 0 && use !== "sig") continue;
    jwks.set(kid, { kty: "RSA", n, e });
  }
  if (!jwks.size) throw new Error("Firebase public keys: no RS256 keys in the response");
  return { jwks, imported: /* @__PURE__ */ new Map(), fetchedAt: nowMs, expiresAt: nowMs + maxAgeSeconds(res.headers.get("Cache-Control")) * 1e3 };
}
__name(fetchKeySet, "fetchKeySet");
async function refreshKeys(nowMs) {
  try {
    keySet = await fetchKeySet(nowMs);
  } catch (e) {
    if (!keySet) throw e;
    console.error("firebase: could not refresh the public keys, using the cached ones:", e instanceof Error ? e.message : String(e));
    keySet = { ...keySet, fetchedAt: nowMs, expiresAt: nowMs + MIN_REFETCH_MS };
  }
  return keySet;
}
__name(refreshKeys, "refreshKeys");
async function publicKey(kid, nowMs) {
  let set = keySet && nowMs < keySet.expiresAt ? keySet : await refreshKeys(nowMs);
  if (!set.jwks.has(kid) && nowMs - set.fetchedAt >= MIN_REFETCH_MS) set = await refreshKeys(nowMs);
  const jwk = set.jwks.get(kid);
  if (!jwk) return null;
  let key = set.imported.get(kid);
  if (!key) {
    key = await crypto.subtle.importKey("jwk", jwk, RSA, false, ["verify"]);
    set.imported.set(kid, key);
  }
  return key;
}
__name(publicKey, "publicKey");
function parseObject(bytes) {
  try {
    const v = JSON.parse(new TextDecoder().decode(bytes));
    return v && typeof v === "object" && !Array.isArray(v) ? v : null;
  } catch {
    return null;
  }
}
__name(parseObject, "parseObject");
function reject(reason) {
  console.log(`firebase: ID token rejected (${reason})`);
  return null;
}
__name(reject, "reject");
async function verifyFirebaseIdToken(idToken, projectId, nowMs) {
  if (!projectId) return null;
  const parts = idToken.split(".");
  if (parts.length !== 3) return reject("format");
  const [h, p, s] = parts;
  const headerBytes = b64urlDecode(h);
  const payloadBytes = b64urlDecode(p);
  const sig = b64urlDecode(s);
  if (!headerBytes || !payloadBytes || !sig || !sig.length) return reject("format");
  const header = parseObject(headerBytes);
  const c = parseObject(payloadBytes);
  if (!header || !c) return reject("format");
  if (header.alg !== "RS256") return reject("alg");
  if (typeof header.kid !== "string" || !header.kid || header.kid.length > 128) return reject("kid");
  const now = nowMs / 1e3;
  if (typeof c.exp !== "number" || c.exp <= now) return reject("expired");
  if (typeof c.iat !== "number" || c.iat > now + CLOCK_SKEW_S) return reject("iat in the future");
  if (typeof c.auth_time !== "number" || c.auth_time > now + CLOCK_SKEW_S) return reject("auth_time in the future");
  if (c.aud !== projectId) return reject(`aud ${JSON.stringify(String(c.aud).slice(0, 64))}, expected FIREBASE_PROJECT_ID`);
  if (c.iss !== ISSUER_PREFIX + projectId) return reject("iss");
  if (typeof c.sub !== "string" || !c.sub || c.sub.length > 128) return reject("sub");
  const key = await publicKey(header.kid, nowMs);
  if (!key) return reject("unknown kid");
  if (!await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, sig, utf8(`${h}.${p}`))) return reject("signature");
  const email = typeof c.email === "string" && c.email.trim() && c.email.length <= 320 ? c.email.trim() : null;
  return { uid: c.sub, email, emailVerified: c.email_verified === true };
}
__name(verifyFirebaseIdToken, "verifyFirebaseIdToken");
function maskEmail(email) {
  if (!email) return "(no email)";
  const at = email.lastIndexOf("@");
  return at < 1 ? "***" : `${email.slice(0, 1)}***${email.slice(at)}`;
}
__name(maskEmail, "maskEmail");

// src/auth.ts
var HOUR_MS = 60 * 60 * 1e3;
var DEMO_PHONE = "+998000000000";
function hashOtp(env, requestId, phone, code) {
  return sha256Hex(`zehnup-otp|${requestId}|${phone}|${code}|${env.JWT_SECRET ?? ""}`);
}
__name(hashOtp, "hashOtp");
function smsText(env, code) {
  const tpl = env.SMS_TEMPLATE || "ZehnUp ilovasiga kirish kodi: {code}";
  return tpl.includes("{code}") ? tpl.split("{code}").join(code) : `${tpl} ${code}`;
}
__name(smsText, "smsText");
async function publicSmsStatus({ env }) {
  return json({ available: eskizConfigured(env) });
}
__name(publicSmsStatus, "publicSmsStatus");
async function otpSend({ req, env, ctx }) {
  const body = await readJson(req);
  const phone = normalizePhone(body.phone);
  if (!phone) throw new HttpError(400, MSG.badPhone);
  const demo = phone === DEMO_PHONE && env.DEMO_LOGIN_ENABLED === "1";
  if (!smsTestMode(env) && !demo && (phone === DEMO_PHONE || !eskizConfigured(env))) {
    throw new HttpError(503, MSG.smsFailed);
  }
  const ip = req.headers.get("CF-Connecting-IP") ?? "unknown";
  const now = Date.now();
  const requestId = crypto.randomUUID();
  const code = demo ? TEST_CODE : randomDigits6();
  const codeHash = await hashOtp(env, requestId, phone, code);
  const ins = await env.DB.prepare(
    `INSERT INTO otp_requests (id, phone, code_hash, expires_at, attempts, created_at, ip)
     SELECT ?1, ?2, ?3, ?4, 0, ?5, ?6
     WHERE NOT EXISTS (SELECT 1 FROM otp_requests WHERE phone = ?2 AND created_at > ?7 AND (?11 = 0 OR ip = ?6))
       AND (SELECT COUNT(*) FROM otp_requests WHERE phone = ?2 AND created_at > ?8 AND (?11 = 0 OR ip = ?6)) < ?9
       AND (SELECT COUNT(*) FROM otp_requests WHERE ip = ?6 AND created_at > ?8) < ?10`
  ).bind(requestId, phone, codeHash, now + OTP_TTL_MS, now, ip, now - OTP_RESEND_MS, now - HOUR_MS, OTP_PER_PHONE_PER_HOUR, OTP_PER_IP_PER_HOUR, demo ? 1 : 0).run();
  if (!ins.meta.changes) {
    console.log(`otp: rate limited ${maskPhone(phone)}`);
    throw new HttpError(429, MSG.tooMany);
  }
  ctx.waitUntil(
    env.DB.prepare("DELETE FROM otp_requests WHERE created_at < ?1").bind(now - OTP_KEEP_MS).run().catch(() => void 0)
  );
  if (demo) return json({ requestId, retryAfter: OTP_RETRY_AFTER_S });
  if (smsTestMode(env)) {
    console.log(`otp TEST MODE (ENVIRONMENT=${env.ENVIRONMENT ?? "(unset)"}): SMS not sent. ${maskPhone(phone)} code=${code} (also accepted: ${TEST_CODE})`);
  } else {
    try {
      await sendSms(env, phone, smsText(env, code));
      console.log(`otp: SMS sent to ${maskPhone(phone)}`);
    } catch (e) {
      console.error(`otp: SMS to ${maskPhone(phone)} failed:`, e instanceof Error ? e.message : String(e));
      await env.DB.prepare("DELETE FROM otp_requests WHERE id = ?1").bind(requestId).run();
      throw new HttpError(502, MSG.smsFailed);
    }
  }
  return json({ requestId, retryAfter: OTP_RETRY_AFTER_S });
}
__name(otpSend, "otpSend");
async function findOrCreateUser(env, phone) {
  const existing = await env.DB.prepare("SELECT * FROM users WHERE phone = ?1").bind(phone).first();
  if (existing) return { user: existing, created: false };
  let created = false;
  for (let i = 0; i < 10; i++) {
    try {
      const r = await env.DB.prepare(
        `INSERT INTO users (id, phone, name, avatar, code, push_token, created_at)
         VALUES (?1, ?2, NULL, ?3, ?4, NULL, ?5)
         ON CONFLICT(phone) DO NOTHING`
      ).bind(crypto.randomUUID(), phone, randomAvatar(), randomFriendCode(), Date.now()).run();
      created = r.meta.changes > 0;
      break;
    } catch (e) {
      if (!/UNIQUE/i.test(e instanceof Error ? e.message : String(e))) throw e;
    }
  }
  const user = await env.DB.prepare("SELECT * FROM users WHERE phone = ?1").bind(phone).first();
  if (!user) throw new Error("could not create user");
  return { user, created };
}
__name(findOrCreateUser, "findOrCreateUser");
async function otpVerify({ req, env }) {
  const body = await readJson(req);
  const phone = normalizePhone(body.phone);
  if (!phone) throw new HttpError(400, MSG.badPhone);
  if (phone === DEMO_PHONE && !smsTestMode(env) && env.DEMO_LOGIN_ENABLED !== "1") {
    throw new HttpError(503, MSG.smsFailed);
  }
  const requestId = typeof body.requestId === "string" ? body.requestId.trim() : "";
  const code = typeof body.code === "string" ? body.code.replace(/\s/g, "") : typeof body.code === "number" ? String(body.code).padStart(6, "0") : "";
  if (!requestId || requestId.length > 64) throw new HttpError(400, MSG.expired);
  if (!/^\d{6}$/.test(code)) throw new HttpError(400, MSG.wrongCode);
  const secret = jwtSecret(env);
  const now = Date.now();
  const row = await env.DB.prepare(
    `UPDATE otp_requests SET attempts = attempts + 1
     WHERE id = ?1 AND phone = ?2 AND expires_at > ?3 AND attempts < ?4
     RETURNING code_hash`
  ).bind(requestId, phone, now, OTP_MAX_ATTEMPTS).first();
  if (!row) throw new HttpError(400, MSG.expired);
  const ok = timingSafeEqual(row.code_hash, await hashOtp(env, requestId, phone, code)) || smsTestMode(env) && code === TEST_CODE;
  if (!ok) throw new HttpError(400, MSG.wrongCode);
  const used = await env.DB.prepare("UPDATE otp_requests SET expires_at = 0 WHERE id = ?1 AND expires_at > 0").bind(requestId).run();
  if (!used.meta.changes) throw new HttpError(400, MSG.expired);
  const { user, created } = await findOrCreateUser(env, phone);
  const token = await signJwt({ sub: user.id, phone: user.phone }, secret, now);
  console.log(`auth: ${created ? "new user" : "sign-in"} ${maskPhone(phone)}`);
  return json({ token, user: toUser(user) });
}
__name(otpVerify, "otpVerify");
var MAX_ID_TOKEN_LENGTH = 8192;
async function findOrCreateFirebaseUser(env, uid, email) {
  const byUid = /* @__PURE__ */ __name(() => env.DB.prepare("SELECT * FROM users WHERE firebase_uid = ?1").bind(uid).first(), "byUid");
  let user = await byUid();
  let created = false;
  for (let i = 0; !user && i < 10; i++) {
    const r = await env.DB.prepare(
      `INSERT INTO users (id, phone, email, firebase_uid, name, avatar, code, push_token, created_at)
       VALUES (?1, ?2, ?3, ?4, NULL, ?5, ?6, NULL, ?7)
       ON CONFLICT DO NOTHING`
    ).bind(crypto.randomUUID(), FIREBASE_PHONE_PREFIX + uid, email, uid, randomAvatar(), randomFriendCode(), Date.now()).run();
    created = r.meta.changes > 0;
    user = await byUid();
  }
  if (!user) throw new Error("could not create user");
  if (!created && user.email !== email) {
    user = await env.DB.prepare("UPDATE users SET email = ?2 WHERE id = ?1 RETURNING *").bind(user.id, email).first() ?? user;
  }
  return { user, created };
}
__name(findOrCreateFirebaseUser, "findOrCreateFirebaseUser");
async function firebaseSignIn({ req, env }) {
  const projectId = (env.FIREBASE_PROJECT_ID ?? "").trim();
  if (!projectId) {
    console.error("FIREBASE_PROJECT_ID is not set: email sign-in is off. Set it in wrangler.toml [vars] (or .dev.vars locally).");
    throw new HttpError(503, MSG.notConfigured);
  }
  const body = await readJson(req);
  const idToken = typeof body.idToken === "string" ? body.idToken.trim() : "";
  if (!idToken || idToken.length > MAX_ID_TOKEN_LENGTH) throw new HttpError(400, MSG.badIdToken);
  const secret = jwtSecret(env);
  const now = Date.now();
  const fb = await verifyFirebaseIdToken(idToken, projectId, now);
  if (!fb) throw new HttpError(400, MSG.badIdToken);
  const { user, created } = await findOrCreateFirebaseUser(env, fb.uid, fb.email);
  const token = await signJwt({ sub: user.id, phone: "" }, secret, now);
  console.log(`auth: ${created ? "new user" : "sign-in"} email ${maskEmail(fb.email)}${fb.emailVerified ? "" : " (not verified)"}`);
  return json({ token, user: toUser(user) });
}
__name(firebaseSignIn, "firebaseSignIn");

// src/push.ts
var EXPO_PUSH_URL = "https://exp.host/--/api/v2/push/send";
async function sendPush(env, userId, msg) {
  try {
    const row = await env.DB.prepare("SELECT push_token FROM users WHERE id = ?1").bind(userId).first();
    const to = row?.push_token;
    if (!to) return;
    const headers = { Accept: "application/json", "Content-Type": "application/json" };
    if (env.EXPO_ACCESS_TOKEN) headers.Authorization = `Bearer ${env.EXPO_ACCESS_TOKEN}`;
    const res = await fetch(EXPO_PUSH_URL, {
      method: "POST",
      headers,
      body: JSON.stringify([
        { to, title: msg.title, body: msg.body, data: msg.data, sound: "default", priority: "high", channelId: "default" }
      ])
    });
    const out = await res.json().catch(() => null);
    if (!res.ok) {
      console.warn(`push: Expo HTTP ${res.status}`, JSON.stringify(out?.errors ?? null).slice(0, 300));
      return;
    }
    const ticket = Array.isArray(out?.data) ? out?.data[0] : out?.data;
    if (ticket?.status === "error") {
      const code = ticket.details?.error ?? "unknown";
      if (code === "DeviceNotRegistered") {
        await env.DB.prepare("UPDATE users SET push_token = NULL WHERE id = ?1 AND push_token = ?2").bind(userId, to).run();
      }
      console.warn(`push: Expo ticket error ${code}`);
    }
  } catch (e) {
    console.warn("push: failed", e instanceof Error ? e.message : String(e));
  }
}
__name(sendPush, "sendPush");
function pushLater(ctx, env, userId, msg) {
  ctx.waitUntil(sendPush(env, userId, msg));
}
__name(pushLater, "pushLater");

// src/battles.ts
var MAX_WORDS = 20;
var MIN_MS_PER_WORD = 700;
var LIST_LIMIT = 30;
var MAX_RETRIES = 3;
function parseScores(text) {
  try {
    const v = JSON.parse(text);
    return v && typeof v === "object" && !Array.isArray(v) ? v : {};
  } catch {
    return {};
  }
}
__name(parseScores, "parseScores");
function parseWordIds(text) {
  try {
    const v = JSON.parse(text);
    return Array.isArray(v) ? v.map(String) : [];
  } catch {
    return [];
  }
}
__name(parseWordIds, "parseWordIds");
async function loadPeople(env, ids) {
  const unique = [...new Set(ids)];
  const people = /* @__PURE__ */ new Map();
  if (!unique.length) return people;
  const { results } = await env.DB.prepare("SELECT id, name, avatar FROM users WHERE id IN (SELECT value FROM json_each(?1))").bind(JSON.stringify(unique)).all();
  for (const u of results) people.set(u.id, { name: displayName(u.name), avatar: asAvatar(u.avatar) });
  return people;
}
__name(loadPeople, "loadPeople");
function toBattle(row, people) {
  const players = [row.challenger, row.opponent];
  const names = {};
  const avatars = {};
  for (const id of players) {
    const p = people.get(id);
    names[id] = p?.name ?? MSG.defaultName;
    avatars[id] = p?.avatar ?? "blue";
  }
  return {
    id: row.id,
    lang: row.lang === "ru" ? "ru" : "en",
    seed: Number(row.seed),
    wordIds: parseWordIds(row.word_ids),
    challenger: row.challenger,
    opponent: row.opponent,
    players,
    names,
    avatars,
    status: row.status,
    scores: parseScores(row.scores),
    winner: row.winner ?? null,
    createdAt: Number(row.created_at)
  };
}
__name(toBattle, "toBattle");
async function battleJson(env, row) {
  return toBattle(row, await loadPeople(env, [row.challenger, row.opponent]));
}
__name(battleJson, "battleJson");
var getRow = /* @__PURE__ */ __name((env, id) => env.DB.prepare("SELECT * FROM battles WHERE id = ?1").bind(id).first(), "getRow");
function decideWinner(a, b) {
  if (a.s.correct !== b.s.correct) return a.s.correct > b.s.correct ? a.id : b.id;
  if (a.s.ms !== b.s.ms) return a.s.ms < b.s.ms ? a.id : b.id;
  return null;
}
__name(decideWinner, "decideWinner");
async function listBattles({ req, env }) {
  const me = await requireUser(req, env);
  const { results } = await env.DB.prepare(
    "SELECT * FROM battles WHERE challenger = ?1 OR opponent = ?1 ORDER BY created_at DESC, id DESC LIMIT ?2"
  ).bind(me.id, LIST_LIMIT).all();
  const people = await loadPeople(env, results.flatMap((b) => [b.challenger, b.opponent]));
  return json({ battles: results.map((b) => toBattle(b, people)) });
}
__name(listBattles, "listBattles");
async function createBattle({ req, env, ctx }) {
  const me = await requireUser(req, env);
  const body = await readJson(req);
  const opponentId = typeof body.opponentId === "string" ? body.opponentId : "";
  const lang = body.lang;
  const seed = body.seed;
  const wordIds = body.wordIds;
  if (lang !== "en" && lang !== "ru") throw new HttpError(400, MSG.badLang);
  if (typeof seed !== "number" || !Number.isFinite(seed)) throw new HttpError(400, MSG.badSeed);
  if (!Array.isArray(wordIds) || wordIds.length < 1 || wordIds.length > MAX_WORDS || !wordIds.every((w) => typeof w === "string" && w.length > 0 && w.length <= 100)) {
    throw new HttpError(400, MSG.badWords);
  }
  if (!opponentId || opponentId === me.id) throw new HttpError(403, MSG.notFriend);
  const friend = await env.DB.prepare("SELECT 1 AS x FROM friendships WHERE user_id = ?1 AND friend_id = ?2").bind(me.id, opponentId).first();
  if (!friend) throw new HttpError(403, MSG.notFriend);
  const row = {
    id: crypto.randomUUID(),
    lang,
    seed,
    word_ids: JSON.stringify(wordIds),
    challenger: me.id,
    opponent: opponentId,
    status: "pending",
    scores: "{}",
    winner: null,
    created_at: Date.now()
  };
  await env.DB.prepare(
    `INSERT INTO battles (id, lang, seed, word_ids, challenger, opponent, status, scores, winner, created_at)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10)`
  ).bind(row.id, row.lang, row.seed, row.word_ids, row.challenger, row.opponent, row.status, row.scores, row.winner, row.created_at).run();
  pushLater(ctx, env, opponentId, PUSH.battleCreated(displayName(me.name), row.id));
  return json({ battle: await battleJson(env, row) });
}
__name(createBattle, "createBattle");
async function getBattle({ req, env, params }) {
  const me = await requireUser(req, env);
  const row = await getRow(env, params.id ?? "");
  if (!row) throw new HttpError(404, MSG.battleNotFound);
  if (row.challenger !== me.id && row.opponent !== me.id) throw new HttpError(403, MSG.notPlayer);
  return json({ battle: await battleJson(env, row) });
}
__name(getBattle, "getBattle");
function readScore(body, total) {
  const { correct, total: t, ms } = body;
  if (typeof correct !== "number" || typeof t !== "number" || typeof ms !== "number") throw new HttpError(400, MSG.badScore);
  if (!Number.isInteger(correct) || !Number.isInteger(t) || !Number.isFinite(ms)) throw new HttpError(400, MSG.badScore);
  const msInt = Math.round(ms);
  if (t !== total || correct < 0 || correct > t || msInt < t * MIN_MS_PER_WORD) throw new HttpError(400, MSG.badScore);
  return { correct, total: t, ms: msInt };
}
__name(readScore, "readScore");
async function scoreBattle({ req, env, ctx, params }) {
  const me = await requireUser(req, env);
  const body = await readJson(req);
  const id = params.id ?? "";
  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    const row = await getRow(env, id);
    if (!row) throw new HttpError(404, MSG.battleNotFound);
    if (row.challenger !== me.id && row.opponent !== me.id) throw new HttpError(403, MSG.notPlayer);
    if (row.status === "declined") throw new HttpError(409, MSG.battleDeclined);
    const scores = parseScores(row.scores);
    if (scores[me.id]) throw new HttpError(409, MSG.alreadyScored);
    if (row.status === "finished") throw new HttpError(409, MSG.battleFinished);
    const score = readScore(body, parseWordIds(row.word_ids).length);
    scores[me.id] = score;
    const otherId = row.challenger === me.id ? row.opponent : row.challenger;
    const other = scores[otherId];
    const status = other ? "finished" : "active";
    const winner = other ? decideWinner({ id: me.id, s: score }, { id: otherId, s: other }) : null;
    const nextScores = JSON.stringify(scores);
    const res = await env.DB.prepare("UPDATE battles SET scores = ?1, status = ?2, winner = ?3 WHERE id = ?4 AND scores = ?5 AND status = ?6").bind(nextScores, status, winner, id, row.scores, row.status).run();
    if (!res.meta.changes) continue;
    if (status === "finished") {
      pushLater(ctx, env, otherId, PUSH.battleFinished(displayName(me.name), id));
    }
    return json({ battle: await battleJson(env, { ...row, scores: nextScores, status, winner }) });
  }
  throw new HttpError(409, MSG.conflict);
}
__name(scoreBattle, "scoreBattle");
async function declineBattle({ req, env, params }) {
  const me = await requireUser(req, env);
  const id = params.id ?? "";
  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    const row = await getRow(env, id);
    if (!row) throw new HttpError(404, MSG.battleNotFound);
    if (row.challenger !== me.id && row.opponent !== me.id) throw new HttpError(403, MSG.notPlayer);
    if (row.opponent !== me.id) throw new HttpError(403, MSG.onlyOpponentDeclines);
    if (row.status === "declined") return json({ battle: await battleJson(env, row) });
    if (parseScores(row.scores)[me.id] || row.status === "finished") throw new HttpError(409, MSG.alreadyPlayed);
    const res = await env.DB.prepare("UPDATE battles SET status = 'declined', winner = NULL WHERE id = ?1 AND scores = ?2 AND status = ?3").bind(id, row.scores, row.status).run();
    if (!res.meta.changes) continue;
    return json({ battle: await battleJson(env, { ...row, status: "declined", winner: null }) });
  }
  throw new HttpError(409, MSG.conflict);
}
__name(declineBattle, "declineBattle");

// src/friends.ts
async function listFriends({ req, env }) {
  const me = await requireUser(req, env);
  const { results } = await env.DB.prepare(
    `SELECT u.id, u.name, u.avatar, u.code
     FROM friendships f JOIN users u ON u.id = f.friend_id
     WHERE f.user_id = ?1
     ORDER BY f.created_at ASC`
  ).bind(me.id).all();
  return json({ friends: results.map(toProfile) });
}
__name(listFriends, "listFriends");
async function addFriend({ req, env, ctx }) {
  const me = await requireUser(req, env);
  const body = await readJson(req);
  const code = (typeof body.code === "string" ? body.code : "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (code.length !== 6) throw new HttpError(400, MSG.badFriendCode);
  if (code === me.code) throw new HttpError(400, MSG.ownCode);
  if (!FRIEND_CODE_RE.test(code)) throw new HttpError(404, MSG.unknownCode);
  const other = await env.DB.prepare("SELECT id, name, avatar, code FROM users WHERE code = ?1").bind(code).first();
  if (!other) throw new HttpError(404, MSG.unknownCode);
  if (other.id === me.id) throw new HttpError(400, MSG.ownCode);
  const exists = await env.DB.prepare("SELECT 1 AS x FROM friendships WHERE user_id = ?1 AND friend_id = ?2").bind(me.id, other.id).first();
  if (exists) throw new HttpError(409, MSG.alreadyFriends);
  const now = Date.now();
  const ins = env.DB.prepare("INSERT OR IGNORE INTO friendships (user_id, friend_id, created_at) VALUES (?1, ?2, ?3)");
  const [a] = await env.DB.batch([ins.bind(me.id, other.id, now), ins.bind(other.id, me.id, now)]);
  if (!a?.meta.changes) throw new HttpError(409, MSG.alreadyFriends);
  pushLater(ctx, env, other.id, PUSH.friendAdded(displayName(me.name)));
  return json({ friend: toProfile(other) });
}
__name(addFriend, "addFriend");
async function removeFriend({ req, env, params }) {
  const me = await requireUser(req, env);
  const id = params.id ?? "";
  await env.DB.prepare("DELETE FROM friendships WHERE (user_id = ?1 AND friend_id = ?2) OR (user_id = ?2 AND friend_id = ?1)").bind(me.id, id).run();
  return json({ ok: true });
}
__name(removeFriend, "removeFriend");

// src/groups.ts
var toGroupBrief = /* @__PURE__ */ __name((r) => ({ id: r.id, name: r.name, lang: r.lang }), "toGroupBrief");
var orgOf = /* @__PURE__ */ __name((r, origin) => toOrgBrief({ id: r.org_id, name: r.org_name, color: r.color, logo_key: r.logo_key }, origin), "orgOf");
async function joinGroup({ req, env, url }) {
  const me = await requireUser(req, env);
  const body = await readJson(req);
  const code = (typeof body.code === "string" ? body.code : "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (code.length !== 6) throw new HttpError(400, MSG.badGroupCode);
  if (!FRIEND_CODE_RE.test(code)) throw new HttpError(404, MSG.unknownGroupCode);
  const now = Date.now();
  const [g, m] = await env.DB.batch([
    env.DB.prepare(
      `SELECT g.id, g.name, g.lang, g.org_id, o.name AS org_name, o.color, o.logo_key, o.seats, o.expires_at, o.active
       FROM groups g JOIN orgs o ON o.id = g.org_id WHERE g.code = ?1`
    ).bind(code),
    env.DB.prepare("SELECT 1 AS x FROM memberships m JOIN groups g ON g.id = m.group_id WHERE g.code = ?1 AND m.user_id = ?2").bind(code, me.id)
  ]);
  const row = g?.results[0];
  if (!row) throw new HttpError(404, MSG.unknownGroupCode);
  const result = /* @__PURE__ */ __name(() => json({ org: orgOf(row, url.origin), group: toGroupBrief(row) }), "result");
  if (m?.results.length) return result();
  if (!row.active || row.expires_at !== null && row.expires_at <= now) throw new HttpError(403, MSG.orgInactive);
  const ins = await env.DB.prepare(
    `INSERT INTO memberships (group_id, user_id, org_id, joined_at)
     SELECT ?1, ?2, ?3, ?4
     WHERE ?5 IS NULL
        OR EXISTS (SELECT 1 FROM memberships WHERE org_id = ?3 AND user_id = ?2)
        OR (SELECT COUNT(DISTINCT user_id) FROM memberships WHERE org_id = ?3) < ?5
     ON CONFLICT (group_id, user_id) DO NOTHING`
  ).bind(row.id, me.id, row.org_id, now, row.seats).run();
  if (!ins.meta.changes) {
    const again = await env.DB.prepare("SELECT 1 AS x FROM memberships WHERE group_id = ?1 AND user_id = ?2").bind(row.id, me.id).first();
    if (!again) throw new HttpError(403, MSG.noSeats);
  }
  return result();
}
__name(joinGroup, "joinGroup");
async function myGroups({ req, env, url }) {
  const me = await requireUser(req, env);
  const { results } = await env.DB.prepare(
    `SELECT g.id, g.name, g.lang, g.org_id, o.name AS org_name, o.color, o.logo_key, o.seats, o.expires_at, o.active, m.joined_at
     FROM memberships m JOIN groups g ON g.id = m.group_id JOIN orgs o ON o.id = g.org_id
     WHERE m.user_id = ?1 ORDER BY m.joined_at ASC`
  ).bind(me.id).all();
  return json({ groups: results.map((r) => ({ group: toGroupBrief(r), org: orgOf(r, url.origin), joinedAt: Number(r.joined_at) })) });
}
__name(myGroups, "myGroups");
async function leaveGroup({ req, env, params }) {
  const me = await requireUser(req, env);
  await env.DB.prepare("DELETE FROM memberships WHERE group_id = ?1 AND user_id = ?2").bind(params.id ?? "", me.id).run();
  return json({ ok: true });
}
__name(leaveGroup, "leaveGroup");
var MAX_STAT = 1e7;
var STAGE_ID_RE = /^[A-Za-z0-9_-]{1,64}$/;
async function putProgress({ req, env }) {
  const me = await requireUser(req, env);
  const body = await readJson(req);
  if (!isLang(body.lang)) throw new HttpError(400, MSG.badProgress);
  const num2 = /* @__PURE__ */ __name((k) => {
    const v = body[k] ?? 0;
    if (typeof v !== "number" || !Number.isFinite(v) || v < 0 || v > MAX_STAT) throw new HttpError(400, MSG.badProgress);
    return Math.floor(v);
  }, "num");
  const vals = {
    learned: num2("learned"),
    xp: num2("xp"),
    quizCorrect: num2("quizCorrect"),
    quizTotal: num2("quizTotal"),
    streak: num2("streak"),
    todayCount: num2("todayCount")
  };
  vals.quizCorrect = Math.min(vals.quizCorrect, vals.quizTotal);
  const stages = {};
  if (body.stages !== void 0 && body.stages !== null) {
    if (typeof body.stages !== "object" || Array.isArray(body.stages)) throw new HttpError(400, MSG.badProgress);
    const entries = Object.entries(body.stages);
    if (entries.length > 300) throw new HttpError(400, MSG.badProgress);
    for (const [id, n] of entries) {
      if (!STAGE_ID_RE.test(id) || typeof n !== "number" || !Number.isFinite(n) || n < 0 || n > MAX_STAT) throw new HttpError(400, MSG.badProgress);
      stages[id] = Math.floor(n);
    }
  }
  await env.DB.prepare(
    `INSERT INTO student_progress (user_id, lang, learned, xp, quiz_correct, quiz_total, streak, today_count, stages, updated_at)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10)
     ON CONFLICT (user_id, lang) DO UPDATE SET
       learned = excluded.learned, xp = excluded.xp, quiz_correct = excluded.quiz_correct, quiz_total = excluded.quiz_total,
       streak = excluded.streak, today_count = excluded.today_count, stages = excluded.stages, updated_at = excluded.updated_at`
  ).bind(me.id, body.lang, vals.learned, vals.xp, vals.quizCorrect, vals.quizTotal, vals.streak, vals.todayCount, JSON.stringify(stages), Date.now()).run();
  return json({ ok: true });
}
__name(putProgress, "putProgress");

// src/leaderboard.ts
var TOP_LIMIT = 50;
var MAX_XP_PER_CALL = 500;
async function addXp({ req, env }) {
  const me = await requireUser(req, env);
  const body = await readJson(req);
  const amount = body.amount;
  if (typeof amount !== "number" || !Number.isInteger(amount) || amount < 1 || amount > MAX_XP_PER_CALL) {
    throw new HttpError(400, MSG.badXp);
  }
  const keys = periodKeys();
  const now = Date.now();
  const upsert = env.DB.prepare(
    `INSERT INTO xp (user_id, period_key, xp, updated_at) VALUES (?1, ?2, ?3, ?4)
     ON CONFLICT (user_id, period_key) DO UPDATE SET xp = xp.xp + excluded.xp, updated_at = excluded.updated_at
     RETURNING xp`
  );
  const [d, w] = await env.DB.batch([upsert.bind(me.id, keys.day, amount, now), upsert.bind(me.id, keys.week, amount, now)]);
  return json({ day: Number(d?.results[0]?.xp ?? amount), week: Number(w?.results[0]?.xp ?? amount) });
}
__name(addXp, "addXp");
function rank(rows) {
  const out = [];
  rows.forEach((r, i) => {
    const xp = Number(r.xp) || 0;
    const prev = out[i - 1];
    const rk = prev && prev.xp === xp ? prev.rank : i + 1;
    out.push({ id: r.id, name: displayName(r.name), avatar: asAvatar(r.avatar), xp, rank: rk });
  });
  return out;
}
__name(rank, "rank");
async function leaderboard({ req, env, url }) {
  const me = await requireUser(req, env);
  const period = url.searchParams.get("period") ?? "day";
  const scope = url.searchParams.get("scope") ?? "all";
  if (period !== "day" && period !== "week") throw new HttpError(400, MSG.badPeriod);
  if (scope !== "friends" && scope !== "all") throw new HttpError(400, MSG.badScope);
  const key = periodKeys()[period];
  if (scope === "all") {
    const [top, mine2] = await env.DB.batch([
      env.DB.prepare(
        `SELECT u.id, u.name, u.avatar, x.xp
         FROM xp x JOIN users u ON u.id = x.user_id
         WHERE x.period_key = ?1 AND x.xp > 0
         ORDER BY x.xp DESC, x.updated_at ASC, u.id ASC
         LIMIT ?2`
      ).bind(key, TOP_LIMIT),
      env.DB.prepare(
        `SELECT COALESCE((SELECT xp FROM xp WHERE user_id = ?1 AND period_key = ?2), 0) AS xp,
                (SELECT COUNT(*) FROM xp
                  WHERE period_key = ?2 AND xp > COALESCE((SELECT xp FROM xp WHERE user_id = ?1 AND period_key = ?2), 0)) AS above`
      ).bind(me.id, key)
    ]);
    const rows2 = rank(top?.results ?? []);
    const m = mine2?.results[0] ?? { xp: 0, above: 0 };
    return json({ rows: rows2, me: { rank: 1 + Number(m.above || 0), xp: Number(m.xp || 0) } });
  }
  const { results } = await env.DB.prepare(
    `SELECT u.id, u.name, u.avatar, COALESCE(x.xp, 0) AS xp
     FROM users u
     LEFT JOIN xp x ON x.user_id = u.id AND x.period_key = ?2
     WHERE u.id = ?1 OR u.id IN (SELECT friend_id FROM friendships WHERE user_id = ?1)
     ORDER BY COALESCE(x.xp, 0) DESC, (x.updated_at IS NULL) ASC, x.updated_at ASC, u.name COLLATE NOCASE ASC, u.id ASC`
  ).bind(me.id, key).all();
  const rows = rank(results);
  const mine = rows.find((r) => r.id === me.id);
  return json({ rows, me: { rank: mine?.rank ?? 1, xp: mine?.xp ?? 0 } });
}
__name(leaderboard, "leaderboard");

// src/playBilling.ts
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
__name(catalog, "catalog");
var accountId = /* @__PURE__ */ __name((env, id) => sha256Hex(jwtSecret(env) + ":play:" + id), "accountId");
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
__name(accessToken, "accessToken");
var receiptUrl = /* @__PURE__ */ __name((id, token) => API + "/purchases/products/" + encodeURIComponent(id) + "/tokens/" + encodeURIComponent(token), "receiptUrl");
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
__name(google, "google");
async function availableCatalog(env) {
  const configured = catalog(env);
  if (!configured.length) return [];
  const { results } = await env.DB.prepare(
    "SELECT id AS item FROM content_stages WHERE org_id IS NULL AND free = 0 AND price > 0 UNION SELECT 'all:' || l.code FROM content_languages l WHERE l.bundle_price > 0 AND EXISTS (SELECT 1 FROM content_stages s WHERE s.lang = l.code AND s.org_id IS NULL AND s.free = 0 AND s.price > 0)"
  ).all();
  const sellable = new Set(results.map(({ item }) => item));
  return configured.filter(({ item }) => sellable.has(item));
}
__name(availableCatalog, "availableCatalog");
async function playCatalog({ req, env }) {
  const me = await requireUser(req, env);
  return json({ accountId: await accountId(env, me.id), products: await availableCatalog(env) });
}
__name(playCatalog, "playCatalog");
var revoked = /* @__PURE__ */ __name((receipt) => receipt.purchaseState === 1 || receipt.refundableQuantity === 0, "revoked");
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
__name(verifyPlayPurchase, "verifyPlayPurchase");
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
__name(refreshPlayPurchases, "refreshPlayPurchases");

// src/payments.ts
var toOrder = /* @__PURE__ */ __name((r) => ({
  id: r.id,
  provider: r.provider,
  items: parseItems(r.items),
  amount: r.amount,
  state: r.state,
  createdAt: r.created_at,
  paidAt: r.paid_at
}), "toOrder");
function parseItems(raw) {
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}
__name(parseItems, "parseItems");
var paymeReady = /* @__PURE__ */ __name((env) => !!(env.PAYME_MERCHANT_ID && env.PAYME_KEY), "paymeReady");
var clickReady = /* @__PURE__ */ __name((env) => !!(env.CLICK_SERVICE_ID && env.CLICK_MERCHANT_ID && env.CLICK_SECRET_KEY), "clickReady");
var devReady = /* @__PURE__ */ __name((env) => !isProduction(env), "devReady");
function providers(env) {
  const list = [];
  if (paymeReady(env)) list.push("payme");
  if (clickReady(env)) list.push("click");
  if (devReady(env)) list.push("dev");
  return list;
}
__name(providers, "providers");
var returnUrl = /* @__PURE__ */ __name((env) => env.PAYMENT_RETURN_URL || "zehnup://paid", "returnUrl");
function payUrl(env, order) {
  if (order.provider === "payme") {
    const base = env.PAYME_TEST === "1" ? "https://checkout.test.paycom.uz" : "https://checkout.paycom.uz";
    const params = `m=${env.PAYME_MERCHANT_ID};ac.order_id=${order.id};a=${order.amount * 100};l=uz;c=${returnUrl(env)}`;
    return `${base}/${btoa(params)}`;
  }
  if (order.provider === "click") {
    const q = new URLSearchParams({
      service_id: env.CLICK_SERVICE_ID ?? "",
      merchant_id: env.CLICK_MERCHANT_ID ?? "",
      amount: String(order.amount),
      transaction_param: order.id,
      return_url: returnUrl(env)
    });
    return `https://my.click.uz/services/pay?${q.toString()}`;
  }
  return null;
}
__name(payUrl, "payUrl");
async function priceOf(env, item) {
  const bundle = /^all:([a-z]{2})$/.exec(item);
  if (bundle) {
    const lang = bundle[1] ?? "";
    const row = await env.DB.prepare("SELECT bundle_price FROM content_languages WHERE code = ?1").bind(lang).first();
    if (!row || !(row.bundle_price > 0)) throw new HttpError(404, MSG.badItem);
    return { item, lang, amount: row.bundle_price };
  }
  const st = await env.DB.prepare("SELECT lang, free, price, org_id FROM content_stages WHERE id = ?1").bind(item).first();
  if (!st || st.free || st.org_id || !(st.price > 0)) throw new HttpError(404, MSG.badItem);
  return { item, lang: st.lang, amount: st.price };
}
__name(priceOf, "priceOf");
async function owns(env, userId, p) {
  const row = await env.DB.prepare("SELECT 1 AS x FROM purchases WHERE user_id = ?1 AND item IN (?2, ?3) UNION SELECT 1 AS x FROM play_purchases WHERE user_id = ?1 AND active = 1 AND item IN (?2, ?3)").bind(userId, p.item, `all:${p.lang}`).first();
  return !!row;
}
__name(owns, "owns");
function newOrderId() {
  const buf = new Uint32Array(2);
  crypto.getRandomValues(buf);
  const n = (buf[0] ?? 0) % 9e5 + 1e5;
  const m = (buf[1] ?? 0) % 1e6;
  return `${n}${String(m).padStart(6, "0")}`;
}
__name(newOrderId, "newOrderId");
async function fulfill(env, order, now) {
  const items = order.user_id ? parseItems(order.items) : [];
  await env.DB.batch([
    env.DB.prepare("UPDATE orders SET state = 'paid', paid_at = ?2 WHERE id = ?1 AND state != 'paid'").bind(order.id, now),
    ...items.map(
      (item) => env.DB.prepare("INSERT INTO purchases (user_id, item, order_id, created_at) VALUES (?1, ?2, ?3, ?4) ON CONFLICT (user_id, item) DO NOTHING").bind(
        order.user_id,
        item,
        order.id,
        now
      )
    )
  ]);
}
__name(fulfill, "fulfill");
async function revoke(env, order, now) {
  await env.DB.batch([
    env.DB.prepare("UPDATE orders SET state = 'cancelled', cancelled_at = ?2 WHERE id = ?1").bind(order.id, now),
    env.DB.prepare("DELETE FROM purchases WHERE order_id = ?1").bind(order.id)
  ]);
}
__name(revoke, "revoke");
var getOrderRow = /* @__PURE__ */ __name((env, id) => env.DB.prepare("SELECT * FROM orders WHERE id = ?1").bind(id).first(), "getOrderRow");
async function listProviders({ env }) {
  return json({ providers: providers(env) });
}
__name(listProviders, "listProviders");
async function createOrder({ req, env }) {
  const me = await requireUser(req, env);
  const body = await readJson(req);
  const item = typeof body.item === "string" ? body.item.trim() : "";
  const provider = body.provider;
  if (!item || item.length > 64) throw new HttpError(400, MSG.badItem);
  if (!providers(env).includes(provider)) throw new HttpError(400, MSG.badProvider);
  const priced = await priceOf(env, item);
  if (await owns(env, me.id, priced)) throw new HttpError(409, MSG.alreadyOwned);
  const row = {
    id: newOrderId(),
    user_id: me.id,
    provider,
    items: JSON.stringify([priced.item]),
    amount: priced.amount,
    state: "new",
    created_at: Date.now(),
    paid_at: null,
    cancelled_at: null
  };
  await env.DB.prepare("INSERT INTO orders (id, user_id, provider, items, amount, state, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)").bind(row.id, row.user_id, row.provider, row.items, row.amount, row.state, row.created_at).run();
  return json({ order: toOrder(row), payUrl: payUrl(env, row) }, 201);
}
__name(createOrder, "createOrder");
async function ownOrder(c) {
  const me = await requireUser(c.req, c.env);
  const row = await getOrderRow(c.env, c.params.id ?? "");
  if (!row || row.user_id !== me.id) throw new HttpError(404, MSG.orderNotFound);
  return row;
}
__name(ownOrder, "ownOrder");
async function getOrder(c) {
  return json({ order: toOrder(await ownOrder(c)) });
}
__name(getOrder, "getOrder");
async function devPayOrder(c) {
  if (!devReady(c.env)) throw new HttpError(403, MSG.devPayOnly);
  const row = await ownOrder(c);
  if (row.provider !== "dev") throw new HttpError(400, MSG.badProvider);
  if (row.state === "new") await fulfill(c.env, row, Date.now());
  return json({ order: toOrder(await getOrderRow(c.env, row.id) ?? row) });
}
__name(devPayOrder, "devPayOrder");
async function myPurchases({ req, env }) {
  const me = await requireUser(req, env);
  await refreshPlayPurchases(env, me.id).catch(() => {
  });
  const { results } = await env.DB.prepare(
    "SELECT item FROM purchases WHERE user_id = ?1 UNION SELECT item FROM play_purchases WHERE user_id = ?1 AND active = 1 ORDER BY item"
  ).bind(me.id).all();
  return json({ items: results.map((r) => r.item) });
}
__name(myPurchases, "myPurchases");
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
var PaymeError = class extends Error {
  constructor(code, data) {
    super(String(code));
    this.code = code;
    this.data = data;
  }
  code;
  data;
  static {
    __name(this, "PaymeError");
  }
};
function paymeAuthorized(req, env) {
  if (!env.PAYME_KEY) return false;
  const m = /^Basic\s+(\S+)$/i.exec(req.headers.get("Authorization") ?? "");
  if (!m || !m[1]) return false;
  let decoded = "";
  try {
    decoded = atob(m[1]);
  } catch {
    return false;
  }
  const i = decoded.indexOf(":");
  if (i < 0) return false;
  return decoded.slice(0, i) === "Paycom" && timingSafeEqual(decoded.slice(i + 1), env.PAYME_KEY);
}
__name(paymeAuthorized, "paymeAuthorized");
var num = /* @__PURE__ */ __name((v) => typeof v === "number" && Number.isFinite(v) ? v : NaN, "num");
var str = /* @__PURE__ */ __name((v) => typeof v === "string" ? v : typeof v === "number" ? String(v) : "", "str");
async function paymeOrder(env, params) {
  const account = params.account ?? {};
  const order = await getOrderRow(env, str(account.order_id));
  if (!order || order.provider !== "payme" || order.state !== "new") throw new PaymeError(PE.account, "order_id");
  if (num(params.amount) !== order.amount * 100) throw new PaymeError(PE.amount);
  return order;
}
__name(paymeOrder, "paymeOrder");
var getPaymeTx = /* @__PURE__ */ __name((env, id) => env.DB.prepare("SELECT * FROM payme_transactions WHERE id = ?1").bind(id).first(), "getPaymeTx");
async function cancelPaymeTx(env, tx, state, reason, now) {
  await env.DB.prepare("UPDATE payme_transactions SET state = ?2, cancel_time = ?3, reason = ?4 WHERE id = ?1").bind(tx.id, state, now, reason).run();
  return { ...tx, state, cancel_time: now, reason };
}
__name(cancelPaymeTx, "cancelPaymeTx");
async function paymeMethod(env, method, params) {
  const now = Date.now();
  switch (method) {
    case "CheckPerformTransaction": {
      await paymeOrder(env, params);
      return { allow: true };
    }
    case "CreateTransaction": {
      const id = str(params.id);
      if (!id) throw new PaymeError(PE.request);
      const existing = await getPaymeTx(env, id);
      if (existing) {
        if (existing.state !== 1) throw new PaymeError(PE.cannotPerform);
        if (now - existing.create_time > PAYME_TIMEOUT_MS) {
          await cancelPaymeTx(env, existing, -1, 4, now);
          throw new PaymeError(PE.cannotPerform);
        }
        return { create_time: existing.create_time, transaction: existing.id, state: existing.state };
      }
      const order = await paymeOrder(env, params);
      const busy = await env.DB.prepare("SELECT 1 AS x FROM payme_transactions WHERE order_id = ?1 AND state = 1").bind(order.id).first();
      if (busy) throw new PaymeError(PE.account, "order_id");
      await env.DB.prepare(
        "INSERT INTO payme_transactions (id, order_id, amount, state, payme_time, create_time) VALUES (?1, ?2, ?3, 1, ?4, ?5)"
      ).bind(id, order.id, order.amount * 100, num(params.time) || now, now).run();
      return { create_time: now, transaction: id, state: 1 };
    }
    case "PerformTransaction": {
      const tx = await getPaymeTx(env, str(params.id));
      if (!tx) throw new PaymeError(PE.txNotFound);
      if (tx.state === 2) return { transaction: tx.id, perform_time: tx.perform_time, state: 2 };
      if (tx.state !== 1) throw new PaymeError(PE.cannotPerform);
      if (now - tx.create_time > PAYME_TIMEOUT_MS) {
        await cancelPaymeTx(env, tx, -1, 4, now);
        throw new PaymeError(PE.cannotPerform);
      }
      const order = await getOrderRow(env, tx.order_id);
      if (!order || order.state === "cancelled") throw new PaymeError(PE.cannotPerform);
      await env.DB.prepare("UPDATE payme_transactions SET state = 2, perform_time = ?2 WHERE id = ?1").bind(tx.id, now).run();
      await fulfill(env, order, now);
      return { transaction: tx.id, perform_time: now, state: 2 };
    }
    case "CancelTransaction": {
      const tx = await getPaymeTx(env, str(params.id));
      if (!tx) throw new PaymeError(PE.txNotFound);
      if (tx.state < 0) return { transaction: tx.id, cancel_time: tx.cancel_time, state: tx.state };
      const reason = num(params.reason) || 0;
      if (tx.state === 1) {
        const done = await cancelPaymeTx(env, tx, -1, reason, now);
        return { transaction: done.id, cancel_time: now, state: -1 };
      }
      const order = await getOrderRow(env, tx.order_id);
      await cancelPaymeTx(env, tx, -2, reason, now);
      if (order) await revoke(env, order, now);
      return { transaction: tx.id, cancel_time: now, state: -2 };
    }
    case "CheckTransaction": {
      const tx = await getPaymeTx(env, str(params.id));
      if (!tx) throw new PaymeError(PE.txNotFound);
      return {
        create_time: tx.create_time,
        perform_time: tx.perform_time,
        cancel_time: tx.cancel_time,
        transaction: tx.id,
        state: tx.state,
        reason: tx.reason
      };
    }
    case "GetStatement": {
      const from = num(params.from);
      const to = num(params.to);
      if (!Number.isFinite(from) || !Number.isFinite(to)) throw new PaymeError(PE.request);
      const { results } = await env.DB.prepare("SELECT * FROM payme_transactions WHERE payme_time BETWEEN ?1 AND ?2 ORDER BY payme_time").bind(from, to).all();
      return {
        transactions: results.map((tx) => ({
          id: tx.id,
          time: tx.payme_time,
          amount: tx.amount,
          account: { order_id: tx.order_id },
          create_time: tx.create_time,
          perform_time: tx.perform_time,
          cancel_time: tx.cancel_time,
          transaction: tx.id,
          state: tx.state,
          reason: tx.reason
        }))
      };
    }
    default:
      throw new PaymeError(PE.method, method);
  }
}
__name(paymeMethod, "paymeMethod");
async function paymeWebhook({ req, env }) {
  let id = null;
  const fail = /* @__PURE__ */ __name((code, data) => json({ jsonrpc: "2.0", id, error: { code, message: PAYME_TEXT[code] ?? PAYME_TEXT[PE.request], data } }), "fail");
  if (!paymeAuthorized(req, env)) return fail(PE.auth);
  let body;
  try {
    body = JSON.parse(await req.text());
  } catch {
    return fail(PE.parse);
  }
  id = body.id ?? null;
  const method = str(body.method);
  const params = body.params ?? {};
  try {
    return json({ jsonrpc: "2.0", id, result: await paymeMethod(env, method, params) });
  } catch (e) {
    if (e instanceof PaymeError) return fail(e.code, e.data);
    console.error("payme", method, e instanceof Error ? e.stack ?? e.message : String(e));
    return fail(PE.cannotPerform);
  }
}
__name(paymeWebhook, "paymeWebhook");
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
async function md5Hex(s) {
  return toHex(await crypto.subtle.digest("MD5", utf8(s)));
}
__name(md5Hex, "md5Hex");
async function clickHandle(req, env, action) {
  const p = new URLSearchParams(await req.text());
  const g = /* @__PURE__ */ __name((k) => p.get(k) ?? "", "g");
  const clickTransId = g("click_trans_id");
  const merchantTransId = g("merchant_trans_id");
  const prepareId = g("merchant_prepare_id");
  const base = { click_trans_id: Number(clickTransId) || 0, merchant_trans_id: merchantTransId };
  const reply = /* @__PURE__ */ __name((error, extra = {}) => json({ ...base, ...extra, error, error_note: CLICK_NOTE[error] ?? "Error" }), "reply");
  if (!clickReady(env)) return reply(CE.request);
  for (const k of ["click_trans_id", "service_id", "merchant_trans_id", "amount", "action", "sign_time", "sign_string"]) {
    if (!p.has(k)) return reply(CE.request);
  }
  if (action === 1 && !prepareId) return reply(CE.request);
  const signSrc = `${clickTransId}${g("service_id")}${env.CLICK_SECRET_KEY}${merchantTransId}${action === 1 ? prepareId : ""}${g("amount")}${g("action")}${g("sign_time")}`;
  if (!timingSafeEqual(await md5Hex(signSrc), g("sign_string").toLowerCase())) return reply(CE.sign);
  if (g("service_id") !== env.CLICK_SERVICE_ID) return reply(CE.request);
  if (g("action") !== String(action)) return reply(CE.action);
  const order = await getOrderRow(env, merchantTransId);
  if (!order || order.provider !== "click") return reply(CE.order);
  if (Math.abs(Number(g("amount")) - order.amount) > 9e-3) return reply(CE.amount);
  const now = Date.now();
  if (action === 0) {
    if (order.state === "paid") return reply(CE.alreadyPaid);
    if (order.state === "cancelled") return reply(CE.cancelled);
    await env.DB.prepare(
      `INSERT INTO click_transactions (click_trans_id, order_id, amount, state, created_at) VALUES (?1, ?2, ?3, 'prepared', ?4)
       ON CONFLICT (click_trans_id) DO NOTHING`
    ).bind(Number(clickTransId), order.id, order.amount, now).run();
    const tx2 = await env.DB.prepare("SELECT * FROM click_transactions WHERE click_trans_id = ?1").bind(Number(clickTransId)).first();
    if (!tx2 || tx2.order_id !== order.id) return reply(CE.request);
    if (tx2.state === "cancelled") return reply(CE.cancelled);
    return reply(CE.ok, { merchant_prepare_id: tx2.id });
  }
  const tx = await env.DB.prepare("SELECT * FROM click_transactions WHERE id = ?1").bind(Number(prepareId)).first();
  if (!tx || tx.order_id !== order.id || String(tx.click_trans_id) !== clickTransId) return reply(CE.txNotFound);
  if (tx.state === "completed") return reply(CE.alreadyPaid, { merchant_confirm_id: tx.id });
  if (tx.state === "cancelled") return reply(CE.cancelled);
  if (Number(g("error")) < 0) {
    await env.DB.prepare("UPDATE click_transactions SET state = 'cancelled' WHERE id = ?1").bind(tx.id).run();
    return reply(CE.cancelled);
  }
  if (order.state === "cancelled") return reply(CE.cancelled);
  await env.DB.prepare("UPDATE click_transactions SET state = 'completed', completed_at = ?2 WHERE id = ?1").bind(tx.id, now).run();
  if (order.state !== "paid") await fulfill(env, order, now);
  return reply(CE.ok, { merchant_confirm_id: tx.id });
}
__name(clickHandle, "clickHandle");
var clickPrepare = /* @__PURE__ */ __name(({ req, env }) => clickHandle(req, env, 0), "clickPrepare");
var clickComplete = /* @__PURE__ */ __name(({ req, env }) => clickHandle(req, env, 1), "clickComplete");

// src/profile.ts
var PUSH_TOKEN_RE = /^(ExponentPushToken|ExpoPushToken)\[[^\]\s]{1,200}\]$/;
async function getMe({ req, env }) {
  const me = await requireUser(req, env);
  return json({ user: toUser(me) });
}
__name(getMe, "getMe");
async function putMe({ req, env }) {
  const me = await requireUser(req, env);
  const body = await readJson(req);
  let name = null;
  if (body.name !== void 0) {
    if (typeof body.name !== "string") throw new HttpError(400, MSG.badName);
    const n = body.name.trim();
    if (n.length < 2 || n.length > 24 || /[\u0000-\u001f\u007f]/.test(n)) throw new HttpError(400, MSG.badName);
    name = n;
  }
  let avatar = null;
  if (body.avatar !== void 0) {
    if (!isAvatar(body.avatar)) throw new HttpError(400, MSG.badAvatar);
    avatar = body.avatar;
  }
  if (name === null && avatar === null) throw new HttpError(400, MSG.badRequest);
  const row = await env.DB.prepare("UPDATE users SET name = COALESCE(?2, name), avatar = COALESCE(?3, avatar) WHERE id = ?1 RETURNING *").bind(me.id, name, avatar).first();
  if (!row) throw new HttpError(401, MSG.relogin);
  return json({ user: toUser(row) });
}
__name(putMe, "putMe");
async function putPushToken({ req, env }) {
  const me = await requireUser(req, env);
  const body = await readJson(req);
  if (!("token" in body)) throw new HttpError(400, MSG.badPushToken);
  const t = body.token;
  if (t === null) {
    await env.DB.prepare("UPDATE users SET push_token = NULL WHERE id = ?1").bind(me.id).run();
    return json({ ok: true });
  }
  const token = typeof t === "string" ? t.trim() : "";
  if (!PUSH_TOKEN_RE.test(token)) throw new HttpError(400, MSG.badPushToken);
  await env.DB.batch([
    env.DB.prepare("UPDATE users SET push_token = NULL WHERE push_token = ?1 AND id <> ?2").bind(token, me.id),
    env.DB.prepare("UPDATE users SET push_token = ?1 WHERE id = ?2").bind(token, me.id)
  ]);
  return json({ ok: true });
}
__name(putPushToken, "putPushToken");
async function deleteMe({ req, env }) {
  const me = await requireUser(req, env);
  const phone = realPhone(me.phone);
  await env.DB.batch([
    env.DB.prepare("UPDATE orders SET user_id = NULL WHERE user_id = ?1").bind(me.id),
    env.DB.prepare("DELETE FROM purchases WHERE user_id = ?1").bind(me.id),
    env.DB.prepare("UPDATE play_purchases SET user_id = NULL, active = 0 WHERE user_id = ?1").bind(me.id),
    env.DB.prepare("DELETE FROM student_progress WHERE user_id = ?1").bind(me.id),
    env.DB.prepare("DELETE FROM memberships WHERE user_id = ?1").bind(me.id),
    env.DB.prepare("DELETE FROM xp WHERE user_id = ?1").bind(me.id),
    env.DB.prepare("DELETE FROM battles WHERE challenger = ?1 OR opponent = ?1").bind(me.id),
    env.DB.prepare("DELETE FROM friendships WHERE user_id = ?1 OR friend_id = ?1").bind(me.id),
    ...phone ? [env.DB.prepare("DELETE FROM otp_requests WHERE phone = ?1").bind(phone)] : [],
    env.DB.prepare("DELETE FROM users WHERE id = ?1").bind(me.id)
  ]);
  return json({ ok: true });
}
__name(deleteMe, "deleteMe");

// ../src/data/voiceRooms.ts
var VOICE_ROOMS = [
  { id: "first-steps", title: "First Steps", level: "A1\u2013A2", topic: "Tanishuv va kundalik hayot", prompt: "What do you like to do on weekends?" },
  { id: "everyday-english", title: "Everyday English", level: "B1", topic: "Sayohat, ish va qiziqishlar", prompt: "Which city would you like to visit, and why?" },
  { id: "open-conversation", title: "Open Conversation", level: "B2+", topic: "Erkin fikr almashish", prompt: "What is one skill everyone should learn?" }
];
function findVoiceRoom(id) {
  return VOICE_ROOMS.find((room) => room.id === id);
}
__name(findVoiceRoom, "findVoiceRoom");

// src/voiceRooms.ts
var unavailable2 = "Ovozli xonalar hozircha mavjud emas";
var roomUrl = /* @__PURE__ */ __name((env) => env.LIVEKIT_URL?.trim(), "roomUrl");
var ready = /* @__PURE__ */ __name((env) => Boolean(env.VOICE_ROOMS_ENABLED === "1" && roomUrl(env)?.startsWith("wss://") && env.LIVEKIT_API_KEY && env.LIVEKIT_API_SECRET), "ready");
var liveName = /* @__PURE__ */ __name((id) => "zehnup-en-" + id, "liveName");
async function liveToken(env, claims) {
  const now = Math.floor(Date.now() / 1e3);
  const header = b64urlEncode(utf8('{"alg":"HS256","typ":"JWT"}'));
  const payload = b64urlEncode(utf8(JSON.stringify({ iss: env.LIVEKIT_API_KEY, iat: now, nbf: now - 5, exp: now + 120, ...claims })));
  const message = header + "." + payload;
  const key = await crypto.subtle.importKey("raw", utf8(env.LIVEKIT_API_SECRET ?? ""), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return message + "." + b64urlEncode(new Uint8Array(await crypto.subtle.sign("HMAC", key, utf8(message))));
}
__name(liveToken, "liveToken");
async function voiceStatus({ env }) {
  return json({ available: ready(env) });
}
__name(voiceStatus, "voiceStatus");
async function joinVoiceRoom({ env, req, params }) {
  const me = await requireUser(req, env);
  const room = findVoiceRoom(params.id);
  if (!room) throw new HttpError(404, "Xona topilmadi");
  if (!ready(env)) throw new HttpError(503, unavailable2);
  const body = await readJson(req);
  if (body.acceptRules !== true) throw new HttpError(400, "Suhbat qoidalarini tasdiqlang");
  if (!me.name?.trim()) throw new HttpError(403, "Avval profilingizga ism kiriting");
  if (await env.DB.prepare("SELECT 1 FROM voice_bans WHERE user_id = ?1").bind(me.id).first()) {
    throw new HttpError(403, "Ovozli xonalarga kirish cheklangan");
  }
  const token = await liveToken(env, {
    sub: me.id,
    name: me.name.trim(),
    video: { room: liveName(room.id), roomJoin: true, canSubscribe: true, canPublish: true, canPublishSources: ["microphone"], canPublishData: false }
  });
  return json({ token, url: roomUrl(env) });
}
__name(joinVoiceRoom, "joinVoiceRoom");
async function voiceBlocks({ env, req }) {
  const me = await requireUser(req, env);
  const { results } = await env.DB.prepare("SELECT blocker, blocked FROM voice_blocks WHERE blocker = ?1 OR blocked = ?1").bind(me.id).all();
  return json({
    mine: results.filter((r) => r.blocker === me.id).map((r) => r.blocked),
    excluded: [...new Set(results.map((r) => r.blocker === me.id ? r.blocked : r.blocker))]
  });
}
__name(voiceBlocks, "voiceBlocks");
async function targetUser(env, from, target) {
  if (typeof target !== "string" || !target || target === from || target.length > 100 || !await env.DB.prepare("SELECT 1 FROM users WHERE id = ?1").bind(target).first()) {
    throw new HttpError(400, "Ishtirokchi topilmadi");
  }
  return target;
}
__name(targetUser, "targetUser");
async function putVoiceBlock({ env, req, params }) {
  const me = await requireUser(req, env);
  const target = await targetUser(env, me.id, params.user);
  if (req.method === "DELETE") {
    await env.DB.prepare("DELETE FROM voice_blocks WHERE blocker = ?1 AND blocked = ?2").bind(me.id, target).run();
  } else {
    await env.DB.prepare("INSERT OR IGNORE INTO voice_blocks (blocker, blocked) VALUES (?1, ?2)").bind(me.id, target).run();
  }
  return json({ ok: true });
}
__name(putVoiceBlock, "putVoiceBlock");
async function reportVoiceUser({ env, req, params }) {
  const me = await requireUser(req, env);
  const room = findVoiceRoom(params.id);
  if (!room) throw new HttpError(404, "Xona topilmadi");
  const body = await readJson(req);
  const target = await targetUser(env, me.id, body.userId);
  const reason = typeof body.reason === "string" ? body.reason.trim() : "";
  if (reason.length < 3 || reason.length > 300) throw new HttpError(400, "Sababni 3\u2013300 belgi bilan yozing");
  const now = Date.now();
  const result = await env.DB.prepare(
    "INSERT INTO voice_reports (id, reporter, reported, room, reason, created_at) SELECT ?1, ?2, ?3, ?4, ?5, ?6 WHERE (SELECT COUNT(*) FROM voice_reports WHERE reporter = ?2 AND created_at > ?7) < 8"
  ).bind(crypto.randomUUID(), me.id, target, room.id, reason, now, now - 36e5).run();
  if (!result.meta.changes) throw new HttpError(429, "So\u2018rovlar ko\u2018payib ketdi. Keyinroq qayta urining.");
  return json({ ok: true }, 201);
}
__name(reportVoiceUser, "reportVoiceUser");
async function listVoiceReports({ env, req }) {
  requireSuper(await requireAdmin(req, env));
  const { results } = await env.DB.prepare(
    "SELECT r.id, r.room, r.reason, r.created_at, r.reported AS userId, u.name FROM voice_reports r LEFT JOIN users u ON u.id = r.reported WHERE r.resolved_at IS NULL ORDER BY r.created_at LIMIT 100"
  ).all();
  return json({ reports: results });
}
__name(listVoiceReports, "listVoiceReports");
async function resolveVoiceReport({ env, req, params }) {
  requireSuper(await requireAdmin(req, env));
  const report = await env.DB.prepare("SELECT reported FROM voice_reports WHERE id = ?1 AND resolved_at IS NULL").bind(params.id).first();
  if (!report) throw new HttpError(404, "Shikoyat topilmadi");
  const { suspend } = await readJson(req);
  if (suspend === true && report.reported) {
    await env.DB.prepare("INSERT OR IGNORE INTO voice_bans (user_id) VALUES (?1)").bind(report.reported).run();
    if (ready(env)) {
      const host = new URL(env.LIVEKIT_ADMIN_URL || roomUrl(env));
      if (host.protocol === "wss:") host.protocol = "https:";
      host.pathname = host.pathname.replace(/\/$/, "") + "/twirp/livekit.RoomService/RemoveParticipant";
      for (const room of VOICE_ROOMS) {
        const name = liveName(room.id);
        const token = await liveToken(env, { sub: "zehnup-moderation", video: { roomAdmin: true, room: name } });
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
  await env.DB.prepare("UPDATE voice_reports SET resolved_at = ?2 WHERE id = ?1").bind(params.id, Date.now()).run();
  return json({ ok: true });
}
__name(resolveVoiceReport, "resolveVoiceReport");

// src/router.ts
var Router = class {
  static {
    __name(this, "Router");
  }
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

// src/index.ts
var router = new Router().on("GET", "/", async () => json({ ok: true, name: "zehnup-api" })).on("GET", "/auth/otp/status", publicSmsStatus).on("POST", "/auth/otp/send", otpSend).on("POST", "/auth/otp/verify", otpVerify).on("POST", "/auth/firebase", firebaseSignIn).on("GET", "/me", getMe).on("PUT", "/me", putMe).on("DELETE", "/me", deleteMe).on("PUT", "/me/push-token", putPushToken).on("GET", "/friends", listFriends).on("POST", "/friends", addFriend).on("DELETE", "/friends/:id", removeFriend).on("GET", "/voice/status", voiceStatus).on("GET", "/voice/blocks", voiceBlocks).on("PUT", "/voice/blocks/:user", putVoiceBlock).on("DELETE", "/voice/blocks/:user", putVoiceBlock).on("POST", "/voice/rooms/:id/join", joinVoiceRoom).on("POST", "/voice/rooms/:id/reports", reportVoiceUser).on("GET", "/battles", listBattles).on("POST", "/battles", createBattle).on("GET", "/battles/:id", getBattle).on("POST", "/battles/:id/score", scoreBattle).on("POST", "/battles/:id/decline", declineBattle).on("POST", "/xp", addXp).on("GET", "/leaderboard", leaderboard).on("GET", "/content", getContent).on("GET", "/media/:key", getMedia).on("HEAD", "/media/:key", headMedia).on("POST", "/groups/join", joinGroup).on("GET", "/me/groups", myGroups).on("DELETE", "/me/groups/:id", leaveGroup).on("PUT", "/me/progress", putProgress).on("GET", "/payments/providers", listProviders).on("POST", "/payments/orders", createOrder).on("GET", "/payments/orders/:id", getOrder).on("POST", "/payments/orders/:id/dev-pay", devPayOrder).on("GET", "/me/purchases", myPurchases).on("GET", "/payments/play/catalog", playCatalog).on("POST", "/payments/play/verify", verifyPlayPurchase).on("POST", "/payments/payme", paymeWebhook).on("POST", "/payments/click/prepare", clickPrepare).on("POST", "/payments/click/complete", clickComplete).on("POST", "/admin/login", adminLogin).on("GET", "/admin/me", adminMe).on("GET", "/admin/voice/reports", listVoiceReports).on("POST", "/admin/voice/reports/:id/resolve", resolveVoiceReport).on("GET", "/admin/stats", stats).on("GET", "/admin/languages", listLanguages).on("PUT", "/admin/languages/:code", updateLanguage).on("GET", "/admin/stages", listStages).on("POST", "/admin/stages", createStage).on("GET", "/admin/stages/:id/words", listStageWords).on("PUT", "/admin/stages/:id", updateStage).on("DELETE", "/admin/stages/:id", deleteStage).on("POST", "/admin/words", createWord).on("PUT", "/admin/words/:id/image", putWordImage).on("DELETE", "/admin/words/:id/image", deleteWordImage).on("PUT", "/admin/words/:id/audio", putWordAudio).on("DELETE", "/admin/words/:id/audio", deleteWordAudio).on("PUT", "/admin/words/:id", updateWord).on("DELETE", "/admin/words/:id", deleteWord).on("GET", "/admin/orgs", listOrgs).on("POST", "/admin/orgs", createOrg).on("PUT", "/admin/orgs/:id/logo", putOrgLogo).on("PUT", "/admin/orgs/:id", updateOrg).on("DELETE", "/admin/orgs/:id", deleteOrg).on("GET", "/admin/admins", listAdmins).on("POST", "/admin/admins", createAdmin).on("PUT", "/admin/admins/:id", updateAdmin).on("DELETE", "/admin/admins/:id", deleteAdmin).on("GET", "/admin/groups", listGroups).on("POST", "/admin/groups", createGroup).on("GET", "/admin/groups/:id/students", listStudents).on("DELETE", "/admin/groups/:id/students/:userId", removeStudent).on("POST", "/admin/groups/:id/code", regenerateGroupCode).on("PUT", "/admin/groups/:id", updateGroup).on("DELETE", "/admin/groups/:id", deleteGroup);
var index_default = {
  async fetch(req, env, ctx) {
    if (req.method === "OPTIONS") return preflight();
    const requestUrl = new URL(req.url);
    const url = env.PUBLIC_ORIGIN ? new URL(requestUrl.pathname + requestUrl.search, env.PUBLIC_ORIGIN) : requestUrl;
    try {
      const m = router.match(req.method, url.pathname);
      if (m.kind === "none") return errorResponse(404, MSG.notFound);
      if (m.kind === "method") return errorResponse(405, MSG.methodNotAllowed, { Allow: [...m.allowed, "OPTIONS"].join(", ") });
      return await m.handler({ req, env, ctx, url, params: m.params });
    } catch (e) {
      if (e instanceof HttpError) return errorResponse(e.status, e.message, e.headers);
      console.error(`${req.method} ${url.pathname} failed:`, e instanceof Error ? e.stack ?? e.message : String(e));
      return errorResponse(500, MSG.server);
    }
  }
};
export {
  index_default as default
};
//# sourceMappingURL=index.js.map
