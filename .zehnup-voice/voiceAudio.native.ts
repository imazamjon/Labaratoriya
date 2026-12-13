import { AudioSession, registerGlobals } from '@livekit/react-native';
import type { RemoteTrack, Room } from 'livekit-client';
import { PermissionsAndroid, Platform } from 'react-native';

let initialized = false;
export async function beginVoiceAudio() {
  if (!initialized) {
    registerGlobals();
    initialized = true;
  }
  if (Platform.OS === 'android') await AudioSession.startAudioSession();
}
export async function endVoiceAudio() {
  if (Platform.OS === 'android') await AudioSession.stopAudioSession();
}
export async function requestVoiceMicrophone() {
  if (Platform.OS !== 'android') return true;
  return await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.RECORD_AUDIO) === PermissionsAndroid.RESULTS.GRANTED;
}
export function attachVoiceTrack(_track: RemoteTrack) {}
export function detachVoiceTrack(_track: RemoteTrack) {}
export async function enableVoicePlayback(_room: Room) {}
