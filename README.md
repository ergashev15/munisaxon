# Jajji English

6–12 yoshli maktab o‘quvchilari uchun ingliz tili ilovasi. O‘zbekchadan va ruschadan o‘rgatadi: til birinchi ochilishda tanlanadi va «Sozlamalar» sahifasida o‘zgartiriladi.

## Mazmuni

44 ta mavzu, 352 ta so‘z va har biriga gap, 24 ta grammatika darsi, 14 ta suhbat va 24 ta hikoya bor. Yo‘l yoshga qarab o‘zgaradi:

| Yosh | Yo‘l | Qanday o‘rganadi |
| --- | --- | --- |
| 6–8 | 16 bo‘lim, 165 dars | Avval alifbo, keyin bir darsda 4 ta so‘z: rasm, ovoz, juftlash |
| 9–12 | 14 bo‘lim, 134 dars | 8 ta so‘z: so‘z yozish, gap tuzish, suhbat, hozirgi va o‘tgan zamon |

9 yoshdan boshlab daraja savollari qaysi darsdan boshlashni taklif qiladi. Har mavzuning so‘zlari keyinroq gaplar ichida qaytadi, har bo‘lim takrorlash bilan tugaydi. Kuniga 3 ta yangi darsdan keyin ilova dam olishni maslahat beradi.

Xato javob dars oxirida yana so‘raladi; xato qilingan so‘zlar «Mashq» bo‘limiga tushadi. O‘rganilgan so‘zlar 1, 3, 7, 14 va 30 kunlik oraliqlar bilan takrorlanadi. Darslar, hikoyalar, suhbatlar va o‘yinlar yulduz va ketma-ket kunlarga qo‘shiladi. Natijalar qurilmada saqlanadi, hisobga kirilsa bulutda ham.

Talaffuz mashqida ovoz faqat tugma bosilganda yoziladi, qurilmada qoladi va serverga yuborilmaydi. Talaffuzga avtomatik baho berilmaydi.

Telefonda harakatni kamaytirish yoqilgan bo‘lsa, rasm va mushukcha harakati to‘xtaydi.

## Yulduz va darajalar

Yulduz faqat mashg‘ulot bilan yig‘iladi. Uni sarflash darajani tushirmaydi.

| Nima uchun | Yulduz |
| --- | --- |
| Yangi dars | 10, har to‘g‘ri so‘zga 2 (ko‘pi bilan 8 ta), tuzatilgan har xatoga 1 |
| Yangi hikoya yoki suhbat | 15 |
| Kunning birinchi takrorlashi | 10, keyingilari 2 va har eslangan so‘zga 1 (ko‘pi bilan 10) |
| O‘yin yoki tugatilgan darsni qayta qilish | kuniga 3 marta 5, keyin 1; qayta qilishda har yaxshilangan so‘zga yana 1 |
| Birinchi marta xatosiz dars | 5 |
| Kunlik maqsad (6–8 yosh: 20, 9–12 yosh: 25) | 5 |
| 3 kun ketma-ket; har 7 kun | 10; 20 |

2-darajaga 50 yulduz kerak, har keyingisiga 20 tadan ko‘proq, lekin bir darajaga 200 dan oshmaydi. Yangi daraja o‘yin, hikoya, suhbat yoki nishon ochadi (`src/data/level-gifts.ts`). Qoidalar: `src/data/stars.ts` va `src/data/finish.ts`, narxlar: `src/data/cat-home.ts`, testlar: `node --test scripts/*.test.mjs`.

## Mazmunni o‘zgartirish

- Mavzu va so‘zlar: `src/data/lessons.ts`; so‘zlarning gaplari: `src/data/sentences.ts`; grammatika: `src/data/phrases.ts`; suhbat va hikoyalar: `src/data/conversations.ts`.
- Yosh yo‘llari: `src/data/curriculum.ts`. Ruscha tarjimalar: `src/i18n/ru.ts`.
- Yangi inglizcha matndan keyin `scripts/generate_speech.py` ovozlarni yaratadi (kerakli fayllar skript boshida yozilgan).
- `npm run check:content` tarjimasi, ovozi yoki rasmi yo‘q matnni topadi.

## Saytni ishga tushirish

Jonli sayt: https://jajji-english.vercel.app

1. `npm install`
2. `npm run web`
3. Terminal ko‘rsatgan manzilni kompyuter yoki telefondagi brauzerda oching.

Saytni serverga joylash uchun `npm run build:web` buyrug‘ini bajaring. Tayyor statik fayllar `dist/` papkasida bo‘ladi. Hostingda ichki sahifa manzillari ham `index.html`ga yo‘naltirilishi kerak. O‘quv natijalari brauzer xotirasida saqlanadi.

## Mobil ilovani ishga tushirish

1. `npm install`
2. `npm start`
3. Android yoki iPhone’da Expo Go ilovasini ochib, terminaldagi QR kodni skanerlang. Telefon va kompyuter bir tarmoqda bo‘lsin.

Internet bo‘lmasa ham darslar ishlaydi: talaffuz yozuvlari ilova ichida.

Do‘konga chiqarish tartibi: `store/YAYIN.md`. O‘rnatib ko‘rish uchun APK: `npx eas-cli build -p android --profile preview`.

iPhone’da hozir Expo Go orqali ochish mumkin. Alohida o‘rnatiladigan iOS build uchun Apple Developer hisobi va iPhone’ni ro‘yxatdan o‘tkazish talab qilinadi. iOS identifikatori `app.json`da, ichki tarqatish profili `eas.json`da tayyor. Hisob ulangach `npx eas-cli build -p ios --profile preview` buyrug‘i bilan build yig‘iladi.

## Do‘konsiz yangilash

Dars, matn, ovoz va ekran o‘zgarishlari o‘rnatilgan ilovaga yangi versiyasiz boradi: `npm run update -- --message "nima o‘zgardi"`. Yangi paket, ruxsat yoki belgi qo‘shilsa, do‘konga yangi versiya kerak.

## Tekshirish

- `npm run typecheck`
- `npm run check:content`
- `npm run export:android`
- `npm run build:web`
# munisaxon
