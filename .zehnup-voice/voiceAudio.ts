import type { RemoteTrack, Room } from 'livekit-client';

export async function beginVoiceAudio() {}
export async function endVoiceAudio() {}
export async function requestVoiceMicrophone() { return true; }
export function attachVoiceTrack(track: RemoteTrack) {
  const element = track.attach();
  element.style.display = 'none';
  document.body.append(element);
}
export function detachVoiceTrack(track: RemoteTrack) {
  track.detach().forEach((element) => element.remove());
}
export const enableVoicePlayback = (room: Room) => room.startAudio();
