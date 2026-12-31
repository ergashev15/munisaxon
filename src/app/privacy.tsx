import { View } from 'react-native';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { t } from '@/i18n';
import { theme } from '@/theme';

/** The same text is published for the stores in public/privacy.html. Change both together. */
export default function PrivacyScreen() {
  const parts = [
    [t('Qisqasi'), t('Hisobsiz foydalanilsa, Jajji English shaxsiy ma’lumot yig‘maydi. Google yoki Apple bilan kirish ixtiyoriy va faqat natijalarni saqlash uchun. Reklama, kuzatuv va xarid yo‘q.')],
    [t('Qurilmada nima saqlanadi'), t('Tanlangan til va bosqich, dars natijalari, yulduzlar va xato qilingan so‘zlar. Hisobga kirilmasa, ular faqat ilova xotirasida turadi. Telefonda zaxira nusxa yoqilgan bo‘lsa, telefon ularni egasining zaxirasiga qo‘shishi mumkin.')],
    [t('Hisob'), t('Kirilsa, Google’dan ism, e-pochta manzili va profil rasmining havolasi, Apple’dan ism va e-pochta manzili olinadi. Apple’da haqiqiy manzilni yashirish mumkin. Ism o‘rniga taxallus yozish mumkin. Bu ma’lumot dars natijalari bilan birga Supabase xizmatining Germaniyadagi serverida saqlanadi, sotilmaydi va reklama uchun ishlatilmaydi. Darslarni yaxshilash uchun hisoblar ro‘yxati va dars natijalarini ilova egasi ko‘radi. Bolaning ismi va natijalari ota-ona pochtasiga kelgan xatda ruxsat bergandan keyingina yuboriladi. 7 kun ichida ruxsat berilmasa, hisob o‘chadi. Ma’lumot hisob o‘chirilguncha saqlanadi, ota-ona ruxsatni istalgan vaqtda qaytarib oladi. Xatlar Gmail orqali yuboriladi.')],
    [t('Mikrofon'), t('Faqat talaffuz mashqida, tugma bosilganda yozadi. Yozuv qurilmaning vaqtinchalik xotirasida qoladi, bolaning o‘ziga eshittiriladi va internetga yuborilmaydi. Ruxsat berilmasa ham boshqa mashqlar ishlaydi.')],
    [t('Eslatmalar'), t('Eslatmani telefonning o‘zi ko‘rsatadi, serverga hech narsa yuborilmaydi. Ruxsat berilsagina ishlaydi va «Sozlamalar»da o‘chiriladi.')],
    [t('Yangilanishlar'), t('Telefondagi ilova ochilganda Expo xizmatidan yangi darslar bor-yo‘qligini tekshiradi. Expo IP manzil, qurilma turi va ilovaning tasodifiy raqamini ko‘radi. Ism va natijalar unga yuborilmaydi.')],
    [t('Bolalar'), t('Ilova 6-12 yoshli bolalar uchun. Hisobga ota-ona kiradi, natijalar esa ota-ona xatdagi ruxsatni bergandan keyin saqlanadi. Google va Apple’ning kirish sahifalaridan boshqa tashqi havola, suhbat xonasi yoki boshqa odamlar bilan aloqa yo‘q.')],
    [t('Ma’lumotni o‘chirish'), t('Hisob va undagi ma’lumotlar «Sozlamalar» → «Hisob» bo‘limidagi «Hisobni o‘chirish» tugmasi bilan darhol o‘chadi. Ilovani o‘chirsangiz, qurilmadagi natijalar o‘chadi, hisob esa qoladi. Kundalik zaxira nusxalarida ma’lumotlar yana 30 kungacha turishi mumkin.')],
    [t('Savollar'), t('Ilovaning do‘kondagi sahifasida ko‘rsatilgan manzilga yozing.')],
  ];
  return (
    <Screen back maxWidth={640} title={t('Maxfiylik siyosati')} detail={t('Oxirgi o‘zgarish: 31.12.2026')}>
      {parts.map(([title, text]) => (
        <View key={title} style={{ gap: 6 }}>
          <Text accessibilityRole="header" style={{ fontSize: 20, lineHeight: 27, fontWeight: '900' }}>{title}</Text>
          <Text style={{ fontSize: 17, lineHeight: 26, color: theme.muted }}>{text}</Text>
        </View>
      ))}
    </Screen>
  );
}
