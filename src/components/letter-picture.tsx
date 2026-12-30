import Svg, { Circle, G, Path } from 'react-native-svg';
import { WordPicture } from '@/components/word-picture';
import type { Letter } from '@/data/alphabet';
import { theme } from '@/theme';

/** Ice cream and a queen's crown: the lessons have no pictures for I and Q. */
function Drawing({ letter, size }: { letter: string; size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 64 64" accessible={false}>
      <G stroke={theme.ink} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round">
        {letter === 'I' ? <>
          <Path fill="#E9B872" d="M20 32h24L32 60Z" />
          <Path fill="none" strokeWidth={1.6} d="m25 33 10 20m4-20L29 53" />
          <Path fill="#FFB3CB" d="M16 31a16 16 0 1 1 32 0q0 4-4 4t-4-3q-1 5-5 5t-4-5q-2 4-6 3t-4-3q-2 3-5-1Z" />
          <Circle cx={32} cy={11} r={4.5} fill="#E5484D" />
        </> : <>
          <Path fill={theme.action} d="m9 22 12 11 11-18 11 18 12-11-6 30H15Z" />
          <Path fill="none" d="M16 45h32" />
          <Circle cx={9} cy={19} r={3.6} fill="#FFB3CB" /><Circle cx={32} cy={12} r={3.6} fill="#B5D3F2" /><Circle cx={55} cy={19} r={3.6} fill="#FFB3CB" />
        </>}
      </G>
    </Svg>
  );
}

export function LetterPicture({ item, size, still }: { item: Letter; size: number; still?: boolean }) {
  return item.imageKey ? <WordPicture imageKey={item.imageKey} size={size} still={still} /> : <Drawing letter={item.letter} size={size} />;
}
