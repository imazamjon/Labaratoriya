import sys
from pathlib import Path
root=Path(sys.argv[1])
p=root/'src/lib/voiceConnection.ts'
s=p.read_text(encoding='utf-8')
start=s.index('      if (room.state !== ConnectionState.Connected) return;')
end=s.index('    const onTrack',start)
s=s[:start]+'''    };
    const subscriptions = () => applySubscriptions(room, blocked.current);
    const participantsChanged = () => { sync(); subscriptions(); };
'''+s[end:]
s=s.replace(".on(RoomEvent.Connected, sync).on(RoomEvent.Reconnected, sync)",".on(RoomEvent.Connected, participantsChanged).on(RoomEvent.Reconnected, participantsChanged)")
s=s.replace(".on(RoomEvent.ParticipantConnected, sync).on(RoomEvent.ParticipantDisconnected, sync)",".on(RoomEvent.ParticipantConnected, participantsChanged).on(RoomEvent.ParticipantDisconnected, participantsChanged)")
s=s.replace(".on(RoomEvent.TrackPublished, sync)",".on(RoomEvent.TrackPublished, subscriptions)")
s=s.replace("        else sync();","        else participantsChanged();")
s=s.replace("        setBlocksState(next);\n        sync();","        setBlocksState(next);")
start=s.index('  useEffect(() => {\n    if (room.state')
end=s.index('  async function toggleMicrophone',start)
s=s[:start]+'''  useEffect(() => {
    applySubscriptions(room, blocks);
  }, [blocks, room]);

'''+s[end:]
insert=s.index('export function useVoiceConnection')
s=s[:insert]+'''function applySubscriptions(room: Room, blocks: Blocks) {
  if (room.state !== ConnectionState.Connected) return;
  const excluded = new Set(blocks.excluded);
  room.localParticipant.setTrackSubscriptionPermissions(false, [...room.remoteParticipants.values()]
    .filter((person) => !excluded.has(person.identity))
    .map((person) => ({ participantIdentity: person.identity, allowAll: true })));
  for (const person of room.remoteParticipants.values()) {
    for (const publication of person.audioTrackPublications.values()) {
      const allowed = !excluded.has(person.identity);
      if (publication.isDesired !== allowed) publication.setSubscribed(allowed);
    }
  }
}

'''+s[insert:]
p.write_text(s,encoding='utf-8')

p=root/'src/app/voice-rooms.tsx'
s=p.read_text(encoding='utf-8').replace('  const attempt = useRef(0);','  const attempt = useRef({ id: 0 }).current;').replace('attempt.current','attempt.id').replace('attempt.id++; };\n  }, []);','attempt.id++; };\n  }, [attempt]);')
p.write_text(s,encoding='utf-8')

p=root/'docs/VOICE-ROOMS.md'
p.write_text("""# Inglizcha ovozli xonalar

Xonalar bosh sahifadagi **Inglizcha suhbat xonalari** orqali ochiladi. Har bir qatnashuvchi ZehnUp hisobiga kiradi va suhbat qoidalarini tasdiqlaydi. Mikrofon avval o‘chiq. Xona ovoz oqimini yozib olmaydi.

## Sinovga tayyorlash

1. VPS relizini amaldagi relizning SQL fayli bilan `node deploy/build-vps.mjs --prev <old-sql.json>` orqali yig‘ing. `0007_voice_rooms.sql` bloklar va shikoyatlar jadvallarini yaratadi.
2. Backendga TLS ishlaydigan LiveKit manzili (`LIVEKIT_URL`), `LIVEKIT_API_KEY` va `LIVEKIT_API_SECRET` qiymatlarini bering. Kalitlarni ilovaga joylamang. Moderatsiya tayyor bo‘lgachgina `VOICE_ROOMS_ENABLED=1` bilan kirishni yoqing.
3. Brauzerda HTTPS yoki localhost ishlating. Telefon uchun Expo Go o‘rniga LiveKit modullari bor development build ishlating. Ikki alohida ZehnUp hisobi orqali bir xonada ikki tomonlama ovoz, mikrofon ruxsati, mikrofonni o‘chirish, xonadan chiqish, bloklash va shikoyatni tekshiring.

## Moderatsiya

Super-admin `GET /admin/voice/reports` orqali navbatni ko‘radi. `POST /admin/voice/reports/<id>/resolve` so‘roviga `{"suspend":false}` berilsa shikoyat yopiladi. `{"suspend":true}` foydalanuvchining xonalarga kirishini to‘xtatadi va joriy ovozli sessiyasini uzadi. Moderatsiya navbatiga mas’ul kishi tayinlangandan keyin foydalanuvchilarga funksiyani oching. Play Console kontent reytingi, Data safety va foydalanish shartlarini relizga moslang.
""",encoding='utf-8')
