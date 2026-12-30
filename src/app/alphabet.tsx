import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { LetterPicture } from '@/components/letter-picture';
import { Button, Push } from '@/components/push';
import { Screen, usePageLayout } from '@/components/screen';
import { speak, stopSpeaking } from '@/components/speak';
import { Text } from '@/components/text';
import { alphabet, type Letter } from '@/data/alphabet';
import { t } from '@/i18n';
import { theme } from '@/theme';

export default function AlphabetScreen() {
  const { available } = usePageLayout();
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => stopSpeaking, []);
  const columns = available < 600 ? 3 : available < 900 ? 5 : 7;

  const tile = (item: Letter) => {
    const { letter, word, uzbek } = item;
    const on = active === letter;
    return (
      <View key={letter} style={{ width: `${100 / columns}%`, padding: 5 }}>
        <Push onPress={() => { setActive(letter); speak([letter, word]); }} accessibilityLabel={`${letter}, ${word}, ${t(uzbek)}`} accessibilityState={{ selected: on }}
          face={on ? theme.actionSoft : theme.card} border={on ? theme.actionEdge : theme.line} radius={20}
          style={{ alignItems: 'center', paddingVertical: 10, paddingHorizontal: 4, gap: 3 }}>
          <Text maxFontSizeMultiplier={1.2} style={{ fontSize: 30, lineHeight: 37, fontWeight: '900', color: theme.brand }}>{letter}{letter.toLowerCase()}</Text>
          <View style={{ backgroundColor: theme.card, borderRadius: 12, padding: 2 }}><LetterPicture item={item} size={58} still={!on} /></View>
          <Text maxFontSizeMultiplier={1.2} numberOfLines={1} style={{ fontSize: 15, lineHeight: 20, fontWeight: '800' }}>{word}</Text>
          <Text maxFontSizeMultiplier={1.2} numberOfLines={1} style={{ fontSize: 13, lineHeight: 17, color: theme.muted }}>{t(uzbek)}</Text>
        </Push>
      </View>
    );
  };

  return (
    <Screen back title={t('Ingliz alifbosi')}>
      <Button label={t('Harflar o‘yini')} onPress={() => router.push({ pathname: '/lesson/[id]', params: { id: 'game-letters' } })} />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', margin: -5 }}>{alphabet.map(tile)}</View>
    </Screen>
  );
}
