from concurrent.futures import ThreadPoolExecutor, as_completed
from hashlib import sha1
from pathlib import Path
import array
import math
import re
import subprocess
import tempfile
import wave

ROOT = Path(__file__).resolve().parents[1]
LESSONS = (ROOT / 'src/data/lessons.ts').read_text()
WORDS = list(dict.fromkeys(re.findall(r"english: '([^']+)'", LESSONS)))
OUT = ROOT / 'assets/audio/words'
OUT.mkdir(parents=True, exist_ok=True)

def make(word):
    key = sha1(word.encode()).hexdigest()[:12]
    target = OUT / (key + '.wav')
    if target.exists() and target.stat().st_size > 1000:
        return word, key
    with tempfile.TemporaryDirectory() as tmp:
        aiff = Path(tmp) / 'voice.aiff'
        raw = Path(tmp) / 'voice.wav'
        subprocess.run(['say', '-v', 'Samantha', '-r', '145', '-o', str(aiff), word], check=True, capture_output=True)
        subprocess.run(['afconvert', str(aiff), str(raw), '-f', 'WAVE', '-d', 'LEI16'], check=True, capture_output=True)
        with wave.open(str(raw), 'rb') as stream:
            params = stream.getparams()
            samples = array.array('h', stream.readframes(stream.getnframes()))
        if not samples:
            raise RuntimeError('empty audio: ' + word)
        if __import__('sys').byteorder == 'big':
            samples.byteswap()
        # Compress the quiet syllables and leave room below clipping.
        peak = max(abs(sample) for sample in samples) / 32768
        multiplier = min(2.0, 0.93 / max(peak, 0.01))
        samples = array.array('h', (int(max(-30000, min(30000, math.tanh(sample / 32768 * multiplier * 1.7) / math.tanh(1.7) * 30000))) for sample in samples))
        if __import__('sys').byteorder == 'big':
            samples.byteswap()
        with wave.open(str(target), 'wb') as output:
            output.setparams(params)
            output.writeframes(samples.tobytes())
    return word, key

mapping = {}
with ThreadPoolExecutor(max_workers=4) as executor:
    futures = [executor.submit(make, word) for word in WORDS]
    for i, future in enumerate(as_completed(futures), 1):
        word, key = future.result()
        mapping[word] = key
        if i % 40 == 0:
            print(f'{i}/{len(WORDS)} words', flush=True)

lines = ['// Bundled, volume-compressed English pronunciation.', 'export const speechAudio: Record<string, number> = {']
for word in sorted(mapping):
    escaped = word.replace('\\', '\\\\').replace("'", "\\'")
    lines.append(f"  '{escaped}': require('../../assets/audio/words/{mapping[word]}.wav'),")
lines.append('};')
(ROOT / 'src/data/speech-audio.ts').write_text('\n'.join(lines) + '\n')
print(f'Generated {len(mapping)} files, {sum(p.stat().st_size for p in OUT.glob("*.wav")) / 1024 / 1024:.1f} MB')
