import { useState } from 'react';
import { Image, View } from 'react-native';
import { Icon } from '@/components/icon';
import { Button } from '@/components/push';
import { Text } from '@/components/text';
import { t } from '@/i18n';
import { theme } from '@/theme';

/** What a newcomer can do here, told by the kitten. */
export const tour = [
  { mood: 'reading', title: 'Har kuni bitta kichik dars', text: 'Darsni tugatsang, keyingisi ochiladi.' },
  { mood: 'star', title: 'Darslar uchun yulduz olasan', text: 'Yulduzlarga menga ovqat va jihoz olasan.' },
  { mood: 'welcome', title: 'Bu - mening uycham', text: 'Meni boqasan, cho‘miltirasan va xonalarimni bezaysan.' },
] as const;

const things = [require('../../assets/images/care/food.png') as number, require('../../assets/images/house/armchair.png') as number, require('../../assets/images/house/bookshelf.png') as number];

function Lessons() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
      {(['check', 'book', 'lock'] as const).map((icon, index) => (
        <View key={icon} style={{ flexDirection: 'row', alignItems: 'center' }}>
          {index > 0 && <View style={{ width: 28, height: 6, backgroundColor: index === 1 ? theme.success : theme.line }} />}
          <View style={{ width: 68, height: 68, borderRadius: 34, alignItems: 'center', justifyContent: 'center', backgroundColor: [theme.success, theme.action, theme.line][index] }}>
            <Icon name={icon} size={30} color={[theme.card, theme.brand, theme.muted][index]} />
          </View>
        </View>
      ))}
    </View>
  );
}

function Stars() {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
      <Icon name="star" size={58} />
      <Icon name="arrow" size={24} color={theme.muted} />
      {things.map((image) => <Image key={image} source={image} accessible={false} resizeMode="contain" style={{ width: 58, height: 68 }} />)}
    </View>
  );
}

export function Tour({ page, house, onPage, onDone }: { page: number; /** Width of the picture of the house. */ house: number; onPage: (page: number) => void; onDone: () => void }) {
  const last = page === tour.length - 1;
  return (
    <View style={{ flexGrow: 1, gap: 20 }}>
      <View accessibilityLiveRegion="polite" style={{ gap: 6 }}>
        <Text accessibilityRole="header" style={{ fontSize: 27, lineHeight: 35, fontWeight: '900', textAlign: 'center' }}>{t(tour[page].title)}</Text>
        <Text style={{ fontSize: 18, lineHeight: 26, fontWeight: '700', textAlign: 'center', color: theme.muted }}>{t(tour[page].text)}</Text>
      </View>
      <View style={{ flexGrow: 1, alignItems: 'center', justifyContent: 'center' }}>
        {page === 0 ? <Lessons /> : page === 1 ? <Stars /> : <Image source={require('../../assets/images/house/house_map.jpg') as number} accessible={false} style={{ width: house, height: house * 1.25, borderRadius: 22 }} />}
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 8 }} accessible accessibilityLabel={`${page + 1} / ${tour.length}`}>
        {tour.map(({ title }, index) => <View key={title} style={{ width: index === page ? 24 : 10, height: 10, borderRadius: 5, backgroundColor: index === page ? theme.brand : theme.line }} />)}
      </View>
      <View style={{ gap: 10 }}>
        <Button label={t('Davom etish')} onPress={() => (last ? onDone() : onPage(page + 1))} />
        {!last && <Button label={t('O‘tkazib yuborish')} look="quiet" onPress={onDone} />}
      </View>
    </View>
  );
}
