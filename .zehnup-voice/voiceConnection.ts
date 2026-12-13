import { ConnectionState, Room, RoomEvent, Track, type RemoteTrack } from 'livekit-client';
import { useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { api } from '@/lib/api';
import { attachVoiceTrack, beginVoiceAudio, detachVoiceTrack, endVoiceAudio, requestVoiceMicrophone } from '@/lib/voiceAudio';

export type VoiceTicket = { token: string; url: string };
export type Blocks = { mine: string[]; excluded: string[] };
export type VoicePerson = { id: string; name: string; speaking: boolean; local: boolean };
export const getVoiceBlocks = () => api<Blocks>('/voice/blocks');

export function useVoiceConnection(ticket: VoiceTicket, initial: Blocks, onLeave: () => void) {
  const [room] = useState(() => new Room());
  const [members, setMembers] = useState<VoicePerson[]>([]);
  const [blocks, setBlocksState] = useState(initial);
  const blocked = useRef(initial);
  const [state, setState] = useState(ConnectionState.Connecting);
  const [microphone, setMicrophone] = useState(false);
  const [needsAudio, setNeedsAudio] = useState(false);
  const [error, setError] = useState('');
  const busy = useRef(false);
  const active = useRef(true);

  function setBlocks(next: Blocks) {
    blocked.current = next;
    setBlocksState(next);
  }

  useEffect(() => {
    let alive = true;
    active.current = true;
    let audioStarted = false;
    let ended = false;
    const audio = new Set<RemoteTrack>();
    const sync = () => {
      if (!alive) return;
      setMicrophone(room.localParticipant.isMicrophoneEnabled);
      setNeedsAudio(!room.canPlaybackAudio);
      setMembers([room.localParticipant, ...room.remoteParticipants.values()].map((person) => ({
        id: person.identity, name: person.name || 'Ishtirokchi', speaking: person.isSpeaking, local: person === room.localParticipant,
      })));
      if (room.state !== ConnectionState.Connected) return;
      const excluded = new Set(blocked.current.excluded);
      room.localParticipant.setTrackSubscriptionPermissions(false, [...room.remoteParticipants.values()]
        .filter((person) => !excluded.has(person.identity))
        .map((person) => ({ participantIdentity: person.identity, allowAll: true })));
      for (const person of room.remoteParticipants.values()) {
        for (const publication of person.audioTrackPublications.values()) {
          const allowed = !excluded.has(person.identity);
          if (publication.isDesired !== allowed) publication.setSubscribed(allowed);
        }
      }
    };
    const onTrack = (track: RemoteTrack, _publication: unknown, person: { identity: string }) => {
      if (!alive || track.kind !== Track.Kind.Audio || blocked.current.excluded.includes(person.identity) || audio.has(track)) return;
      attachVoiceTrack(track);
      audio.add(track);
    };
    const removeTrack = (track: RemoteTrack) => {
      if (audio.delete(track)) detachVoiceTrack(track);
    };
    const disconnect = () => {
      if (!alive) return;
      ended = true;
      setError('Ovozli aloqa uzildi. Xonaga qayta kiring.');
      setState(ConnectionState.Disconnected);
      setMicrophone(false);
      for (const track of audio) removeTrack(track);
    };
    room.on(RoomEvent.ConnectionStateChanged, setState)
      .on(RoomEvent.Connected, sync).on(RoomEvent.Reconnected, sync)
      .on(RoomEvent.ParticipantConnected, sync).on(RoomEvent.ParticipantDisconnected, sync)
      .on(RoomEvent.ActiveSpeakersChanged, sync)
      .on(RoomEvent.LocalTrackPublished, sync).on(RoomEvent.LocalTrackUnpublished, sync)
      .on(RoomEvent.TrackMuted, sync).on(RoomEvent.TrackUnmuted, sync)
      .on(RoomEvent.TrackPublished, sync).on(RoomEvent.AudioPlaybackStatusChanged, sync)
      .on(RoomEvent.TrackSubscribed, onTrack).on(RoomEvent.TrackUnsubscribed, removeTrack)
      .on(RoomEvent.Disconnected, disconnect);

    const start = async () => {
      try {
        await beginVoiceAudio();
        audioStarted = true;
        if (!alive) { await endVoiceAudio(); return; }
        await room.connect(ticket.url, ticket.token, { autoSubscribe: false });
        if (!alive) await room.disconnect();
        else sync();
      } catch {
        if (alive) {
          setError('Xonaga ulanib bo‘lmadi. Internetni tekshirib, qayta kiring.');
          setState(ConnectionState.Disconnected);
        }
      }
    };
    void start();
    // Refresh block state in both directions while the room is open.
    const timer = setInterval(() => {
      if (ended || room.state !== ConnectionState.Connected) return;
      void getVoiceBlocks().then((next) => {
        if (!alive) return;
        blocked.current = next;
        setBlocksState(next);
        sync();
      }).catch(() => {});
    }, 8000);
    const appState = AppState.addEventListener('change', (next) => {
      if (next === 'background' && room.state === ConnectionState.Connected) {
        void room.localParticipant.setMicrophoneEnabled(false).then(sync).catch(() => { void room.disconnect(); });
      }
    });
    return () => {
      alive = false;
      active.current = false;
      clearInterval(timer);
      appState.remove();
      room.removeAllListeners();
      for (const track of audio) removeTrack(track);
      void room.disconnect().catch(() => {}).finally(() => { if (audioStarted) void endVoiceAudio().catch(() => {}); });
    };
  }, [room, ticket]);

  useEffect(() => {
    if (room.state !== ConnectionState.Connected) return;
    const excluded = new Set(blocks.excluded);
    room.localParticipant.setTrackSubscriptionPermissions(false, [...room.remoteParticipants.values()]
      .filter((person) => !excluded.has(person.identity))
      .map((person) => ({ participantIdentity: person.identity, allowAll: true })));
    for (const person of room.remoteParticipants.values()) {
      for (const publication of person.audioTrackPublications.values()) {
        if (excluded.has(person.identity) && publication.track) detachVoiceTrack(publication.track);
        publication.setSubscribed(!excluded.has(person.identity));
      }
    }
  }, [blocks, room]);

  async function toggleMicrophone() {
    if (busy.current || room.state !== ConnectionState.Connected) return;
    busy.current = true;
    try {
      const enable = !room.localParticipant.isMicrophoneEnabled;
      if (enable && !await requestVoiceMicrophone()) {
        setError('Gapirish uchun telefon sozlamalarida mikrofon ruxsatini yoqing.');
        return;
      }
      if (!active.current || room.state !== ConnectionState.Connected || AppState.currentState === 'background') return;
      await room.localParticipant.setMicrophoneEnabled(enable);
      if (!active.current || room.state !== ConnectionState.Connected || AppState.currentState === 'background') {
        await room.localParticipant.setMicrophoneEnabled(false);
        return;
      }
      setMicrophone(room.localParticipant.isMicrophoneEnabled);
      setError('');
    } catch {
      setError('Mikrofon ochilmadi. Ruxsat va qurilmani tekshiring.');
    } finally {
      busy.current = false;
    }
  }

  const leave = () => {
    void room.disconnect().catch(() => {});
    onLeave();
  };
  return { room, state, members, blocks, setBlocks, microphone, needsAudio, toggleMicrophone, error, leave };
}
