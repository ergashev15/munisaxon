import Svg, { Circle, G, Path } from 'react-native-svg';
import { theme } from '@/theme';

type MenuIconProps = {
  name: 'home' | 'review' | 'trophy' | 'chat' | 'book';
  color: string;
  size: number;
};

export function MenuIcon({ name, color, size }: MenuIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" accessible={false}>
      <G stroke={theme.ink} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" fill={color}>
        {name === 'home' && <>
          <Path d="M5.5 14 16 5l10.5 9v11a3 3 0 0 1-3 3h-15a3 3 0 0 1-3-3Z" />
          <Path fill={theme.peach} d="M2.8 13.2 13.4 4a4 4 0 0 1 5.2 0l10.6 9.2a2.2 2.2 0 0 1-2.9 3.3L16 7.7 5.7 16.5a2.2 2.2 0 0 1-2.9-3.3Z" />
          <Path fill={theme.card} d="M12 28v-6a4 4 0 0 1 8 0v6Z" />
        </>}
        {name === 'review' && <>
          <Circle cx={16} cy={16} r={11.5} stroke="none" />
          <Path fill="none" d="M27.5 13a12 12 0 0 0-22-3M5 4.5V11h6.5M4.5 19a12 12 0 0 0 22 3M27 27.5V21h-6.5" />
          <Path fill="none" strokeWidth={2.6} d="m11.5 16 3 3 6-6" />
        </>}
        {name === 'trophy' && <>
          <Path d="M8 7H3v2a8 8 0 0 0 7 8M24 7h5v2a8 8 0 0 1-7 8M16 20v5" />
          <Path d="M7.5 4h17v6c0 7-4.8 11-8.5 11s-8.5-4-8.5-11ZM9 28v-1a2.5 2.5 0 0 1 2.5-2.5h9A2.5 2.5 0 0 1 23 27v1Z" />
          <Path stroke="none" fill={theme.primaryDark} d="m16 7 1.55 3.1 3.45.5-2.5 2.4.6 3.4-3.1-1.6-3.1 1.6.6-3.4-2.5-2.4 3.45-.5Z" />
        </>}
        {name === 'chat' && <>
          <Path fill={theme.card} d="M12 15h13a4 4 0 0 1 4 4v3a4 4 0 0 1-3 4v3l-5-3h-5a4 4 0 0 1-4-4Z" />
          <Path d="M9 4h10a6 6 0 0 1 6 6v4a6 6 0 0 1-6 6h-6l-7 4v-5a6 6 0 0 1-3-5v-4a6 6 0 0 1 6-6Z" />
          {[9, 14, 19].map(cx => <Circle key={cx} cx={cx} cy={12} r={1.35} stroke="none" fill={theme.ink} />)}
        </>}
        {name === 'book' && <>
          <Path d="M16 8Q10 4 2.5 6v19Q10 23 16 27q6-4 13.5-2V6Q22 4 16 8Z" />
          <Path fill="none" d="M16 8v19M7 12q2-.4 5 .7M7 17q2-.4 5 .7" />
          <Path fill={theme.card} strokeWidth={1.6} d="M20 6v11l2.5-2 2.5 1.5V5.3Q22 5.3 20 6Z" />
        </>}
      </G>
    </Svg>
  );
}
