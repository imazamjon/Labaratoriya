export const VOICE_ROOMS = [
  { id: 'first-steps', title: 'First Steps', level: 'A1–A2', topic: 'Tanishuv va kundalik hayot', prompt: 'What do you like to do on weekends?' },
  { id: 'everyday-english', title: 'Everyday English', level: 'B1', topic: 'Sayohat, ish va qiziqishlar', prompt: 'Which city would you like to visit, and why?' },
  { id: 'open-conversation', title: 'Open Conversation', level: 'B2+', topic: 'Erkin fikr almashish', prompt: 'What is one skill everyone should learn?' },
] as const;

export function findVoiceRoom(id: string | undefined) {
  return VOICE_ROOMS.find((room) => room.id === id);
}
