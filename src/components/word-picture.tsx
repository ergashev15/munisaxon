import { Image, View } from 'react-native';
import { wordKey, type Word } from '@/data/lessons';
import { wordImages } from '@/data/word-images';

export function WordPicture({ lessonId, word, size }: { lessonId: string; word: Word; size: number }) {
  return <View style={{ width: size, height: size, borderRadius: size * 0.18, overflow: 'hidden' }}>
    <Image
      source={wordImages[wordKey(lessonId, word.english)]}
      accessibilityLabel={`${word.uzbek} rasmi`}
      resizeMode="contain"
      style={{ width: size, height: size }}
    />
  </View>;
}
