import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { convertV4MiniflareOptions, Miniflare } from 'miniflare';

const { STATE_DIRECTORY, PUBLIC_ORIGIN, JWT_SECRET } = process.env;
if (!STATE_DIRECTORY || !PUBLIC_ORIGIN || !JWT_SECRET) {
  throw new Error('STATE_DIRECTORY, PUBLIC_ORIGIN and JWT_SECRET must be set');
}
// FIREBASE_PROJECT_ID is public (same value as wrangler.toml [vars]); without it POST /auth/firebase
// answers 503 and email sign-up in the app fails. The environment can still override it.
const bindings = { ENVIRONMENT: 'production', PUBLIC_ORIGIN, JWT_SECRET, FIREBASE_PROJECT_ID: 'capable-hash-422916-e6' };
for (const key of [
  'FIREBASE_PROJECT_ID',
  'LIVEKIT_URL', 'LIVEKIT_ADMIN_URL', 'LIVEKIT_API_KEY', 'LIVEKIT_API_SECRET', 'VOICE_ROOMS_ENABLED',
  'DEMO_LOGIN_ENABLED', 'ESKIZ_EMAIL', 'ESKIZ_PASSWORD', 'SMS_SENDER', 'SMS_TEMPLATE',
  'ADMIN_LOGIN', 'ADMIN_PASSWORD', 'EXPO_ACCESS_TOKEN', 'PAYME_MERCHANT_ID',
  'PAYME_KEY', 'PAYME_TEST', 'CLICK_SERVICE_ID', 'CLICK_MERCHANT_ID',
  'CLICK_SECRET_KEY', 'PAYMENT_RETURN_URL',
  'PLAY_BILLING_SERVICE_ACCOUNT', 'PLAY_BILLING_PRODUCTS',
]) {
  if (process.env[key]) bindings[key] = process.env[key];
}

const runtime = new Miniflare(convertV4MiniflareOptions({
  modules: true,
  scriptPath: './worker.mjs',
  compatibilityDate: '2026-11-10',
  host: '127.0.0.1',
  port: 8788,
  d1Databases: { DB: 'zehnup' },
  r2Buckets: { MEDIA: 'zehnup-media' },
  resourcePersistencePath: STATE_DIRECTORY,
  bindings,
}));

try {
  const db = await runtime.getD1Database('DB');
  await db.prepare('CREATE TABLE IF NOT EXISTS vps_deployments (id TEXT PRIMARY KEY)').run();
  const { migrations, seed } = JSON.parse(await readFile('./sql.json', 'utf8'));
  const seedId = createHash('sha256').update(JSON.stringify(seed)).digest('hex');
  for (const [id, statements] of [...migrations, [seedId, seed]]) {
    const applied = await db.prepare('SELECT id FROM vps_deployments WHERE id = ?').bind(id).first();
    if (applied) continue;
    await db.batch([
      ...statements.map((statement) => db.prepare(statement)),
      db.prepare('INSERT INTO vps_deployments (id) VALUES (?)').bind(id),
    ]);
  }
  console.log('ZehnUp backend is ready');
} catch (error) {
  await runtime.dispose();
  throw error;
}
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, async () => {
    await runtime.dispose();
    process.exit(0);
  });
}
