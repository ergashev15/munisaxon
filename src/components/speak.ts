import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import * as Speech from 'expo-speech';
import { speechAudio } from '@/data/speech-audio';

const effects = {
  correct: require('../../assets/audio/ui/correct.wav') as number,
  wrong: require('../../assets/audio/ui/wrong.wav') as number,
  finish: require('../../assets/audio/ui/finish.wav') as number,
};

/**
 * Without this a phone switches its sound off a tenth of a second after every pause. The next word,
 * which starts right after that pause, was then often silent until the listen button was pressed.
 */
const newPlayer = () => createAudioPlayer(null, { keepAudioSessionActive: true });

let voice: AudioPlayer | null = null;
let effect: AudioPlayer | null = null;
/** Every new request or stop raises this number, which cancels the lines still waiting to be read. */
let turn = 0;

function playLine(text: string, rate: number, onEnd: () => void) {
  const source = speechAudio[text];
  if (source) {
    try {
      const player = voice ?? newPlayer();
      voice = player;
      player.replace(source);
      player.setPlaybackRate(rate);
      const listener = player.addListener('playbackStatusUpdate', (status) => {
        if (!status.didJustFinish) return;
        listener.remove();
        onEnd();
      });
      player.play();
      return;
    } catch {
      // Fall through to the voice of the device.
    }
  }
  Speech.speak(text, { language: 'en-US', rate: 0.8 * rate, volume: 1, onDone: onEnd });
}

/** Reads English text aloud. A list is read line by line. */
export function speak(text: string | string[], { slow = false } = {}) {
  const lines = typeof text === 'string' ? [text] : text;
  const current = ++turn;
  const read = (index: number) => {
    if (current !== turn || index >= lines.length) return;
    playLine(lines[index], slow ? 0.65 : 1, () => read(index + 1));
  };
  void Speech.stop();
  if (process.env.EXPO_OS === 'web') { read(0); return; }
  void setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true }).catch(() => {}).then(() => read(0));
}

export function stopSpeaking() {
  turn++;
  void Speech.stop();
  try { voice?.pause(); } catch { /* The player may already be released. */ }
}

export function playEffect(name: keyof typeof effects) {
  try {
    effect ??= newPlayer();
    effect.volume = 0.5;
    effect.replace(effects[name]);
    effect.play();
  } catch { /* A missing effect must never stop a lesson. */ }
}
