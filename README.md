# Jajji English

6–15 yoshli maktab o‘quvchilari uchun ingliz tili ilovasi. O‘zbekchadan va ruschadan o‘rgatadi: til birinchi ochilishda tanlanadi va «Ota-ona uchun» sahifasida o‘zgartiriladi.

## Mazmuni

41 ta mavzu, 328 ta so‘z, 24 ta grammatika darsi, 12 ta suhbat va 10 ta hikoya bor. Yo‘l yoshga qarab o‘zgaradi:

| Yosh | Yo‘l | Qanday o‘rganadi |
| --- | --- | --- |
| 6–8 | 6 bo‘lim, 45 dars | Bir darsda 4 ta so‘z: rasm, ovoz, juftlash |
| 9–11 | 6 bo‘lim, 30 dars | 8 ta so‘z: so‘z yozish, gap tuzish, suhbat |
| 12–15 | 7 bo‘lim, 30 dars | Inglizcha ta’riflar, zamonlar, uzun hikoyalar, erkin yozish |

Xato javob dars oxirida yana so‘raladi; xato qilingan so‘zlar «Mashq» bo‘limiga tushadi. O‘rganilgan so‘zlar 1, 3, 7, 14 va 30 kunlik oraliqlar bilan takrorlanadi. Darslar, hikoyalar, suhbatlar va o‘yinlar XP va ketma-ket kunlarga qo‘shiladi. Natijalar faqat shu qurilmada saqlanadi.

Talaffuz mashqida ovoz faqat tugma bosilganda yoziladi, qurilmada qoladi va serverga yuborilmaydi. Talaffuzga avtomatik baho berilmaydi.

Telefonda harakatni kamaytirish yoqilgan bo‘lsa, rasm va mushukcha harakati to‘xtaydi.

## Mazmunni o‘zgartirish

- Mavzu va so‘zlar: `src/data/lessons.ts`; grammatika: `src/data/phrases.ts`; suhbat va hikoyalar: `src/data/conversations.ts`.
- Yosh yo‘llari: `src/data/curriculum.ts`. Ruscha tarjimalar: `src/i18n/ru.ts`.
- Yangi inglizcha matndan keyin `scripts/generate_speech.py` ovozlarni yaratadi (kerakli fayllar skript boshida yozilgan).
- `npm run check:content` tarjimasi, ovozi yoki rasmi yo‘q matnni topadi.

## Saytni ishga tushirish

Jonli sayt: https://munisaxon-omega.vercel.app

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

## Tekshirish

- `npm run typecheck`
- `npm run check:content`
- `npm run export:android`
- `npm run build:web`
# munisaxon
