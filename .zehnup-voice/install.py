import json, shutil, sys
from pathlib import Path
root=Path(sys.argv[1])
staging=Path(__file__).parent
updates={}
def edit(path,old,new):
 p=root/path
 s=updates.get(p)
 if s is None: s=p.read_text(encoding='utf-8')
 assert s.count(old)==1,(path,old)
 updates[p]=s.replace(old,new)

edit('server/src/types.ts','  ESKIZ_EMAIL?: string;','  LIVEKIT_URL?: string;\n  LIVEKIT_API_KEY?: string;\n  LIVEKIT_API_SECRET?: string;\n  VOICE_ROOMS_ENABLED?: string;\n  ESKIZ_EMAIL?: string;')
edit('server/deploy/vps.mjs',"  'FIREBASE_PROJECT_ID',","  'FIREBASE_PROJECT_ID',\n  'LIVEKIT_URL', 'LIVEKIT_API_KEY', 'LIVEKIT_API_SECRET', 'VOICE_ROOMS_ENABLED',")
edit('server/src/index.ts',"import { Router }","import { joinVoiceRoom, listVoiceReports, putVoiceBlock, reportVoiceUser, resolveVoiceReport, voiceBlocks, voiceStatus } from './voiceRooms';\nimport { Router }")
edit('server/src/index.ts',"  // battles\n","""  .on('GET', '/voice/status', voiceStatus)
  .on('GET', '/voice/blocks', voiceBlocks)
  .on('PUT', '/voice/blocks/:user', putVoiceBlock)
  .on('DELETE', '/voice/blocks/:user', putVoiceBlock)
  .on('POST', '/voice/rooms/:id/join', joinVoiceRoom)
  .on('POST', '/voice/rooms/:id/reports', reportVoiceUser)
  // battles
""")
edit('server/src/index.ts',"  .on('GET', '/admin/me', adminMe)","  .on('GET', '/admin/me', adminMe)\n  .on('GET', '/admin/voice/reports', listVoiceReports)\n  .on('POST', '/admin/voice/reports/:id/resolve', resolveVoiceReport)")
edit('src/app/(tabs)/home.tsx','        {/* ---------- stages ---------- */}','''        <Card style={s.voiceEntry} onPress={() => router.push('/voice-rooms')}>
          <View style={[s.voiceIcon, { backgroundColor: theme.pl }]}>
            <Icon name="headphones" size={23} color={theme.p} />
          </View>
          <View style={s.flex}>
            <Text style={s.stT}>Inglizcha suhbat xonalari</Text>
            <Text style={s.stM}>Darajangizga mos xonada gaplashing</Text>
          </View>
          <Icon name="chevronRight" color={c.faint} />
        </Card>

        {/* ---------- stages ---------- */}''')
edit('src/app/(tabs)/home.tsx','  sec: {', '''  voiceEntry: { marginTop: 12, marginHorizontal: 22, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 1, borderColor: c.line },
  voiceIcon: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },

  sec: {''')
edit('server/public/terms/index.html','<h2 id="dokonlar">','''<h2>Ovozli suhbat xonalari</h2>
<p>Ovozli xonalar inglizcha mashq uchun. Haqorat, tahdid, kamsitish, jinsiy mazmundagi gaplar, spam va boshqa odamlarning shaxsiy ma’lumotlarini ruxsatsiz tarqatish taqiqlanadi. Ishtirokchini ilovada bloklashingiz yoki shikoyat yuborishingiz mumkin. Qoidani buzgan foydalanuvchining xonalarga kirishi cheklanishi mumkin.</p>
<h2 id="dokonlar">''')
edit('server/public/privacy/index.html','<h2 id="', '<h2 id="') if False else None
edit('server/public/privacy/index.html','  <li><b>Eskiz.uz</b>', '''  <li><b>LiveKit</b> — ovozli xonaga kirsangiz, xonadagi ismingiz va hisob identifikatoringiz ulanishni ta’minlash uchun ishlatiladi. Mikrofonni yoqsangiz, ovozingiz xonadagi ishtirokchilarga jonli uzatiladi. ZehnUp ovoz yozuvini saqlamaydi. Shikoyat yuborsangiz, sabab matni, xona va ishtirokchilar identifikatorlari moderatorlar uchun saqlanadi.</li>
  <li><b>Eskiz.uz</b>''')
cfg=root/'app.json'
data=json.loads(cfg.read_text(encoding='utf-8-sig'))
expo=data['expo']
android=expo['android']
android['blockedPermissions'].remove('android.permission.RECORD_AUDIO')
if 'android.permission.RECORD_AUDIO' not in android['permissions']: android['permissions'].append('android.permission.RECORD_AUDIO')
for ix, plugin in enumerate(expo['plugins']):
 if plugin=='@config-plugins/react-native-webrtc':
  expo['plugins'][ix]=[plugin,{'microphonePermission':'ZehnUp ovozli xonada suhbatlashish uchun mikrofoningizdan foydalanadi.'}]
for name, dest in {
 'voiceRoomsData.ts':'src/data/voiceRooms.ts',
 '0007_voice_rooms.sql':'server/migrations/0007_voice_rooms.sql',
 'voiceRoomsServer.ts':'server/src/voiceRooms.ts',
 'voiceAudio.ts':'src/lib/voiceAudio.ts',
 'voiceAudio.native.ts':'src/lib/voiceAudio.native.ts',
 'voiceConnection.ts':'src/lib/voiceConnection.ts',
 'voice-rooms.tsx':'src/app/voice-rooms.tsx',
}.items():
 dest=root/dest
 txt=(staging/name).read_text(encoding='utf-8').replace('variant="outline"','variant="ghost"')
 updates[dest]=txt
updates[cfg]=json.dumps(data,ensure_ascii=False,indent=2)+'\n'
for p,txt in updates.items(): p.write_text(txt,encoding='utf-8')
