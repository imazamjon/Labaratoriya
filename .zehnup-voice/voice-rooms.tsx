import { router } from 'expo-router';
import { ConnectionState } from 'livekit-client';
import { useEffect, useRef, useState } from 'react';
import { Linking, Modal, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/Icon';
import { Btn, Card, Chip, IconBtn } from '@/components/ui';
import { VOICE_ROOMS } from '@/data/voiceRooms';
import { api, LEGAL_URLS } from '@/lib/api';
import { enableVoicePlayback } from '@/lib/voiceAudio';
import { getVoiceBlocks, useVoiceConnection, type Blocks, type VoiceTicket } from '@/lib/voiceConnection';
import { useSocial } from '@/store/Social';
import { makeStyles, useColors } from '@/store/Theme';
import { F } from '@/theme';

type Topic = (typeof VOICE_ROOMS)[number];
const message = (error: unknown) => error instanceof Error ? error.message : 'Qayta urinib ko‘ring';

export default function VoiceRoomsScreen() {
  const s = useS();
  const c = useColors();
  const insets = useSafeAreaInsets();
  const { uid, signedIn, me, mode } = useSocial();
  const [available, setAvailable] = useState<boolean | null>(null);
  const [selected, setSelected] = useState<Topic | null>(null);
  const [accepted, setAccepted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [session, setSession] = useState<{ topic: Topic; ticket: VoiceTicket; blocks: Blocks; uid: string } | null>(null);
  const attempt = useRef(0);
  useEffect(() => {
    let alive = true;
    api<{ available: boolean }>('/voice/status', { auth: false }).then((data) => {
      if (alive) setAvailable(data.available);
    }).catch(() => { if (alive) setAvailable(false); });
    return () => { alive = false; attempt.current++; };
  }, []);

  const close = () => {
    attempt.current++;
    setBusy(false);
    setSelected(null);
    setSession(null);
  };

  async function join() {
    if (!selected || !accepted || !available || busy || !uid || !me?.name) return;
    const id = ++attempt.current;
    setBusy(true);
    setError('');
    try {
      const [blocks, ticket] = await Promise.all([
        getVoiceBlocks(),
        api<VoiceTicket>('/voice/rooms/' + selected.id + '/join', { method: 'POST', body: { acceptRules: true } }),
      ]);
      if (attempt.current === id) setSession({ topic: selected, ticket, blocks, uid });
    } catch (e) {
      if (attempt.current === id) setError(message(e));
    } finally {
      if (attempt.current === id) setBusy(false);
    }
  }

  return <View style={s.screen}>
    <ScrollView contentContainerStyle={[s.container, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 }]}>
      <View style={s.header}>
        <IconBtn name="chevronLeft" onPress={() => router.canGoBack() ? router.back() : router.replace('/home')} />
        <Text accessibilityRole="header" style={s.title}>Inglizcha suhbat</Text>
      </View>
      {VOICE_ROOMS.map((topic) => <Card key={topic.id} style={s.topic} onPress={() => { setSelected(topic); setAccepted(false); setError(''); }}>
        <View style={s.iconTile}><Icon name="headphones" size={23} color={c.blue} /></View>
        <View style={s.flex}><Text style={s.cardTitle}>{topic.title}</Text><Text style={s.body}>{topic.topic}</Text></View>
        <Chip label={topic.level} tone="primary" />
      </Card>)}
    </ScrollView>
    <Modal visible={!!selected} animationType="slide" presentationStyle="pageSheet" onRequestClose={close}>
      <View style={s.screen}>
        {selected ? <ScrollView contentContainerStyle={[s.container, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 28 }]} keyboardShouldPersistTaps="handled">
          <View style={s.header}>
            <IconBtn name="close" onPress={close} />
            <Text accessibilityRole="header" style={s.title}>{selected.title}</Text>
          </View>
          <Card style={s.prompt}><Text style={s.body}>Suhbat uchun savol</Text><Text style={s.cardTitle}>{selected.prompt}</Text></Card>
          {session && session.uid === uid && signedIn ? <ActiveRoom session={session} onLeave={close} /> :
            available !== true ? <Text style={s.body}>{available === null ? 'Xona tekshirilmoqda…' : 'Ovozli aloqa hali sozlanmagan'}</Text> :
            !signedIn || mode !== 'online' ? <Btn title="Hisobga kirish" onPress={() => { close(); router.push('/auth/email'); }} /> :
            !me?.name ? <Btn title="Profilga ism kiritish" onPress={() => { close(); router.push('/auth/profile'); }} /> :
            <>
              <Text style={s.body}>Inglizcha suhbatlashing. Haqorat, tahdid, kamsitish va shaxsiy ma’lumotlarni tarqatish taqiqlanadi. Mikrofonga ruxsat faqat uni yoqqaningizda so‘raladi.</Text>
              {LEGAL_URLS ? <Pressable accessibilityRole="link" style={s.textButton} onPress={() => void Linking.openURL(LEGAL_URLS!.terms).catch(() => setError('Shartlar sahifasi ochilmadi'))}>
                <Text style={s.action}>Foydalanish shartlari</Text>
              </Pressable> : null}
              <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: accepted }} onPress={() => setAccepted(!accepted)} style={s.rules}>
                <View style={[s.box, accepted && s.checked]}>{accepted ? <Icon name="check" size={14} color={c.white} /> : null}</View>
                <Text style={s.body}>Suhbat qoidalariga roziman</Text>
              </Pressable>
              {error ? <Text accessibilityRole="alert" style={s.error}>{error}</Text> : null}
              <Btn title={busy ? 'Ulanmoqda…' : 'Xonaga kirish'} disabled={!accepted || busy} onPress={() => void join()} />
            </>}
        </ScrollView> : null}
      </View>
    </Modal>
  </View>;
}

function ActiveRoom({ session, onLeave }: { session: { topic: Topic; ticket: VoiceTicket; blocks: Blocks }; onLeave: () => void }) {
  const s = useS();
  const c = useColors();
  const voice = useVoiceConnection(session.ticket, session.blocks, onLeave);
  const [report, setReport] = useState<string | null>(null);
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const connected = voice.state === ConnectionState.Connected;
  const { blocks, setBlocks } = voice;

  async function block(id: string) {
    if (busy) return;
    const undo = blocks.mine.includes(id);
    setBusy(true);
    setNotice('');
    try {
      await api('/voice/blocks/' + encodeURIComponent(id), { method: undo ? 'DELETE' : 'PUT' });
      if (!undo) setBlocks({ mine: [...blocks.mine, id], excluded: [...new Set([...blocks.excluded, id])] });
      setBlocks(await getVoiceBlocks());
    } catch (e) {
      setNotice(message(e));
    } finally {
      setBusy(false);
    }
  }

  async function sendReport() {
    if (!report || reason.trim().length < 3 || busy) return;
    setBusy(true);
    try {
      await api('/voice/rooms/' + session.topic.id + '/reports', { method: 'POST', body: { userId: report, reason } });
      setReport(null);
      setReason('');
      setNotice('Shikoyat yuborildi');
    } catch (e) {
      setNotice(message(e));
    } finally {
      setBusy(false);
    }
  }

  return <>
    <View style={s.controls}>
      <Btn title={voice.microphone ? 'Mikrofonni o‘chirish' : 'Mikrofonni yoqish'} disabled={!connected} onPress={() => void voice.toggleMicrophone()} />
      <Btn title="Xonadan chiqish" variant="outline" onPress={voice.leave} />
    </View>
    {connected && voice.needsAudio ? <Btn title="Ovozni eshitish" variant="outline" onPress={() => void enableVoicePlayback(voice.room).catch((e) => setNotice(message(e)))} /> : null}
    {voice.error ? <Text accessibilityRole="alert" style={s.error}>{voice.error}</Text> :
      <Text style={s.body}>{connected ? voice.members.length + ' ta ishtirokchi' : 'Ovozli aloqa ulanmoqda…'}</Text>}
    {voice.members.map((member) => <Card key={member.id} style={s.person}>
      <View style={s.header}>
        <Icon name={member.speaking && !blocks.excluded.includes(member.id) ? 'volume' : 'users'} color={c.blue} />
        <Text style={[s.cardTitle, s.flex]} numberOfLines={1}>{member.name}{member.local ? ' (siz)' : ''}</Text>
      </View>
      {!member.local ? <View style={s.actions}>
        <Pressable accessibilityRole="button" style={s.textButton} disabled={busy || blocks.excluded.includes(member.id) && !blocks.mine.includes(member.id)} onPress={() => void block(member.id)}>
          <Text style={s.action}>{blocks.mine.includes(member.id) ? 'Blokdan chiqarish' : blocks.excluded.includes(member.id) ? 'Aloqa cheklangan' : 'Bloklash'}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={() => { setReport(member.id); setReason(''); setNotice(''); }} style={s.textButton}>
          <Text style={s.action}>Shikoyat</Text>
        </Pressable>
      </View> : null}
    </Card>)}
    {report ? <Card style={s.prompt}>
      <Text style={s.cardTitle}>Shikoyat sababi</Text>
      <TextInput accessibilityLabel="Shikoyat sababi" multiline maxLength={300} value={reason} onChangeText={setReason} style={s.input} />
      <Btn title="Yuborish" disabled={busy || reason.trim().length < 3} onPress={() => void sendReport()} />
      <Btn title="Bekor qilish" disabled={busy} variant="outline" onPress={() => setReport(null)} />
    </Card> : null}
    {notice ? <Text accessibilityRole="alert" style={s.body}>{notice}</Text> : null}
  </>;
}

const useS = makeStyles((c) => ({
  screen: { flex: 1, backgroundColor: c.bg },
  container: { width: '100%', alignSelf: 'center', maxWidth: 620, paddingHorizontal: 20, gap: 12 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  title: { flex: 1, fontFamily: F.h9, fontSize: 26, color: c.ink },
  topic: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 13, borderWidth: 1, borderColor: c.line },
  iconTile: { height: 46, width: 46, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: c.surface2 },
  flex: { flex: 1, minWidth: 0 },
  cardTitle: { fontFamily: F.h8, fontSize: 17, color: c.ink },
  prompt: { padding: 15, gap: 8, borderWidth: 1, borderColor: c.line },
  body: { color: c.muted, fontFamily: F.r5, fontSize: 13, lineHeight: 20 },
  rules: { flexDirection: 'row', alignItems: 'center', minHeight: 44, gap: 9 },
  box: { width: 24, height: 24, borderWidth: 1, borderColor: c.faint, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  checked: { backgroundColor: c.blue, borderColor: c.blue },
  controls: { gap: 8 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 14 },
  textButton: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },
  action: { color: c.blue, fontFamily: F.r7, fontSize: 13 },
  person: { paddingHorizontal: 14, paddingVertical: 10, borderWidth: 1, borderColor: c.line },
  error: { fontFamily: F.r6, color: c.badText },
  input: { borderWidth: 1, borderColor: c.line, borderRadius: 12, color: c.ink, minHeight: 70, padding: 10, textAlignVertical: 'top' },
}));
