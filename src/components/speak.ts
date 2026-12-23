import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import * as Speech from 'expo-speech';
import { speechAudio } from '@/data/speech-audio';

let pronunciationPlayer: AudioPlayer | null = null;

function playRecordedWord(text: string) {
  const source = speechAudio[text];
  if (!source) return false;
  try {
    if (!pronunciationPlayer) pronunciationPlayer = createAudioPlayer(null);
    pronunciationPlayer.pause();
    pronunciationPlayer.volume = 1;
    pronunciationPlayer.replace(source);
    pronunciationPlayer.play();
    return true;
  } catch {
    return false;
  }
}

export function speakClearly(text: string, rate = 0.82) {
  const options = { language: 'en-US', rate, volume: 1 };
  if (process.env.EXPO_OS === 'web') {
    void Speech.stop();
    if (playRecordedWord(text)) return;
    Speech.speak(text, options);
    return;
  }
  void Promise.all([
    Speech.stop(),
    setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true }),
  ]).catch(() => {}).then(() => {
    if (!playRecordedWord(text)) Speech.speak(text, options);
  });
}
