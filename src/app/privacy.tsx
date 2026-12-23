import { View } from 'react-native';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { t } from '@/i18n';
import { theme } from '@/theme';

/** The same text is published for the stores in public/privacy.html. Change both together. */
export default function PrivacyScreen() {
  const parts = [
    [t('Qisqasi'), t('Jajji English shaxsiy ma’lumot yig‘maydi va hech kimga yubormaydi. Ro‘yxatdan o‘tish, reklama, kuzatuv va xarid yo‘q.')],
    [t('Qurilmada nima saqlanadi'), t('Tanlangan yosh va til, dars natijalari, XP va xato qilingan so‘zlar. Ular faqat ilova xotirasida turadi. Telefonda zaxira nusxa yoqilgan bo‘lsa, telefon ularni egasining zaxirasiga qo‘shishi mumkin.')],
    [t('Mikrofon'), t('Faqat talaffuz mashqida, tugma bosilganda yozadi. Yozuv qurilmaning vaqtinchalik xotirasida qoladi, bolaning o‘ziga eshittiriladi va internetga yuborilmaydi. Ruxsat berilmasa ham boshqa mashqlar ishlaydi.')],
    [t('Bolalar'), t('Ilova 6–15 yoshli bolalar uchun. Undan tashqariga olib chiqadigan havola, suhbat xonasi yoki boshqa odamlar bilan aloqa yo‘q.')],
    [t('Ma’lumotni o‘chirish'), t('Ilovani o‘chirsangiz, undagi natijalar ham o‘chadi.')],
    [t('Savollar'), t('Ilovaning do‘kondagi sahifasida ko‘rsatilgan manzilga yozing.')],
  ];
  return (
    <Screen back maxWidth={640} title={t('Maxfiylik siyosati')} detail={t('Oxirgi o‘zgarish: 23.12.2026')}>
      {parts.map(([title, text]) => (
        <View key={title} style={{ gap: 6 }}>
          <Text accessibilityRole="header" style={{ fontSize: 20, lineHeight: 27, fontWeight: '900' }}>{title}</Text>
          <Text style={{ fontSize: 17, lineHeight: 26, color: theme.muted }}>{text}</Text>
        </View>
      ))}
    </Screen>
  );
}
