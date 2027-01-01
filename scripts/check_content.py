"""Check the lesson content: translations, pictures, recordings, answers. Run: npm run check:content"""
from pathlib import Path
import re
import sys

SRC = Path(__file__).resolve().parents[1] / 'src'
read = lambda name: (SRC / name).read_text()
lessons, phrases, talks, games, alphabet = (read(f'data/{name}.ts') for name in ('lessons', 'phrases', 'conversations', 'games', 'alphabet'))
sentences = read('data/sentences.ts')
session, curriculum = (read(f'data/{name}.ts') for name in ('session', 'curriculum'))
problems = []

# Every text shown in the learner's language needs a Russian version.
needed = []
house = read('data/house.ts')
new_words = read('data/new-words.ts')
for source in (lessons, phrases, sentences, talks, games, alphabet, house, new_words):
    needed += re.findall(r"\b(?:uzbek|uz|title|description|tip|prompt|speaker): '([^']+)'", source)
needed += ['It is + rang', 'since + boshlanish · for + davomiylik']
for source in (session, curriculum, read('app/rewards.tsx'), read('data/levels.ts')):
    needed += re.findall(r"\b(?:title|detail): '([^']+)'", source)
needed += [text for pair in re.findall(r"unit\('\w+', '([^']+)', '([^']+)'", curriculum) for text in pair]
needed += [text for group in re.findall(r"choices: \['(.+?)'\], answer", talks) for text in group.split("', '")]
needed += re.findall(r"label: '([^']+)', icon", read('app/_layout.tsx'))
needed += re.findall(r"\b(?:title|text): '([^']+)'", read('components/tour.tsx'))
needed += re.findall(r"'([^']+)'", re.search(r"const praise = \[(.+?)\]", read('components/player/index.tsx')).group(1))
needed += re.findall(r"\b(?:title|asked): '([^']+)'", read('data/cat-home.ts'))
needed += re.findall(r": \['I have [^']+', '([^']+)'\]", read('data/cat-home.ts'))
needed += re.findall(r"\bown: '([^']+)'", read('data/house.ts'))
for path in [*SRC.rglob('*.tsx'), *SRC.rglob('*.ts')]:
    needed += re.findall(r"\bt\('([^']+)'", path.read_text())
russian = dict(re.findall(r"^  '([^']+)': '([^']+)',$", read('i18n/ru.ts'), re.M))
english = {'Past Simple', 'to be', 'in, on, under', 'there is, there are', 'at, on, in', 'used to',
           'who, what, where, when, why', 'much, many, some, any', 'who, which, where', 'Present Continuous', 'Present Perfect',
           'First Conditional', 'Second Conditional', 'Passive Voice', 'Past Continuous', 'Reported Speech', 'my, your, his, her',
           'this, that, these, those', 'always, often, sometimes, never', 'enjoy + -ing, want to'}
questions = re.findall(r"prompt: '(?:Why|What|How|Where|When|Who|Which|Were)[^']*', choices: \['(.+?)'\]", talks)
english |= {text for group in questions for text in group.split("', '")} | set(re.findall(r"prompt: '((?:Why|What|How|Where|When|Who|Which|Were) [^']*)'", talks))
missing = [text for text in dict.fromkeys(needed) if text not in russian and text not in english]
problems += [f'no Russian text: {text}' for text in missing]
problems += [f'unused Russian text: {text}' for text in russian if text not in needed]

images = set(re.findall(r'^  "([^"]+)": require', read('data/word-images.ts'), re.M))
for source in (talks, session, alphabet):
    problems += [f'no picture: {key}' for key in re.findall(r"(?:imageKey|coverKey): '([^']+)'", source) if key not in images]
words = {}
for lesson, body in re.findall(r"id: '([\w-]+)', title.*?words: \[(.*?)\n    \]", lessons, re.S):
    for english_word, rest in re.findall(r"english: '([^']+)'(.*)", body):
        words[f'{lesson}:{english_word}'] = 'definition' in rest
problems += [f'word has neither picture nor definition: {key}' for key, defined in words.items() if key not in images and not defined]
problems += [f'unknown game word: {a}:{b}' for a, b in re.findall(r"lessonId: '(\w+)', answer: '(\w+)'", games) if f'{a}:{b}' not in words]

audio = set(re.findall(r"^  '([^']+)': require", read('data/speech-audio.ts'), re.M))
# A word of a story can use the recording of its lesson, which begins with a capital letter.
recorded = lambda text: text in audio or text[0].upper() + text[1:] in audio
problems += [f'no recording: {text}' for text in re.findall(r"^  '([^']+)': \[", read('data/word-meanings.ts'), re.M) if not recorded(text)]
for source in (lessons, phrases, sentences, talks, games, house, new_words):
    problems += [f'no recording: {text}' for text in re.findall(r"\b(?:english|en|say|definition): '([^']+)'", source) if not recorded(text)]
problems += [f'no recording: {text}' for text in re.findall(r"(?:\bask: |: \[)'([A-Z][^']+)'", read('data/cat-home.ts')) if text not in audio]
problems += [f'no recording: {text}' for text in re.findall(r"\b(?:letter|word): '([^']+)'", alphabet) if text not in audio]
problems += [f'no recording: {text}' for text in re.findall(r"\banswer: '([^']+)'", games) if text not in audio]

topics = {topic: re.findall(r"en: '([^']+)', uz: '[^']+', gap: '([^']+)'", body) for topic, body in re.findall(r"^  '([\w-]+)': \[(.*?)^  \]", sentences, re.S | re.M)}
for key in words:
    topic, word = key.split(':')
    if not any(gap.lower() == word.lower() for _, gap in topics.get(topic, [])):
        problems.append(f'no sentence for the word: {key}')
for topic, lines in topics.items():
    for sentence, gap in lines:
        if len(re.findall(rf"(?<![\w’]){re.escape(gap)}(?![\w’])", sentence)) != 1:
            problems.append(f'gap "{gap}" must appear once in: {sentence}')
for sentence, gap, wrong in re.findall(r"en: '([^']+)', uz: '[^']+', gap: '([^']+)', wrong: \[([^\]]+)\]", phrases):
    if len(re.findall(rf"(?<![\w’]){re.escape(gap)}(?![\w’])", sentence)) != 1:
        problems.append(f'gap "{gap}" must appear once in: {sentence}')
    if f"'{gap}'" in wrong:
        problems.append(f'the right word is also a wrong option: {sentence}')
for choices, answer in re.findall(r"choices: \[([^\]]+)\], answer: '([^']+)'", talks):
    if f"'{answer}'" not in choices:
        problems.append(f'answer is not a choice: {answer}')

if __name__ == '__main__':
    if '--missing' in sys.argv:
        print('\n'.join(missing))
    else:
        print('\n'.join(problems) or f'Content is complete: {len(words)} words, {len(russian)} Russian texts, {len(audio)} recordings.')
        sys.exit(bool(problems))
