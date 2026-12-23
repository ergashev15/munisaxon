import { Image, useWindowDimensions, View } from 'react-native';
import { Icon } from '@/components/icon';
import { MenuIcon } from '@/components/menu-icon';
import { MotionPressable } from '@/components/motion-pressable';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { wordImages } from '@/data/word-images';
import { surfaceShadow, theme } from '@/theme';

type Activity<Id extends string> = {
  id: Id;
  title: string;
  detail: string;
  coverKey: string;
  color?: string;
  completed?: boolean;
};

type ActivityListProps<Id extends string> = {
  icon: 'chat' | 'book' | 'gamepad';
  title: string;
  description: string;
  items: Activity<Id>[];
  onOpen: (id: Id) => void;
};

const tints = ['#FFE3D8', '#E1F2E8', '#E7E5FF', '#FFF0D5', '#FFE2E7'];

export function ActivityList<Id extends string>({ icon, title, description, items, onOpen }: ActivityListProps<Id>) {
  const { width, fontScale } = useWindowDimensions();
  const available = Math.min(width, 1160) / Math.max(1, fontScale);
  const columns = available >= 950 ? 3 : available >= 640 ? 2 : 1;
  const compact = columns === 1;
  const small = available < 365;
  const iconSize = compact ? 38 : 52;
  const pictureSize = compact ? (small ? 54 : 68) : 122;
  const gap = compact ? 12 : 20;

  return (
    <Screen maxWidth={1160} contentContainerStyle={{ gap: compact ? 20 : 28 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: compact ? 14 : 22 }}>
        <View style={{ transform: [{ rotate: '-9deg' }] }}>
          {icon === 'gamepad'
            ? <Icon name="gamepad" size={iconSize + 6} />
            : <MenuIcon name={icon} size={iconSize} color={icon === 'book' ? '#D8E8B7' : '#DDC9F5'} />}
        </View>
        <View style={{ flex: 1, gap: 3 }}>
          <Text accessibilityRole="header" style={{ fontSize: compact ? 27 : 36, fontWeight: '900', color: theme.ink }}>{title}</Text>
          <Text style={{ fontSize: compact ? 15 : 17, color: theme.muted, fontWeight: '600' }}>{description}</Text>
        </View>
      </View>
      <View style={{ gap }}>
        {Array.from({ length: Math.ceil(items.length / columns) }, (_, row) => (
          <View key={row} style={{ flexDirection: 'row', gap }}>
            {Array.from({ length: columns }, (_, column) => {
              const index = row * columns + column;
              const item = items[index];
              if (!item) return <View key={column} style={{ flex: 1 }} />;
              const tint = item.completed ? '#E1F2E8' : item.color ?? tints[index % tints.length];
              return (
                <MotionPressable key={item.id} flex={1} accessibilityRole="button"
                  accessibilityLabel={`${item.title}, ${item.detail}${item.completed ? ', bajarilgan' : ''}`}
                  onPress={() => onOpen(item.id)}
                  style={(state) => ({
                    flexGrow: 1, flexDirection: compact ? 'row' : 'column', alignItems: compact ? 'center' : 'stretch',
                    backgroundColor: theme.card, borderRadius: 24, boxShadow: surfaceShadow,
                    borderWidth: 2, borderColor: state.pressed || ('hovered' in state && state.hovered) ? theme.peach : theme.card,
                    padding: compact ? (small ? 10 : 12) : 7, gap: compact ? 12 : 14,
                  })}>
                  <Image source={wordImages[item.coverKey]} resizeMode="contain" accessible={false}
                    style={{ width: pictureSize, height: pictureSize, borderRadius: 12, alignSelf: 'center', marginTop: compact ? 0 : 10 }} />
                  <View style={{
                    flexGrow: 1, flexShrink: 1, flexDirection: 'row', gap: 10, alignItems: 'center',
                    borderRadius: 17, backgroundColor: compact ? theme.card : tint, padding: compact ? 0 : 15,
                  }}>
                    <View style={{ flex: 1, gap: 3 }}>
                      <Text style={{ fontSize: compact ? 18 : 20, fontWeight: '900', color: theme.ink }}>{item.title}</Text>
                      <Text style={{ fontSize: compact ? 13 : 15, fontWeight: '600', color: compact ? theme.muted : theme.ink }}>{item.detail}</Text>
                    </View>
                    <View style={{
                      width: small ? 30 : 38, aspectRatio: 1, borderRadius: 24, alignItems: 'center', justifyContent: 'center',
                      backgroundColor: item.completed ? theme.success : compact ? tint : theme.card,
                    }}>
                      <Icon name={item.completed ? 'check' : 'chevron'} size={20} color={item.completed ? theme.card : theme.ink} />
                    </View>
                  </View>
                </MotionPressable>
              );
            })}
          </View>
        ))}
      </View>
    </Screen>
  );
}
