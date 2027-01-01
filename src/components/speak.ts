import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import * as Speech from 'expo-speech';
import { useSyncExternalStore } from 'react';
import { speechAudio } from '@/data/speech-audio';
import { wordTimes } from '@/data/word-times';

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

/** The word that is heard now, for the lines that show it. */
let heard: { text: string; word: number } | null = null;
let follower: ReturnType<typeof setInterval> | undefined;
const watchers = new Set<() => void>();
function hear(next: typeof heard) {
  if (heard?.text === next?.text && heard?.word === next?.word) return;
  heard = next;
  watchers.forEach((watcher) => watcher());
}
function unfollow() {
  clearInterval(follower);
  hear(null);
}

/** Moves the mark along while a line is read. */
function follow(text: string, player: AudioPlayer, rate: number) {
  const times = wordTimes[text];
  if (!times) return;
  const begun = Date.now();
  follower = setInterval(() => {
    const at = player.currentTime;
    // Just after a change of recording some phones still tell the time of the one before.
    if (at > (Date.now() - begun) / 1000 * rate + 0.3) return;
    const word = times.findLastIndex((start) => start / 100 <= at + 0.05);
    if (word >= 0 && at > 0) hear({ text, word });
  }, 50);
}

const watch = (watcher: () => void) => { watchers.add(watcher); return () => { watchers.delete(watcher); }; };
/** The place of the word of this line that is heard now, and -1 while the line is not read. */
export function useHeardWord(text: string) {
  const now = () => (heard?.text === text ? heard.word : -1);
  return useSyncExternalStore(watch, now, () => -1);
}

function playLine(text: string, rate: number, onEnd: () => void) {
  // A word of a lesson was recorded with a capital letter.
  const source = speechAudio[text] ?? speechAudio[text[0].toUpperCase() + text.slice(1)];
  if (source) {
    try {
      const player = voice ?? newPlayer();
      voice = player;
      player.replace(source);
      player.setPlaybackRate(rate);
      const listener = player.addListener('playbackStatusUpdate', (status) => {
        if (!status.didJustFinish) return;
        listener.remove();
        unfollow();
        onEnd();
      });
      player.play();
      follow(text, player, rate);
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
  unfollow();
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
  unfollow();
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
