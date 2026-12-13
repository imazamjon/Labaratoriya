import sys
from pathlib import Path
root=Path(sys.argv[1])
def change(file,old,new):
 p=root/file
 s=p.read_text(encoding='utf-8')
 assert s.count(old)==1,(file,old)
 p.write_text(s.replace(old,new),encoding='utf-8')
change('server/src/types.ts','  LIVEKIT_URL?: string;','  LIVEKIT_URL?: string;\n  LIVEKIT_ADMIN_URL?: string;')
change('server/deploy/vps.mjs',"'LIVEKIT_URL', 'LIVEKIT_API_KEY'","'LIVEKIT_URL', 'LIVEKIT_ADMIN_URL', 'LIVEKIT_API_KEY'")
change('server/src/voiceRooms.ts',"""      const host = new URL(roomUrl(env)!);
      host.protocol = 'https:';
      host.pathname = '/twirp/livekit.RoomService/RemoveParticipant';""","""      const host = new URL(env.LIVEKIT_ADMIN_URL || roomUrl(env)!);
      if (host.protocol === 'wss:') host.protocol = 'https:';
      host.pathname = host.pathname.replace(/\\/$/, '') + '/twirp/livekit.RoomService/RemoveParticipant';""")
change('docs/VOICE-ROOMS.md','## Moderatsiya','''## VPS’da obunasiz ishga tushirish

LiveKit’ning ochiq kodli serverini mavjud VPS’da ishlating. Nginx WebSocket signalini HTTPS orqali uzatadi. LiveKit signal porti loopback’da qoladi, WebRTC uchun esa `7881/TCP` va `7882/UDP` zarur. Moderatsiya so‘rovlari uchun `LIVEKIT_ADMIN_URL=http://127.0.0.1:7880` ishlating. Ovozli xonalar uchun VPS resurslari va trafik sarfi kuzatiladi.

## Moderatsiya''')
