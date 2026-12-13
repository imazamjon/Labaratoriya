import sys, shutil
from pathlib import Path
root=Path(sys.argv[1])
def change(file,old,new):
 p=root/file
 s=p.read_text(encoding='utf-8')
 assert s.count(old)==1,(file,old)
 p.write_text(s.replace(old,new),encoding='utf-8')
change('server/src/types.ts','  LIVEKIT_URL?: string;','  VOICE_AUTH_ORIGIN?: string;\n  LIVEKIT_URL?: string;')
change('server/src/voiceRooms.ts','async function liveToken', '''async function delegatedAuth(env: Env, req: Request, path: '/me' | '/admin/me') {
  const authorization = req.headers.get('Authorization');
  if (!authorization) throw new HttpError(401, 'Qayta kiring');
  const response = await fetch(new URL(path, env.VOICE_AUTH_ORIGIN), {
    headers: { Authorization: authorization }, redirect: 'error', signal: AbortSignal.timeout(3500),
  });
  if (!response.ok) throw new HttpError(response.status === 401 ? 401 : 503, 'Hisobni tekshirib bo‘lmadi');
  return response.json();
}

async function requireVoiceUser(req: Request, env: Env) {
  if (!env.VOICE_AUTH_ORIGIN) return requireUser(req, env);
  const { user } = await delegatedAuth(env, req, '/me') as { user?: { id?: string; name?: string | null } };
  if (!user?.id) throw new HttpError(401, 'Qayta kiring');
  await env.DB.prepare('INSERT OR IGNORE INTO users(id) VALUES (?1)').bind(user.id).run();
  return { id: user.id, name: user.name };
}

async function requireVoiceModerator(req: Request, env: Env) {
  if (!env.VOICE_AUTH_ORIGIN) {
    requireSuper(await requireAdmin(req, env));
    return;
  }
  const { admin } = await delegatedAuth(env, req, '/admin/me') as { admin?: { role?: string } };
  if (admin?.role !== 'super') throw new HttpError(403, 'Moderator ruxsati kerak');
}

async function liveToken''')
p=root/'server/src/voiceRooms.ts'
s=p.read_text(encoding='utf-8').replace('const me = await requireUser(req, env);','const me = await requireVoiceUser(req, env);')
s=s.replace('  requireSuper(await requireAdmin(req, env));\n  const','  await requireVoiceModerator(req, env);\n  const')
p.write_text(s,encoding='utf-8')
change('src/lib/api.ts','timeoutMs?: number };','timeoutMs?: number; baseUrl?: string };')
change('src/lib/api.ts','timeoutMs = TIMEOUT_MS }: Opts','timeoutMs = TIMEOUT_MS, baseUrl = API }: Opts')
change('src/lib/api.ts',"  if (!API) throw new Error('Server sozlanmagan');\n  const headers: Record<string, string> = {};\n  if (body", "  if (!baseUrl) throw new Error('Server sozlanmagan');\n  const headers: Record<string, string> = {};\n  if (body")
change('src/lib/api.ts','await request(`${API}${path}`, { method','await request(`${baseUrl}${path}`, { method')
change('src/lib/api.ts','/** Low-level GET', '''/** Voice runs on a separate listener; the primary API remains the identity provider. */
export function voiceApi<T>(path: string, opts: Opts = {}): Promise<T> {
  const url = process.env.EXPO_PUBLIC_VOICE_API_URL?.replace(/\\/+$/, '')
    ?? (API === 'https://zehnup.techinfo.uz' ? 'https://zehnup.techinfo.uz:8443' : API);
  return api<T>(path, { ...opts, baseUrl: url });
}

/** Low-level GET''') if False else None
p=root/'src/lib/api.ts'
s=p.read_text(encoding='utf-8')
i=s.index('/**\n * Low-level GET')
s=s[:i]+'''/** Voice runs on a separate listener; the primary API remains the identity provider. */
export function voiceApi<T>(path: string, opts: Opts = {}): Promise<T> {
  const url = process.env.EXPO_PUBLIC_VOICE_API_URL?.replace(/\\/+$/, '')
    ?? (API === 'https://zehnup.techinfo.uz' ? 'https://zehnup.techinfo.uz:8443' : API);
  return api<T>(path, { ...opts, baseUrl: url });
}

'''+s[i:]
p.write_text(s,encoding='utf-8')
p=root/'src/app/voice-rooms.tsx'
s=p.read_text(encoding='utf-8').replace('{ api, LEGAL_URLS }','{ LEGAL_URLS, voiceApi }').replace('api<','voiceApi<').replace('await api(','await voiceApi(')
p.write_text(s,encoding='utf-8')
change('src/lib/voiceConnection.ts',"{ api } from '@/lib/api'","{ voiceApi } from '@/lib/api'")
change('src/lib/voiceConnection.ts',"api<Blocks>('/voice/blocks')","voiceApi<Blocks>('/voice/blocks')")
shutil.copyfile(Path(__file__).parent/'sidecar.ts',root/'server/deploy/voice-sidecar.ts')
