"""Create the short answer and finish sounds in assets/audio/ui (standard library only)."""
from pathlib import Path
import array
import math
import wave

OUT = Path(__file__).resolve().parents[1] / 'assets/audio/ui'
OUT.mkdir(parents=True, exist_ok=True)
RATE = 22050


def render(name, notes, length):
    samples = [0.0] * int(RATE * length)
    for start, freq, level, decay in notes:
        for i in range(int(start * RATE), len(samples)):
            t = i / RATE - start
            attack = min(1, t / 0.006)
            # A marimba-like tone: a soft fundamental with a short fourth harmonic.
            tone = math.sin(2 * math.pi * freq * t) + 0.25 * math.exp(-t * 30) * math.sin(2 * math.pi * freq * 4 * t)
            samples[i] += level * attack * math.exp(-t * decay) * tone
    with wave.open(str(OUT / f'{name}.wav'), 'wb') as output:
        output.setparams((1, 2, RATE, 0, 'NONE', ''))
        output.writeframes(array.array('h', (int(max(-1, min(1, s)) * 30000) for s in samples)).tobytes())


render('correct', [(0, 659.3, 0.4, 9), (0.09, 987.8, 0.42, 8)], 0.55)
render('wrong', [(0, 233.1, 0.4, 11), (0.11, 196.0, 0.4, 10)], 0.5)
render('finish', [(0, 523.3, 0.32, 6), (0.12, 659.3, 0.32, 6), (0.24, 784.0, 0.32, 6), (0.38, 1046.5, 0.4, 4)], 1.3)
