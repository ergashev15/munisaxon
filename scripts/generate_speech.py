"""Bundle English pronunciation for every word, phrase, story line and answer.

The voice is Kokoro-82M (Apache License 2.0, https://huggingface.co/hexgrad/Kokoro-82M), so the
recordings may be shipped in a store app. Do not use the macOS `say` voices here: Apple allows
them for personal, non-commercial use only.

Existing recordings are kept, so a run only adds what is missing; `--all` makes everything again.
Needs Python 3.10-3.13 with `pip install kokoro-onnx`, the files kokoro-v1.0.onnx and voices-v1.0.bin from
https://github.com/thewh1teagle/kokoro-onnx/releases, and macOS `afconvert`:

    python scripts/generate_speech.py kokoro-v1.0.onnx voices-v1.0.bin
"""
from hashlib import sha1
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import wave

import numpy as np
import onnxruntime
from kokoro_onnx import Kokoro

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'src/data'
OUT = ROOT / 'assets/audio/words'
OUT.mkdir(parents=True, exist_ok=True)
VOICE, SPEED, WORD_SPEED = 'af_heart', 0.85, 0.8
LEAD = 'Please listen to this word.'
# How long each sound lasts, in steps of 1/40 second. The model works this out but does not give it away on its own.
DURATION = '/encoder/Clip_output_0'
# Two written words that the voice says as one.
JOINED = {'aɪɐm', 'ɪnðə', 'ɔnðə', 'fɚðə', 'təbi', 'ðɛɹwʌz', 'ðɛɹɑːɹ', 'wʌzɐ', 'aʊɾəv', 'æɾɚ', 'ðæɾɚ'}


def collect():
    texts = []
    # A word of a story that is pressed is heard on its own.
    for word in re.findall(r"^  '([^']+)': \[", (DATA / 'word-meanings.ts').read_text(), re.M):
        texts.append(word)
    for name in ('lessons.ts', 'phrases.ts', 'sentences.ts', 'conversations.ts', 'games.ts', 'house.ts', 'new-words.ts'):
        source = (DATA / name).read_text()
        # The answers of the chat game are read aloud too.
        fields = 'english|en|say|definition' + ('|answer' if name == 'games.ts' else '')
        texts += re.findall(rf"\b(?:{fields}): '([^']+)'", source)
    texts += re.findall(r"\bask: '([^']+)'", (DATA / 'cat-home.ts').read_text())
    # What hurts at the doctor's.
    texts += re.findall(r": \['(I have [^']+)', '", (DATA / 'cat-home.ts').read_text())
    # The names of the letters and their words.
    texts += re.findall(r"\b(?:letter|word): '([^']+)'", (DATA / 'alphabet.ts').read_text())
    # 'Apple' of a lesson also serves for 'apple' in a story.
    written = set(texts)
    texts = [text for text in texts if not (text[0].islower() and text[0].upper() + text[1:] in written)]
    return list(dict.fromkeys(texts))


def spelled(text):
    spoken = text.replace('’', "'").replace('...', ',')
    return spoken if spoken[-1] in '.!?' else spoken + '.'


def load(model, voices):
    """The voice, with the lengths of the sounds as a second output: a repeated field of the file is simply added to it."""
    field = lambda number, body: bytes([number << 3 | 2, len(body)]) + body
    extra = field(7, field(12, field(1, DURATION.encode())))
    session = onnxruntime.InferenceSession(Path(model).read_bytes() + extra, providers=['CPUExecutionProvider'])
    return Kokoro.from_session(session, voices)


def times(text):
    """When each word of a recorded line begins, in hundredths of a second."""
    style = kokoro.get_voice_style(VOICE)
    sounds = ' '.join(kokoro.tokenizer.phonemize(f'{LEAD} {spelled(text)}', 'en-us').split())
    tokens = kokoro._tokenize(sounds)
    lengths = kokoro.sess.run([DURATION], {'tokens': np.array([[0, *tokens, 0]], dtype=np.int64),
                                           'style': np.asarray(kokoro._style_for(style, len(tokens)), dtype=np.float32), 'speed': np.array([SPEED], dtype=np.float32)})[0].ravel()
    edges = np.cumsum(lengths)
    words, index = [], 0
    for group in sounds.split(' '):
        size = sum(sound in kokoro.tokenizer.vocab for sound in group)
        voiced = sum(sound in kokoro.tokenizer.vocab for sound in group.rstrip('.,!?;:”'))
        words.append((group, edges[index], edges[index + voiced]))
        index += size + 1
    words = words[len(LEAD.split()):]
    starts = []
    for group, start, end in words:
        starts.append(start)
        if re.sub(r'[ˈˌ“”.,!?]', '', group) in JOINED:
            starts.append((start + end) / 2)
    if len(starts) != len(text.split()):
        raise RuntimeError(f'the words of "{text}" do not fit its sounds: {sounds}')
    # shape() leaves 0.18 seconds before the voice.
    return [round((start - starts[0]) * 2.5 + 18) for start in starts], round((words[-1][2] - starts[0]) * 2.5 + 18)


def say(spoken, speed):
    """Speak the text after a lead-in and cut the lead-in off.

    On its own a short word gets a false vowel in front ("uh-door"); after another sentence it does not.
    """
    samples, rate = kokoro.create(f'{LEAD} {spoken}', voice=VOICE, speed=speed, lang='en-us')
    step = rate // 100
    quiet = [np.sqrt(np.mean(samples[i:i + step] ** 2)) < 0.004 for i in range(0, len(samples) - step, step)]
    start = 100
    while start < len(quiet):
        end = start
        while end < len(quiet) and quiet[end]:
            end += 1
        if end - start >= 8 and end < len(quiet):
            return samples[(end - 2) * step:], rate
        start = end + 1
    raise RuntimeError('no pause after the lead-in: ' + spoken)


def shape(samples, rate):
    """Cut the silence around the voice (gently: "s" and "f" start very softly), bring it to one loudness and soften both ends."""
    loud = np.flatnonzero(np.abs(samples) > 0.003)
    if not loud.size:
        raise RuntimeError('empty audio')
    samples = samples[max(0, loud[0] - int(rate * 0.03)):loud[-1] + int(rate * 0.1)]
    voiced = samples[np.abs(samples) > 0.02]
    samples = np.tanh(samples * 0.16 / np.sqrt(np.mean(voiced ** 2))) * 0.95
    fade = np.linspace(0, 1, int(rate * 0.02))
    samples[:fade.size] *= fade
    samples[-fade.size:] *= fade[::-1]
    return np.concatenate([np.zeros(int(rate * 0.15)), samples, np.zeros(int(rate * 0.08))])


def make(text):
    target = OUT / (sha1(text.encode()).hexdigest()[:12] + '.m4a')
    if again or not target.exists():
        samples, rate = say(spelled(text), SPEED if ' ' in text else WORD_SPEED)
        with tempfile.TemporaryDirectory() as tmp:
            raw = Path(tmp) / 'voice.wav'
            with wave.open(str(raw), 'wb') as stream:
                stream.setnchannels(1)
                stream.setsampwidth(2)
                stream.setframerate(rate)
                stream.writeframes((shape(samples, rate) * 32000).astype('<i2').tobytes())
            subprocess.run(['afconvert', str(raw), str(target), '-f', 'm4af', '-d', 'aac', '-b', '48000'], check=True, capture_output=True)
    return target.name


again = '--all' in sys.argv
model, voices = [arg for arg in sys.argv[1:] if not arg.startswith('--')]
kokoro = load(model, voices)
mapping = {text: make(text) for text in collect()}
for old in OUT.iterdir():
    if old.name not in mapping.values():
        old.unlink()

lines = ['// Generated by scripts/generate_speech.py. Bundled, English pronunciation.',
         'export const speechAudio: Record<string, number> = {']
for text in sorted(mapping):
    escaped = text.replace('\\', '\\\\').replace("'", "\\'")
    lines.append(f"  '{escaped}': require('../../assets/audio/words/{mapping[text]}'),")
lines.append('};')
(DATA / 'speech-audio.ts').write_text('\n'.join(lines) + '\n')
stories = re.findall(r'\blines: \[(.*?)\n    \]', (DATA / 'conversations.ts').read_text(), re.S)
spoken = re.findall(r"\benglish: '([^']+)'", '\n'.join(stories))
lines = ['// Generated by scripts/generate_speech.py. When each word of a story line begins in its recording, in hundredths of a second.',
         'export const wordTimes: Record<string, number[]> = {']
timed = DATA / 'word-times.ts'
known = {} if again or not timed.exists() else dict(re.findall(r"^  '([^']+)': \[([^]]+)\],$", timed.read_text(), re.M))
lines += [f"  '{text}': [{known.get(text) or ', '.join(map(str, times(text)[0]))}]," for text in dict.fromkeys(spoken)]
timed.write_text('\n'.join([*lines, '};']) + '\n')
print(f'{len(mapping)} recordings, {sum(p.stat().st_size for p in OUT.iterdir()) / 1024 / 1024:.1f} MB')
