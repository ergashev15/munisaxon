export type Phrase = {
  en: string;
  uz: string;
  /** The word that is removed in fill-in exercises. It must appear in `en` as a whole word. */
  gap: string;
  wrong: string[];
};
export type PhraseLesson = { id: string; title: string; description: string; pattern: string; tip: string; items: Phrase[] };

/** Sentence and grammar lessons. Every `en` line has a recorded pronunciation (scripts/generate_speech.py). */
export const phraseLessons: PhraseLesson[] = [
  // 6–8 yosh
  {
    id: 'g-this-is', title: 'Bu nima?', description: 'Narsalarni ko‘rsatamiz', pattern: 'This is a ...',
    tip: 'Biror narsani ko‘rsatib «Bu ...» demoqchi bo‘lsang, «This is a ...» deb ayt.',
    items: [
      { en: 'This is a cat.', uz: 'Bu mushuk.', gap: 'cat', wrong: ['red', 'two'] },
      { en: 'This is a book.', uz: 'Bu kitob.', gap: 'book', wrong: ['blue', 'five'] },
      { en: 'This is my mother.', uz: 'Bu mening onam.', gap: 'mother', wrong: ['ball', 'car'] },
      { en: 'This is a red ball.', uz: 'Bu qizil to‘p.', gap: 'red', wrong: ['dog', 'milk'] },
    ],
  },
  {
    id: 'g-i-like', title: 'Menga yoqadi', description: 'Nimani yoqtirishingni ayt', pattern: 'I like ...',
    tip: 'Yoqtirgan narsangni «I like ...» bilan ayt. Bir nechta narsa bo‘lsa, so‘z oxiriga -s qo‘shiladi.',
    items: [
      { en: 'I like apples.', uz: 'Men olmalarni yoqtiraman.', gap: 'like', wrong: ['am', 'is'] },
      { en: 'I like milk.', uz: 'Men sutni yoqtiraman.', gap: 'milk', wrong: ['happy', 'six'] },
      { en: 'I like my dog.', uz: 'Men itimni yoqtiraman.', gap: 'dog', wrong: ['green', 'hello'] },
      { en: 'I like red cherries.', uz: 'Men qizil giloslarni yoqtiraman.', gap: 'cherries', wrong: ['seven', 'sunny'] },
    ],
  },
  {
    id: 'g-i-have', title: 'Menda bor', description: 'O‘zingdagi narsalarni ayt', pattern: 'I have a ...',
    tip: '«Menda ... bor» degani «I have a ...» bo‘ladi.',
    items: [
      { en: 'I have a ball.', uz: 'Menda to‘p bor.', gap: 'have', wrong: ['is', 'are'] },
      { en: 'I have a brother.', uz: 'Mening aka yoki ukam bor.', gap: 'brother', wrong: ['yellow', 'four'] },
      { en: 'I have two eyes.', uz: 'Mening ikkita ko‘zim bor.', gap: 'two', wrong: ['cat', 'nose'] },
      { en: 'I have a blue hat.', uz: 'Menda ko‘k shlyapa bor.', gap: 'hat', wrong: ['happy', 'one'] },
    ],
  },
  {
    id: 'g-where', title: 'Qayerda?', description: 'in, on, under', pattern: 'in · on · under',
    tip: 'in ichida, on ustida, under tagida degani.',
    items: [
      { en: 'The cat is on the bed.', uz: 'Mushuk karavot ustida.', gap: 'on', wrong: ['red', 'two'] },
      { en: 'The ball is under the table.', uz: 'To‘p stol tagida.', gap: 'under', wrong: ['happy', 'green'] },
      { en: 'The book is in the bag.', uz: 'Kitob sumkaning ichida.', gap: 'in', wrong: ['four', 'big'] },
      { en: 'The key is on the chair.', uz: 'Kalit stul ustida.', gap: 'key', wrong: ['sunny', 'hello'] },
    ],
  },
  {
    id: 'g-what-colour', title: 'Qanday rangda?', description: 'Narsalarning rangini aytamiz', pattern: 'It is + rang',
    tip: 'Biror narsaning rangini aytish uchun «It is ...» va rang nomi aytiladi.',
    items: [
      { en: 'The apple is green.', uz: 'Olma yashil.', gap: 'green', wrong: ['dog', 'one'] },
      { en: 'The sun is yellow.', uz: 'Quyosh sariq.', gap: 'yellow', wrong: ['cat', 'nine'] },
      { en: 'My shoes are black.', uz: 'Poyabzalim qora.', gap: 'black', wrong: ['milk', 'bird'] },
      { en: 'It is a white sheep.', uz: 'Bu oq qo‘y.', gap: 'sheep', wrong: ['pink', 'two'] },
    ],
  },
  // 9–11 yosh
  {
    id: 'g-to-be', title: 'am, is, are', description: 'Kim? Qanday? Qayerda?', pattern: 'I am · He is · They are',
    tip: 'I bilan am, he, she, it bilan is, we, you, they bilan are ishlatiladi.',
    items: [
      { en: 'I am a student.', uz: 'Men o‘quvchiman.', gap: 'am', wrong: ['is', 'are'] },
      { en: 'She is my best friend.', uz: 'U mening eng yaqin do‘stim.', gap: 'is', wrong: ['am', 'are'] },
      { en: 'They are at school.', uz: 'Ular maktabda.', gap: 'are', wrong: ['is', 'am'] },
      { en: 'We are very happy today.', uz: 'Biz bugun juda xursandmiz.', gap: 'are', wrong: ['am', 'is'] },
      { en: 'The library is big.', uz: 'Kutubxona katta.', gap: 'is', wrong: ['are', 'am'] },
    ],
  },
  {
    id: 'g-can', title: 'can va can’t', description: 'Qo‘limizdan nima keladi?', pattern: 'I can ... · I can’t ...',
    tip: 'Biror ishni qila olsang can, qila olmasang can’t ishlatiladi. Undan keyingi fe’l o‘zgarmaydi.',
    items: [
      { en: 'I can swim.', uz: 'Men suza olaman.', gap: 'can', wrong: ['am', 'have'] },
      { en: 'My sister can play the piano.', uz: 'Singlim pianino chala oladi.', gap: 'play', wrong: ['plays', 'playing'] },
      { en: 'A fish can’t walk.', uz: 'Baliq yura olmaydi.', gap: 'can’t', wrong: ['can', 'is'] },
      { en: 'Can you ride a bike?', uz: 'Velosiped hayday olasanmi?', gap: 'Can', wrong: ['Are', 'Is'] },
      { en: 'Birds can fly.', uz: 'Qushlar ucha oladi.', gap: 'fly', wrong: ['flies', 'flying'] },
    ],
  },
  {
    id: 'g-there-is', title: 'there is, there are', description: 'Qayerda nima bor?', pattern: 'There is a ... · There are ...',
    tip: 'Bitta narsa haqida there is, bir nechta narsa haqida there are deymiz.',
    items: [
      { en: 'There is a park near my house.', uz: 'Uyim yaqinida bog‘ bor.', gap: 'is', wrong: ['are', 'am'] },
      { en: 'There are three books on the table.', uz: 'Stol ustida uchta kitob bor.', gap: 'are', wrong: ['is', 'be'] },
      { en: 'There is a museum in our city.', uz: 'Shahrimizda muzey bor.', gap: 'museum', wrong: ['museums', 'cities'] },
      { en: 'There are many trees here.', uz: 'Bu yerda daraxtlar ko‘p.', gap: 'trees', wrong: ['tree', 'a tree'] },
      { en: 'Is there a hospital here?', uz: 'Bu yerda kasalxona bormi?', gap: 'there', wrong: ['this', 'it'] },
    ],
  },
  {
    id: 'g-present-simple', title: 'Har kuni nima qilasan?', description: 'Kundalik odatlar', pattern: 'I play · He plays',
    tip: 'Doimiy ishlar haqida fe’lning oddiy shakli aytiladi. He, she, it bilan fe’lga -s qo‘shiladi.',
    items: [
      { en: 'I play football every day.', uz: 'Men har kuni futbol o‘ynayman.', gap: 'play', wrong: ['plays', 'playing'] },
      { en: 'He reads a book at night.', uz: 'U kechasi kitob o‘qiydi.', gap: 'reads', wrong: ['read', 'reading'] },
      { en: 'We go to school by bus.', uz: 'Biz maktabga avtobusda boramiz.', gap: 'go', wrong: ['goes', 'going'] },
      { en: 'My mother works on Monday.', uz: 'Onam dushanba kuni ishlaydi.', gap: 'works', wrong: ['work', 'working'] },
      { en: 'They like music.', uz: 'Ular musiqani yoqtiradi.', gap: 'like', wrong: ['likes', 'liking'] },
    ],
  },
  {
    id: 'g-was', title: 'Kecha qayerda eding?', description: 'was va were', pattern: 'I was · They were',
    tip: 'O‘tgan zamonda am va is o‘rniga was, are o‘rniga were ishlatiladi.',
    items: [
      { en: 'I was at home yesterday.', uz: 'Kecha uyda edim.', gap: 'was', wrong: ['am', 'were'] },
      { en: 'We were at the zoo.', uz: 'Biz hayvonot bog‘ida edik.', gap: 'were', wrong: ['was', 'is'] },
      { en: 'The film was funny.', uz: 'Kino kulgili edi.', gap: 'was', wrong: ['were', 'are'] },
      { en: 'Were you at school on Friday?', uz: 'Juma kuni maktabda edingmi?', gap: 'Were', wrong: ['Was', 'Are'] },
      { en: 'They were very tired.', uz: 'Ular juda charchagan edi.', gap: 'were', wrong: ['was', 'am'] },
    ],
  },
  {
    id: 'g-wh', title: 'So‘roq so‘zlar', description: 'who, what, where, when, why', pattern: 'Where do you ... ?',
    tip: 'who kim, what nima, where qayerda, when qachon, why nega degani.',
    items: [
      { en: 'Where do you live?', uz: 'Qayerda yashaysan?', gap: 'Where', wrong: ['Who', 'When'] },
      { en: 'When is your birthday?', uz: 'Tug‘ilgan kuning qachon?', gap: 'When', wrong: ['Who', 'What'] },
      { en: 'Who is your teacher?', uz: 'O‘qituvching kim?', gap: 'Who', wrong: ['Where', 'When'] },
      { en: 'Why are you sad?', uz: 'Nega xafasan?', gap: 'Why', wrong: ['Who', 'What'] },
      { en: 'What do you eat for breakfast?', uz: 'Nonushtaga nima yeysan?', gap: 'What', wrong: ['Who', 'When'] },
    ],
  },
  {
    id: 'g-time', title: 'at, on, in', description: 'Vaqtni to‘g‘ri aytamiz', pattern: 'at 7 o’clock · on Monday · in May',
    tip: 'Soat bilan at, hafta kuni bilan on, oy va fasl bilan in ishlatiladi.',
    items: [
      { en: 'I get up at seven o’clock.', uz: 'Soat yettida turaman.', gap: 'at', wrong: ['on', 'in'] },
      { en: 'We play tennis on Sunday.', uz: 'Yakshanba kuni tennis o‘ynaymiz.', gap: 'on', wrong: ['at', 'in'] },
      { en: 'School starts in September.', uz: 'Maktab sentabrda boshlanadi.', gap: 'in', wrong: ['at', 'on'] },
      { en: 'It snows in winter.', uz: 'Qishda qor yog‘adi.', gap: 'in', wrong: ['on', 'at'] },
      { en: 'The lesson is on Tuesday.', uz: 'Dars seshanba kuni.', gap: 'on', wrong: ['in', 'at'] },
    ],
  },
  // 12–15 yosh
  {
    id: 'g-now', title: 'Hozir nima bo‘lyapti?', description: 'Present Continuous', pattern: 'am / is / are + verb-ing',
    tip: 'Aynan hozir bo‘layotgan ish uchun am, is, are va fe’lning -ing shakli birga keladi.',
    items: [
      { en: 'I am writing a message now.', uz: 'Men hozir xabar yozyapman.', gap: 'writing', wrong: ['write', 'writes', 'wrote'] },
      { en: 'She is looking for her passport.', uz: 'U pasportini qidiryapti.', gap: 'is', wrong: ['are', 'am', 'does'] },
      { en: 'They aren’t playing football today.', uz: 'Ular bugun futbol o‘ynamayapti.', gap: 'aren’t', wrong: ['don’t', 'isn’t', 'doesn’t'] },
      { en: 'What are you doing?', uz: 'Nima qilyapsan?', gap: 'doing', wrong: ['do', 'does', 'did'] },
      { en: 'The battery is charging.', uz: 'Batareya quvvat olyapti.', gap: 'charging', wrong: ['charge', 'charges', 'charged'] },
    ],
  },
  {
    id: 'g-past', title: 'Kecha nima bo‘ldi?', description: 'Past Simple', pattern: 'play → played · go → went',
    tip: 'O‘tgan ishda fe’lga -ed qo‘shiladi. Ba’zi fe’llar o‘zgaradi: go, went; see, saw; buy, bought.',
    items: [
      { en: 'We visited Samarkand last summer.', uz: 'O‘tgan yozda Samarqandga bordik.', gap: 'visited', wrong: ['visit', 'visits', 'visiting'] },
      { en: 'I went to the museum yesterday.', uz: 'Kecha muzeyga bordim.', gap: 'went', wrong: ['go', 'goes', 'going'] },
      { en: 'She bought two tickets.', uz: 'U ikkita chipta sotib oldi.', gap: 'bought', wrong: ['buy', 'buys', 'buying'] },
      { en: 'Did you see the match?', uz: 'O‘yinni ko‘rdingmi?', gap: 'see', wrong: ['saw', 'seen', 'sees'] },
      { en: 'He didn’t answer my message.', uz: 'U xabarimga javob bermadi.', gap: 'didn’t', wrong: ['doesn’t', 'isn’t', 'wasn’t'] },
    ],
  },
  {
    id: 'g-future', title: 'Reja va va’da', description: 'going to va will', pattern: 'am going to ... · will ...',
    tip: 'Oldindan rejalangan ish uchun going to, shu onda qabul qilingan qaror yoki taxmin uchun will ishlatiladi.',
    items: [
      { en: 'I am going to learn programming.', uz: 'Men dasturlashni o‘rganmoqchiman.', gap: 'going', wrong: ['go', 'goes', 'went'] },
      { en: 'Don’t worry, I will help you.', uz: 'Xavotir olma, senga yordam beraman.', gap: 'will', wrong: ['am', 'did', 'do'] },
      { en: 'We are going to travel by train.', uz: 'Biz poyezdda sayohat qilmoqchimiz.', gap: 'are', wrong: ['will', 'is', 'do'] },
      { en: 'It will be sunny tomorrow.', uz: 'Ertaga havo quyoshli bo‘ladi.', gap: 'be', wrong: ['is', 'was', 'being'] },
      { en: 'Will you come to my party?', uz: 'Bayramimga kelasanmi?', gap: 'Will', wrong: ['Are', 'Did', 'Is'] },
    ],
  },
  {
    id: 'g-compare', title: 'Solishtiramiz', description: 'Comparatives va superlatives', pattern: 'faster than · the fastest',
    tip: 'Qisqa sifatga -er va -est qo‘shiladi. Uzun sifat oldidan more va the most keladi.',
    items: [
      { en: 'A plane is faster than a train.', uz: 'Samolyot poyezddan tezroq.', gap: 'faster', wrong: ['fast', 'fastest', 'more fast'] },
      { en: 'This book is more interesting than the film.', uz: 'Bu kitob filmdan qiziqarliroq.', gap: 'more', wrong: ['most', 'much', 'many'] },
      { en: 'She is the most creative girl in our class.', uz: 'U sinfimizdagi eng ijodkor qiz.', gap: 'most', wrong: ['more', 'much', 'very'] },
      { en: 'My phone is better than yours.', uz: 'Mening telefonim senikidan yaxshiroq.', gap: 'better', wrong: ['good', 'best', 'gooder'] },
      { en: 'It is the tallest building in the city.', uz: 'Bu shahardagi eng baland bino.', gap: 'tallest', wrong: ['taller', 'tall', 'more tall'] },
    ],
  },
  {
    id: 'g-modals', title: 'Maslahat va qoida', description: 'should va must', pattern: 'should ... · must ...',
    tip: 'should maslahat beradi, must qat’iy qoidani bildiradi. Ulardan keyin fe’l o‘zgarmaydi.',
    items: [
      { en: 'You should drink more water.', uz: 'Ko‘proq suv ichishing kerak.', gap: 'should', wrong: ['are', 'did', 'have'] },
      { en: 'We must protect the forest.', uz: 'Biz o‘rmonni asrashimiz shart.', gap: 'protect', wrong: ['protects', 'protected', 'to protect'] },
      { en: 'You mustn’t share your password.', uz: 'Parolingni hech kimga aytma.', gap: 'mustn’t', wrong: ['aren’t', 'didn’t', 'haven’t'] },
      { en: 'Should I call the doctor?', uz: 'Shifokorni chaqiraymi?', gap: 'call', wrong: ['calls', 'called', 'calling'] },
      { en: 'You shouldn’t be late.', uz: 'Kechikmasliging kerak.', gap: 'be', wrong: ['are', 'is', 'been'] },
    ],
  },
  {
    id: 'g-perfect', title: 'Hayotiy tajriba', description: 'Present Perfect', pattern: 'have / has + been, seen, done',
    tip: 'Vaqti muhim bo‘lmagan tajriba uchun have yoki has va fe’lning uchinchi shakli keladi.',
    items: [
      { en: 'I have never seen a whale.', uz: 'Men hech qachon kit ko‘rmaganman.', gap: 'seen', wrong: ['see', 'saw', 'seeing'] },
      { en: 'She has finished her homework.', uz: 'U uy vazifasini tugatdi.', gap: 'has', wrong: ['have', 'is', 'did'] },
      { en: 'Have you ever been to London?', uz: 'Hech Londonda bo‘lganmisan?', gap: 'been', wrong: ['be', 'was', 'being'] },
      { en: 'We have already bought the tickets.', uz: 'Biz chiptalarni allaqachon sotib oldik.', gap: 'bought', wrong: ['buy', 'buys', 'buying'] },
      { en: 'He hasn’t called me yet.', uz: 'U menga hali qo‘ng‘iroq qilmadi.', gap: 'hasn’t', wrong: ['haven’t', 'didn’t', 'isn’t'] },
    ],
  },
  {
    id: 'g-if', title: 'Agar ... bo‘lsa', description: 'First Conditional', pattern: 'If + present, ... will ...',
    tip: 'if bor qismda hozirgi zamon, natija qismida will ishlatiladi.',
    items: [
      { en: 'If it rains, we will stay at home.', uz: 'Yomg‘ir yog‘sa, uyda qolamiz.', gap: 'rains', wrong: ['rain', 'will rain', 'rained'] },
      { en: 'If you study, you will pass the exam.', uz: 'O‘qisang, imtihondan o‘tasan.', gap: 'will', wrong: ['are', 'did', 'have'] },
      { en: 'I will call you if I have time.', uz: 'Vaqtim bo‘lsa, senga qo‘ng‘iroq qilaman.', gap: 'have', wrong: ['will have', 'had', 'has'] },
      { en: 'If we recycle, we will save energy.', uz: 'Qayta ishlasak, energiyani tejaymiz.', gap: 'save', wrong: ['saves', 'saved', 'saving'] },
      { en: 'What will you do if you miss the bus?', uz: 'Avtobusga ulgurmasang, nima qilasan?', gap: 'miss', wrong: ['will miss', 'missed', 'missing'] },
    ],
  },
  {
    id: 'g-quantity', title: 'Qancha va nechta?', description: 'much, many, some, any', pattern: 'many books · much time',
    tip: 'Sanaladigan narsalar bilan many, sanalmaydigan narsalar bilan much ishlatiladi. Inkor va so‘roqda any keladi.',
    items: [
      { en: 'How many brothers do you have?', uz: 'Nechta aka-ukang bor?', gap: 'many', wrong: ['much', 'any', 'some'] },
      { en: 'We don’t have much time.', uz: 'Vaqtimiz ko‘p emas.', gap: 'much', wrong: ['many', 'some', 'a'] },
      { en: 'There isn’t any milk in the fridge.', uz: 'Muzlatkichda sut yo‘q.', gap: 'any', wrong: ['some', 'many', 'no'] },
      { en: 'I need some advice.', uz: 'Menga maslahat kerak.', gap: 'some', wrong: ['many', 'an', 'any'] },
      { en: 'How much does this ticket cost?', uz: 'Bu chipta qancha turadi?', gap: 'much', wrong: ['many', 'any', 'long'] },
    ],
  },
  {
    id: 'g-used-to', title: 'Ilgari qanday edi?', description: 'used to', pattern: 'used to + verb',
    tip: 'Ilgari odat bo‘lgan, hozir esa yo‘q ish haqida used to ishlatiladi.',
    items: [
      { en: 'I used to be afraid of dogs.', uz: 'Ilgari itlardan qo‘rqardim.', gap: 'used', wrong: ['use', 'uses', 'using'] },
      { en: 'She used to live in Bukhara.', uz: 'U ilgari Buxoroda yashagan.', gap: 'live', wrong: ['lived', 'lives', 'living'] },
      { en: 'We used to play here every day.', uz: 'Ilgari bu yerda har kuni o‘ynardik.', gap: 'to', wrong: ['for', 'at', 'in'] },
      { en: 'Did you use to have long hair?', uz: 'Ilgari soching uzun edimi?', gap: 'use', wrong: ['used', 'uses', 'using'] },
      { en: 'My father used to play the guitar.', uz: 'Otam ilgari gitara chalardi.', gap: 'play', wrong: ['played', 'plays', 'playing'] },
    ],
  },
  {
    id: 'g-relative', title: 'Kim? Qaysi?', description: 'who, which, where', pattern: 'the girl who · the book which',
    tip: 'Odam haqida who, narsa haqida which, joy haqida where bilan qo‘shimcha ma’lumot beramiz.',
    items: [
      { en: 'The girl who won the race is my cousin.', uz: 'Poygada g‘olib bo‘lgan qiz mening qarindoshim.', gap: 'who', wrong: ['which', 'where', 'when'] },
      { en: 'This is the book which I told you about.', uz: 'Bu senga aytgan kitobim.', gap: 'which', wrong: ['who', 'where', 'when'] },
      { en: 'That is the school where my mother works.', uz: 'Bu onam ishlaydigan maktab.', gap: 'where', wrong: ['who', 'which', 'what'] },
      { en: 'I like people who tell the truth.', uz: 'Rost gapiradigan odamlarni yoqtiraman.', gap: 'who', wrong: ['which', 'where', 'what'] },
      { en: 'The phone which I bought is broken.', uz: 'Men sotib olgan telefon buzilgan.', gap: 'which', wrong: ['who', 'where', 'whose'] },
    ],
  },
  {
    id: 'g-passive', title: 'Kim qilgani muhim emas', description: 'Passive Voice', pattern: 'is made · was built',
    tip: 'Ishni kim qilgani muhim bo‘lmasa, to be va fe’lning uchinchi shakli ishlatiladi.',
    items: [
      { en: 'This bread is made at home.', uz: 'Bu non uyda tayyorlanadi.', gap: 'made', wrong: ['make', 'makes', 'making'] },
      { en: 'The museum was built in 1970.', uz: 'Muzey 1970-yilda qurilgan.', gap: 'was', wrong: ['is', 'were', 'has'] },
      { en: 'English is spoken in many countries.', uz: 'Ingliz tilida ko‘p mamlakatlarda gaplashiladi.', gap: 'spoken', wrong: ['speak', 'spoke', 'speaking'] },
      { en: 'The windows were broken last night.', uz: 'Kecha tunda derazalar sindirilgan.', gap: 'were', wrong: ['was', 'is', 'are'] },
      { en: 'The letters are sent every morning.', uz: 'Xatlar har kuni ertalab jo‘natiladi.', gap: 'sent', wrong: ['send', 'sends', 'sending'] },
    ],
  },
  {
    id: 'g-second-if', title: 'Agar men ... bo‘lsam', description: 'Second Conditional', pattern: 'If + past, ... would ...',
    tip: 'Xayoliy vaziyatda if bilan o‘tgan zamon, natijada would ishlatiladi.',
    items: [
      { en: 'If I had a million dollars, I would travel.', uz: 'Million dollarim bo‘lsa, sayohat qilardim.', gap: 'had', wrong: ['have', 'has', 'will have'] },
      { en: 'If I were you, I would say sorry.', uz: 'O‘rningda bo‘lsam, kechirim so‘rardim.', gap: 'would', wrong: ['will', 'am', 'did'] },
      { en: 'She would help if she knew.', uz: 'Bilganida yordam berardi.', gap: 'knew', wrong: ['knows', 'know', 'will know'] },
      { en: 'What would you do if you were a teacher?', uz: 'O‘qituvchi bo‘lsang, nima qilarding?', gap: 'were', wrong: ['are', 'be', 'will be'] },
      { en: 'We would go out if it stopped raining.', uz: 'Yomg‘ir to‘xtasa, tashqariga chiqardik.', gap: 'stopped', wrong: ['stops', 'will stop', 'stopping'] },
    ],
  },
];

export function getPhraseLesson(id: string) {
  return phraseLessons.find((lesson) => lesson.id === id);
}
