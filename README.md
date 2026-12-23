# Jajji English

7–15 yoshdagilar uchun o‘zbekcha interfeysli ingliz tili Android ilovasi.

## Hozirgi darslar

30 ta mavzu va jami 240 ta so‘z bor. Asosiy mavzularga sabzavotlar, dengiz olami, qiziqishlar, qarama-qarshi so‘zlar va hafta kunlari qo‘shilgan. Har bir mavzuda 8 ta so‘z, inglizcha talaffuz va 8 ta mashq bor. Bosh sahifada 7–9, 10–12 yoki 13–15 yosh guruhi tanlanadi va tanlov telefonda saqlanadi. Mashqlar rasm tanlash, tinglab so‘z yoki rasmni topish, inglizcha va o‘zbekcha tarjimani tanlash, harflardan so‘z tuzish turlaridan iborat. 10–12 yoshdagilarga to‘rt variant va harf terish beriladi. 13–15 yoshdagilar ortiqcha harflar bilan so‘z tuzadi va eshitgan so‘zini harflardan teradi. Darsdan so‘ng so‘zlarni tarjimasi bilan juftlash o‘yini ochiladi.

Har bir so‘zning alohida illustratsiyasi bor. Dars kartalari, rasm tanlash mashqlari, takrorlash, suhbat va hikoyalarda shu rasmlar ishlatiladi. Ranglar, sonlar va hafta kunlari uchun sanog‘i va rangi aniq chizilgan kartalar bor. Rasmlar ilova bilan birga saqlanadi va internetsiz ko‘rinadi.

Bosh ekranda darslar yo‘li, jami XP, bugungi bir darslik maqsad va ketma-ket dars qilingan kunlar ko‘rinadi. Xato qilingan so‘zlar takrorlash mashqida avval chiqadi. Yutuqlar sahifasida ochilgan belgilar ko‘rinadi. Natijalar telefonda saqlanadi. Xato javob darsni to‘xtatmaydi.

Qo‘shimcha mashg‘ulotlarda 5 ta qisqa suhbatdagi gaplarni tinglab mos javob tanlanadi va 3 ta hikoya tinglanib savollarga javob beriladi. Gaplar tarjimasini ochish mumkin. O‘rganilgan so‘zlar keyingi kunlarda 1, 3, 7, 14 va 30 kunlik oraliqlar bilan takrorlashga chiqadi; esdan chiqqan so‘z ertasi kuni yana chiqadi. Bosh sahifada bugun takrorlash kerak bo‘lgan so‘zlar soni ko‘rinadi. Ota-ona sahifasida mavzular bo‘yicha eng yaxshi natija, mashqlar soni, tugallangan suhbat va hikoyalar hamda qayta ko‘rilishi kerak bo‘lgan so‘zlar ko‘rinadi.

«O‘yinlar» bo‘limida beshta qo‘shimcha mashq bor: inglizcha ko‘rsatmani tinglab rasmni joyiga qo‘yish, so‘z kartalaridan gap tuzish, yo‘qolgan rasmni eslash, mushukcha savoliga javob berish va o‘z ovozini yozib namunaga solishtirish. Ovoz yozish faqat foydalanuvchi tugmani bosganda boshlanadi; yozuv qurilmaning vaqtinchalik xotirasida qoladi va ilova tomonidan serverga yuborilmaydi. Talaffuzga avtomatik baho berilmaydi.

Dars tugmalari, javoblar va o‘yin kartalari bosilganda qisqa harakat bilan javob beradi. Mushukcha ekranda sekin tebranadi; telefonning harakatni kamaytirish sozlamasi yoqilsa, bu harakat to‘xtaydi.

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

Internet bo‘lmasa ham dars matnlari va mashqlar ishlaydi. Talaffuz telefonning inglizcha matndan ovoz chiqarish tizimiga bog‘liq; kerak bo‘lsa Android sozlamalarida inglizcha ovoz paketini yuklab oling.

Android APK: `android/app/build/outputs/apk/release/app-release.apk`. Uni telefonga ko‘chirib o‘rnating. Bu APK sinov uchun Android debug kaliti bilan imzolangan; Play Store uchun alohida release kaliti kerak.

iPhone’da hozir Expo Go orqali ochish mumkin. Alohida o‘rnatiladigan iOS build uchun Apple Developer hisobi va iPhone’ni ro‘yxatdan o‘tkazish talab qilinadi. iOS identifikatori `app.json`da, ichki tarqatish profili `eas.json`da tayyor. Hisob ulangach `npx eas-cli build -p ios --profile preview` buyrug‘i bilan build yig‘iladi.

## Tekshirish

- `npm run typecheck`
- `npm run export:android`
- `npm run build:web`
# munisaxon
