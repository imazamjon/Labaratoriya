import sys, shutil
from pathlib import Path
root=Path(sys.argv[1])
def change(file,old,new):
 p=root/file
 s=p.read_text(encoding='utf-8')
 assert s.count(old)==1,(file,old)
 p.write_text(s.replace(old,new),encoding='utf-8')
p=root/'src/lib/api.ts'; s=p.read_text(encoding='utf-8'); old='await request('+chr(96)+chr(36)+'{API}'; new='await request('+chr(96)+chr(36)+'{baseUrl}'; assert old in s; p.write_text(s.replace(old,new,1), encoding='utf-8')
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
