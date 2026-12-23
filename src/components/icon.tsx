import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import { theme } from '@/theme';

type IconName = 'arrow' | 'chevron' | 'speaker' | 'check' | 'play' | 'grid' | 'list' |
  'parent' | 'star' | 'flame' | 'gamepad' | 'goal' | 'down' | 'calendar';

export function Icon({ name, size = 24, color = theme.ink }: { name: IconName; size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" accessible={false}>
      <G stroke={color} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {name === 'chevron' && <Path d="m12 7 9 9-9 9" />}
        {name === 'down' && <Path d="m7 12 9 9 9-9" />}
        {name === 'arrow' && <Path d="M4 16h23m-9-9 9 9-9 9" />}
        {name === 'check' && <Path d="m5 16 7.5 7.5L27 8" strokeWidth={4} />}
        {name === 'play' && <Path d="M7 6a2.5 2.5 0 0 1 3.9-2l16 10a2.4 2.4 0 0 1 0 4l-16 10A2.5 2.5 0 0 1 7 26Z" fill={color} stroke="none" />}
        {name === 'speaker' && <Path d="M5 11h4l6-6q2-1 2 1v20q0 2-2 1l-6-6H5a2 2 0 0 1-2-2v-6q0-2 2-2Zm17 0q4 5 0 10m4-15q8 10 0 20" />}
        {name === 'parent' && <G strokeWidth={2.3}>
          <Circle cx={12} cy={10} r={5} />
          <Path d="M2.8 26v-1.5c0-4.1 4.4-6.5 9.2-6.5s9.2 2.4 9.2 6.5V26M22 5.8a4.6 4.6 0 0 1 0 8.8m2 4q5.2 1.4 5.2 6.4v1" />
        </G>}
        {name === 'calendar' && <G strokeWidth={2.3}>
          <Rect x={4} y={6} width={24} height={22} rx={5} />
          <Path d="M10 3v6m12-6v6M4 13h24m-17 7 3 3 6-6" />
        </G>}
        {name === 'grid' && [4, 18].map(x => [4, 18].map(y =>
          <Rect key={x + '-' + y} x={x} y={y} width={10} height={10} rx={2.8} fill={color} stroke="none" />
        ))}
        {name === 'list' && [7, 16, 25].map(y => <G key={y}>
          <Circle cx={5} cy={y} r={2.4} fill={color} stroke="none" />
          <Path d={`M12 ${y}h15`} strokeWidth={3.2} />
        </G>)}
        {name === 'star' && <G strokeWidth={1.6} stroke="#D99220">
          <Path fill="#F5C842" d="M13.8 4a2.5 2.5 0 0 1 4.4 0l3.5 6.3 6.8 1.3q3.6 1 1.1 4l-4.8 5 .8 6.4q.5 3.6-3 2.3L16 26.1l-6.6 3.2q-3.5 1.3-3-2.3l.8-6.4-4.8-5q-2.5-3 1.1-4l6.8-1.3Z" />
          <Path stroke={theme.cream} strokeWidth={2.3} d="m12.8 12.3 3-5.4" />
        </G>}
        {name === 'flame' && <>
          <Path fill={theme.accent} stroke={theme.primary} strokeWidth={1.65} d="M16 30c-7.3 0-12-4.7-12-11 0-3.1 1.2-5.8 3.5-8.2.5 2.4 1.5 3.9 3.3 5C9.4 9.5 15.5 6.2 15 1.8c5.1 2.5 8 7.4 7.5 12.4 1.8-.8 2.6-2.6 2.8-4.2C31.5 19.5 27.5 30 16 30Z" />
          <Path fill="#F5C842" stroke="none" d="M16 28.7c-6.4 0-7.7-6.1-4.2-9.1l1.6 2.7c.2-3.1 3.5-5 3.4-8.4 7.4 8.8 5.2 14.8-.8 14.8Z" />
        </>}
        {name === 'goal' && <G stroke={theme.primaryDark} strokeWidth={1.5}>
          <Circle cx={14.5} cy={17.5} r={12.5} fill={theme.accent} />
          <Circle cx={14.5} cy={17.5} r={8.4} fill={theme.cream} />
          <Circle cx={14.5} cy={17.5} r={3.8} fill={theme.accent} />
          <Path d="M15 17 26 6" stroke={theme.ink} strokeWidth={2.1} />
          <Path d="m22 10 .4-4.7L27 1v4h4l-4.3 4.6Z" fill="#D8E8B7" stroke={theme.ink} />
        </G>}
        {name === 'gamepad' && <G stroke={theme.ink} strokeWidth={1.45}>
          <Path d="M10 6.8 16 8l6-1.2c4.5-.8 6.7 4 8.3 14.6.9 6.6-4.7 7.7-7.6 3.4l-2.3-3.2h-8.8l-2.3 3.2c-2.9 4.3-8.5 3.2-7.6-3.4C3.3 10.8 5.5 6 10 6.8Z" fill="#DDC9F5" />
          <Path d="M3.3 23.6C4 14.1 5.5 8.5 9.8 9" stroke={theme.card} strokeWidth={1.3} />
          <Path d="M9.5 12v6m-3-3h6" strokeWidth={2.5} />
          <Circle cx={21} cy={16.3} r={1.7} fill="#F5C842" strokeWidth={1.1} />
          <Circle cx={24.7} cy={12.8} r={1.7} fill={theme.accent} strokeWidth={1.1} />
        </G>}
      </G>
    </Svg>
  );
}
