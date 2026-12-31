import Svg, { Circle, G, Path, Rect } from 'react-native-svg';
import { theme } from '@/theme';

type IconName = 'sofa' | 'sun' | 'moon' | 'arrow' | 'chevron' | 'speaker' | 'check' | 'play' | 'grid' | 'list' |
  'parent' | 'star' | 'flame' | 'goal' | 'down' | 'calendar' | 'close' | 'edit' | 'slow' | 'mic' | 'stop' | 'book' | 'chat' | 'letters' | 'eye' | 'repeat' | 'gear' | 'person' | 'bell' | 'exit' | 'trash' | 'lock';

export function Icon({ name, size = 24, color = theme.ink }: { name: IconName; size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" accessible={false}>
      <G stroke={color} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" fill="none">
        {name === 'sun' && <G stroke={theme.actionEdge} strokeWidth={2.6}><Circle cx={16} cy={16} r={6} fill={theme.action} /><Path d="M16 3v3.500M16 25.500V29M3 16h3.500M25.500 16H29M6.800 6.800l2.500 2.500M22.700 22.700l2.500 2.500M25.200 6.800l-2.500 2.500M9.300 22.700l-2.500 2.500" /></G>}
        {name === 'moon' && <Path strokeWidth={2.2} stroke={theme.actionEdge} fill={theme.action} d="M20 4.500A12 12 0 1 0 27.500 20 10 10 0 0 1 20 4.500Z" />}
        {name === 'sofa' && <Path strokeWidth={2.6} d="M7 14v-3a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v3M10 19v-2.500a3 3 0 1 0-6 0V22a3 3 0 0 0 3 3h18a3 3 0 0 0 3-3v-5.500a3 3 0 1 0-6 0V19Zm0 0h12M8 25v2.500M24 25v2.500" />}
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
        {name === 'bell' && <Path strokeWidth={2.3} d="M16 4a8 8 0 0 0-8 8c0 7-3 9-3 11h22c0-2-3-4-3-11a8 8 0 0 0-8-8Zm-3 23q3 3 6 0" />}
        {name === 'lock' && <G strokeWidth={2.3}>
          <Rect x={6} y={14} width={20} height={14} rx={4} />
          <Path d="M10.5 14v-3.5a5.5 5.5 0 0 1 11 0V14M16 20v2.5" />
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
        {name === 'star' && <G strokeWidth={1.6} stroke={theme.actionEdge}>
          <Path fill={theme.action} d="M13.8 4a2.5 2.5 0 0 1 4.4 0l3.5 6.3 6.8 1.3q3.6 1 1.1 4l-4.8 5 .8 6.4q.5 3.6-3 2.3L16 26.1l-6.6 3.2q-3.5 1.3-3-2.3l.8-6.4-4.8-5q-2.5-3 1.1-4l6.8-1.3Z" />
          <Path stroke={theme.card} strokeWidth={2.3} d="m12.8 12.3 3-5.4" />
        </G>}
        {name === 'flame' && <>
          <Path fill={theme.flame} stroke="#B8480A" strokeWidth={1.65} d="M16 30c-7.3 0-12-4.7-12-11 0-3.1 1.2-5.8 3.5-8.2.5 2.4 1.5 3.9 3.3 5C9.4 9.5 15.5 6.2 15 1.8c5.1 2.5 8 7.4 7.5 12.4 1.8-.8 2.6-2.6 2.8-4.2C31.5 19.5 27.5 30 16 30Z" />
          <Path fill={theme.action} stroke="none" d="M16 28.7c-6.4 0-7.7-6.1-4.2-9.1l1.6 2.7c.2-3.1 3.5-5 3.4-8.4 7.4 8.8 5.2 14.8-.8 14.8Z" />
        </>}
        {name === 'goal' && <G stroke={theme.ink} strokeWidth={1.5}>
          <Circle cx={14.5} cy={17.5} r={12.5} fill={theme.flame} />
          <Circle cx={14.5} cy={17.5} r={8.4} fill={theme.card} />
          <Circle cx={14.5} cy={17.5} r={3.8} fill={theme.flame} />
          <Path d="M15 17 26 6" stroke={theme.ink} strokeWidth={2.1} />
          <Path d="m22 10 .4-4.7L27 1v4h4l-4.3 4.6Z" fill={theme.action} stroke={theme.ink} />
        </G>}
        {name === 'edit' && <Path strokeWidth={2.6} d="m5 27 1.500-6.500L21 6a3.200 3.200 0 0 1 4.500 0l.5.5a3.200 3.200 0 0 1 0 4.500L11.500 25.500 5 27Zm13-18 5 5" />}
        {name === 'exit' && <Path strokeWidth={2.6} d="M13 5H8a3 3 0 0 0-3 3v16a3 3 0 0 0 3 3h5m-1-11h16m-6-6 6 6-6 6" />}
        {name === 'trash' && <Path strokeWidth={2.6} d="M5 9h22M12 9V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3M8 9l1.300 16a3 3 0 0 0 3 2.800h7.400a3 3 0 0 0 3-2.800L24 9m-10.500 5.500v8m5-8v8" />}
        {name === 'close' && <Path d="m8 8 16 16M24 8 8 24" strokeWidth={3.6} />}
        {name === 'slow' && <G strokeWidth={2.5}>
          <Path d="M5 21c0-7 4.500-11 10-11s10 4 10 11Z" />
          <Path d="M25 18.500c1-3.500 5-3 4.500 0-.3 1.700-2 2.500-4.500 2.500M9 21v4m12-4v4M11 15.500h8" />
        </G>}
        {name === 'mic' && <G strokeWidth={2.6}>
          <Rect x={11} y={3} width={10} height={16} rx={5} />
          <Path d="M6 15a10 10 0 0 0 20 0M16 25v4m-4 0h8" />
        </G>}
        {name === 'stop' && <Rect x={8} y={8} width={16} height={16} rx={3.500} fill={color} stroke="none" />}
        {name === 'book' && <Path d="M16 8.500Q10.500 5 3.500 6.500V25q7-1.500 12.500 2 5.500-3.500 12.500-2V6.500Q21.500 5 16 8.500Zm0 0V27" />}
        {name === 'chat' && <G>
          <Path d="M9 5h14a5 5 0 0 1 5 5v7a5 5 0 0 1-5 5h-8l-7 5.500V22a5 5 0 0 1-4-5v-7a5 5 0 0 1 5-5Z" />
          <Path d="M11 13.500h.1m4.900 0h.1m4.900 0h.1" strokeWidth={3.600} />
        </G>}
        {name === 'letters' && <Path d="m3 25 6.500-17L16 25M5.300 19.500h8.400M28 14.500V25m0-5.200a5 5.200 0 1 1-10 0 5 5.200 0 0 1 10 0Z" />}
        {name === 'eye' && <G><Path d="M3 16q5.500-8.500 13-8.500T29 16q-5.500 8.500-13 8.500T3 16Z" /><Circle cx={16} cy={16} r={3.800} /></G>}
        {name === 'person' && <G strokeWidth={2.6}><Circle cx={16} cy={10.5} r={6} /><Path d="M4.5 28v-1c0-5 5.300-7.500 11.500-7.500S27.500 22 27.500 27v1" /></G>}
        {name === 'gear' && <G strokeWidth={2.6}>
          <Circle cx={16} cy={16} r={8.500} />
          <Circle cx={16} cy={16} r={3} />
          <Path d="M16 3.500v4m0 17v4M3.500 16h4m17 0h4M7.200 7.200l2.800 2.800m12 12 2.800 2.800m0-17.600L22 10M10 22l-2.800 2.800" />
        </G>}
        {name === 'repeat' && <Path d="M6 14.500A10.500 10.500 0 0 1 25 10m1-6v6.500h-6.500M26 17.500A10.500 10.500 0 0 1 7 22m-1 6v-6.500h6.500" />}
      </G>
    </Svg>
  );
}
