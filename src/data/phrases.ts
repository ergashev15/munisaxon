export type Phrase = {
  en: string;
  uz: string;
  /** The word that is removed in fill-in exercises. It must appear in `en` as a whole word. */
  gap: string;
  wrong: string[];
  /** Three drawings that differ only in what the sentence says; the first one is right. */
  scenes?: string[];
};
export type PhraseLesson = { id: string; title: string; description: string; pattern: string; tip: string; items: Phrase[] };

/** Sentence and grammar lessons. Every `en` line has a recorded pronunciation (scripts/generate_speech.py). */
export const phraseLessons: PhraseLesson[] = [
  // 6+
  {
    id: 'g-name-age', title: 'Isming nima?', description: 'Ism va yoshni so‘raymiz', pattern: 'My name is ... · I am ...',
    tip: 'Ismingni «My name is ...» deb, yoshingni «I am ...» deb ayt.',
    items: [
      { en: 'What is your name?', uz: 'Isming nima?', gap: 'name', wrong: ['hello', 'red'] },
      { en: 'My name is Mimi.', uz: 'Mening ismim Mimi.', gap: 'My', wrong: ['I', 'You'] },
      { en: 'How old are you?', uz: 'Yoshing nechada?', gap: 'old', wrong: ['name', 'hello'] },
      { en: 'I am seven.', uz: 'Men yetti yoshdaman.', gap: 'am', wrong: ['is', 'are'] },
    ],
  },
  // 6-8 yosh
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
      { en: 'I have a brother.', uz: 'Mening akam bor.', gap: 'brother', wrong: ['yellow', 'four'] },
      { en: 'I have two eyes.', uz: 'Mening ikkita ko‘zim bor.', gap: 'two', wrong: ['cat', 'nose'] },
      { en: 'I have a blue hat.', uz: 'Menda ko‘k shlyapa bor.', gap: 'hat', wrong: ['happy', 'one'] },
    ],
  },
  {
    id: 'g-where', title: 'Qayerda?', description: 'in, on, under', pattern: 'in · on · under',
    tip: 'in ichida, on ustida, under tagida degani.',
    items: [
      { en: 'The cat is on the bed.', uz: 'Mushuk karavot ustida.', gap: 'on', wrong: ['in', 'under'], scenes: ['where:cat_on_bed', 'where:cat_under_bed', 'where:cat_beside_bed'] },
      { en: 'The ball is under the table.', uz: 'To‘p stol tagida.', gap: 'under', wrong: ['on', 'in'], scenes: ['where:ball_under_table', 'where:ball_on_table', 'where:ball_beside_table'] },
      { en: 'The book is in the bag.', uz: 'Kitob sumkaning ichida.', gap: 'in', wrong: ['on', 'under'], scenes: ['where:book_in_bag', 'where:book_on_bag', 'where:book_under_bag'] },
      { en: 'The key is on the chair.', uz: 'Kalit stul ustida.', gap: 'on', wrong: ['under', 'in'], scenes: ['where:key_on_chair', 'where:key_under_chair', 'where:key_beside_chair'] },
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
  // 9-11 yosh
  {
    id: 'g-to-be', title: 'to be', description: 'Kim? Qanday? Qayerda?', pattern: 'I am · He is · They are',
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
      { en: 'Were you at school on Friday?', uz: 'Juma kuni maktabda edingmi?', gap: 'Were', wrong: ['Was', 'Is'] },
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
  // 6+
  {
    id: 'g-he-she', title: 'U xursand', description: 'He va She haqida gapiramiz', pattern: 'He is ... · She is ...',
    tip: 'O‘g‘il bola haqida «He is ...», qiz bola haqida «She is ...» deymiz.',
    items: [
      { en: 'He is my brother.', uz: 'U mening akam.', gap: 'He', wrong: ['She', 'They'] },
      { en: 'She is my sister.', uz: 'U mening singlim.', gap: 'She', wrong: ['He', 'They'] },
      { en: 'My father is happy.', uz: 'Otam xursand.', gap: 'is', wrong: ['am', 'are'] },
      { en: 'My mother is sleepy.', uz: 'Onamning uyqusi kelgan.', gap: 'is', wrong: ['are', 'am'] },
    ],
  },
  // 6+
  {
    id: 'g-how-many', title: 'Nechta?', description: 'Bir nechta narsani sanaymiz', pattern: 'one cat · two cats',
    tip: 'Bittadan ko‘p narsa haqida gapirsang, so‘z oxiriga -s qo‘sh: one cat, two cats.',
    items: [
      { en: 'I see two cats.', uz: 'Men ikkita mushukni ko‘ryapman.', gap: 'cats', wrong: ['cat', 'the'] },
      { en: 'I have three apples.', uz: 'Menda uchta olma bor.', gap: 'apples', wrong: ['apple', 'an'] },
      { en: 'I see one dog.', uz: 'Men bitta itni ko‘ryapman.', gap: 'dog', wrong: ['dogs', 'are'] },
      { en: 'We have five balls.', uz: 'Bizda beshta to‘p bor.', gap: 'balls', wrong: ['ball', 'a'] },
    ],
  },
  // 6+
  {
    id: 'g-i-can', title: 'Men qila olaman', description: 'Nima qila olishingni ayt', pattern: 'I can ...',
    tip: 'Biror ishni qila olsang, «I can ...» deb ayt.',
    items: [
      { en: 'I can jump.', uz: 'Men sakray olaman.', gap: 'can', wrong: ['is', 'are'] },
      { en: 'I can sing a song.', uz: 'Men qo‘shiq ayta olaman.', gap: 'sing', wrong: ['sings', 'song'] },
      { en: 'A bird can fly.', uz: 'Qush ucha oladi.', gap: 'fly', wrong: ['flies', 'wing'] },
      { en: 'I can read this book.', uz: 'Men bu kitobni o‘qiy olaman.', gap: 'read', wrong: ['reads', 'red'] },
    ],
  },
  // 9+
  {
    id: 'g-my-your', title: 'Kimniki?', description: 'my, your, his, her', pattern: 'my · your · his · her · our · their',
    tip: 'Narsa kimniki ekanini shu so‘zlar aytadi. O‘g‘il bolaniki his, qiz bolaniki her.',
    items: [
      { en: 'My sister is looking for her book.', uz: 'Singlim o‘z kitobini qidiryapti.', gap: 'her', wrong: ['his', 'she'] },
      { en: 'Tom is looking for his bag.', uz: 'Tom o‘z sumkasini qidiryapti.', gap: 'his', wrong: ['her', 'he'] },
      { en: 'We love our school.', uz: 'Biz maktabimizni yaxshi ko‘ramiz.', gap: 'our', wrong: ['we', 'us'] },
      { en: 'What is your name?', uz: 'Isming nima?', gap: 'your', wrong: ['you', 'yours'] },
      { en: 'They are playing with their dog.', uz: 'Ular o‘z iti bilan o‘ynayapti.', gap: 'their', wrong: ['they', 'them'] },
    ],
  },
  // 9+
  {
    id: 'g-this-these', title: 'Bu va bular', description: 'this, that, these, those', pattern: 'this book · these books',
    tip: 'Yaqindagi bitta narsa this, ko‘p narsa these. Uzoqdagi bitta narsa that, ko‘p narsa those.',
    items: [
      { en: 'This apple is sweet.', uz: 'Bu olma shirin.', gap: 'This', wrong: ['These', 'Those'] },
      { en: 'These shoes are new.', uz: 'Bu poyabzallar yangi.', gap: 'These', wrong: ['This', 'That'] },
      { en: 'Look at that plane in the sky.', uz: 'Osmondagi anavi samolyotga qara.', gap: 'that', wrong: ['those', 'these'] },
      { en: 'Those mountains are very high.', uz: 'Anavi tog‘lar juda baland.', gap: 'Those', wrong: ['That', 'This'] },
      { en: 'Are these your pencils?', uz: 'Bular sening qalamlaringmi?', gap: 'these', wrong: ['this', 'that'] },
    ],
  },
  // 9+
  {
    id: 'g-do-you', title: 'Savol beramiz', description: 'do va does', pattern: 'Do you ...? · Does he ...?',
    tip: 'Savolda I, you, we, they bilan do, he, she, it bilan does turadi. Fe’lga -s qo‘shilmaydi.',
    items: [
      { en: 'Do you like ice cream?', uz: 'Muzqaymoqni yoqtirasanmi?', gap: 'Do', wrong: ['Does', 'Are'] },
      { en: 'Does she speak English?', uz: 'U inglizcha gapiradimi?', gap: 'Does', wrong: ['Do', 'Is'] },
      { en: 'Does your brother play chess?', uz: 'Akang shaxmat o‘ynaydimi?', gap: 'play', wrong: ['plays', 'playing'] },
      { en: 'I don’t eat meat.', uz: 'Men go‘sht yemayman.', gap: 'don’t', wrong: ['doesn’t', 'am not'] },
      { en: 'He doesn’t watch TV.', uz: 'U televizor ko‘rmaydi.', gap: 'doesn’t', wrong: ['don’t', 'isn’t'] },
    ],
  },
  // 9+
  {
    id: 'g-how-often', title: 'Qanchalik tez-tez?', description: 'always, often, sometimes, never', pattern: 'always · often · sometimes · never',
    tip: 'always doim, often tez-tez, sometimes ba’zan, never hech qachon degani. Bu so‘z fe’ldan oldin turadi.',
    items: [
      { en: 'I always brush my teeth at night.', uz: 'Kechqurun doim tishimni yuvaman.', gap: 'always', wrong: ['never', 'sometimes'] },
      { en: 'We sometimes eat fish.', uz: 'Biz ba’zan baliq yeymiz.', gap: 'sometimes', wrong: ['always', 'never'] },
      { en: 'She never drinks coffee.', uz: 'U hech qachon kofe ichmaydi.', gap: 'never', wrong: ['always', 'often'] },
      { en: 'My father often works late.', uz: 'Otam ko‘pincha kechgacha ishlaydi.', gap: 'often', wrong: ['never', 'much'] },
      { en: 'He is never late for school.', uz: 'U maktabga hech qachon kechikmaydi.', gap: 'never', wrong: ['always', 'often'] },
    ],
  },
  // 12+
  {
    id: 'g-have-to', title: 'Qilishim kerak', description: 'have to va don’t have to', pattern: 'have to + verb',
    tip: 'Biror ishni qilish majbur bo‘lsa have to, shart bo‘lmasa don’t have to ishlatiladi. He, she bilan has to bo‘ladi.',
    items: [
      { en: 'I have to get up early tomorrow.', uz: 'Ertaga erta turishim kerak.', gap: 'have', wrong: ['has', 'must', 'am'] },
      { en: 'She has to wear a uniform.', uz: 'U forma kiyishi kerak.', gap: 'has', wrong: ['have', 'is', 'must'] },
      { en: 'You don’t have to pay for children.', uz: 'Bolalar uchun to‘lash shart emas.', gap: 'don’t', wrong: ['doesn’t', 'aren’t', 'not'] },
      { en: 'Do we have to finish it today?', uz: 'Buni bugun tugatishimiz kerakmi?', gap: 'Do', wrong: ['Does', 'Are', 'Have'] },
      { en: 'My father had to work on Sunday.', uz: 'Otam yakshanba kuni ishlashiga to‘g‘ri keldi.', gap: 'had', wrong: ['has', 'have', 'was'] },
    ],
  },
  // 12+
  // 12+
  // 12+
  // 12+
  // 12+
  {
    id: 'g-can-i', title: 'Olsam bo‘ladimi?', description: 'Muloyim so‘raymiz', pattern: 'Can I have ..., please?',
    tip: 'Biror narsa so‘raganda «Can I have ..., please?» de. Berayotganda «Here you are» deyiladi.',
    items: [
      { en: 'Can I have an apple, please?', uz: 'Iltimos, olma olsam bo‘ladimi?', gap: 'have', wrong: ['am', 'is'] },
      { en: 'Here you are.', uz: 'Mana, marhamat.', gap: 'are', wrong: ['am', 'is'] },
      { en: 'Can I have some milk, please?', uz: 'Iltimos, sut bersangiz.', gap: 'Can', wrong: ['Am', 'Is'] },
      { en: 'Yes, please.', uz: 'Ha, iltimos.', gap: 'please', wrong: ['goodbye', 'sorry'] },
      { en: 'No, thank you.', uz: 'Yo‘q, rahmat.', gap: 'thank', wrong: ['please', 'sorry'] },
    ],
  },
  {
    id: 'g-would-like', title: 'Men xohlayman', description: 'Nima yeyishni xohlaysan?', pattern: 'I would like ...',
    tip: '«I would like ...» - «Men ... xohlardim» degani. «I want» dan muloyimroq.',
    items: [
      { en: 'I would like an egg.', uz: 'Men tuxum xohlardim.', gap: 'would', wrong: ['am', 'is'] },
      { en: 'Would you like some soup?', uz: 'Sho‘rva ichasanmi?', gap: 'like', wrong: ['have', 'are'] },
      { en: 'I would like some rice, please.', uz: 'Iltimos, menga guruch bersangiz.', gap: 'like', wrong: ['likes', 'am'] },
      { en: 'Would you like a banana?', uz: 'Banan yeysanmi?', gap: 'Would', wrong: ['Are', 'Is'] },
    ],
  },
  {
    id: 'g-some', title: 'Biroz va ko‘p', description: 'Bir nechta narsa haqida gapiramiz', pattern: 'some · a lot of',
    tip: '«Some» - biroz yoki bir nechta, «a lot of» - ko‘p degani.',
    items: [
      { en: 'I have some bread.', uz: 'Menda biroz non bor.', gap: 'some', wrong: ['two', 'an'] },
      { en: 'She has a lot of apples.', uz: 'Uning ko‘p olmasi bor.', gap: 'lot', wrong: ['some', 'two'] },
      { en: 'We have some eggs.', uz: 'Bizda bir nechta tuxum bor.', gap: 'eggs', wrong: ['egg', 'milk'] },
      { en: 'I have a lot of friends.', uz: 'Mening ko‘p do‘stim bor.', gap: 'friends', wrong: ['friend', 'milk'] },
    ],
  },
  {
    id: 'g-children', title: 'Bitta va ko‘p', description: 'Ko‘plikda o‘zgaradigan so‘zlar', pattern: 'one man · two men',
    tip: 'Ba’zi so‘zlar ko‘plikda -s olmaydi, o‘zi o‘zgaradi: man - men, child - children, foot - feet.',
    items: [
      { en: 'I see two men.', uz: 'Men ikkita erkakni ko‘ryapman.', gap: 'men', wrong: ['man', 'mans'] },
      { en: 'Three women are in the shop.', uz: 'Do‘konda uchta ayol bor.', gap: 'women', wrong: ['woman', 'womans'] },
      { en: 'The children are in the garden.', uz: 'Bolalar bog‘da.', gap: 'children', wrong: ['child', 'childs'] },
      { en: 'I have two feet.', uz: 'Mening ikkita oyog‘im bor.', gap: 'feet', wrong: ['foot', 'foots'] },
      { en: 'The cat sees three mice.', uz: 'Mushuk uchta sichqonni ko‘ryapti.', gap: 'mice', wrong: ['mouse', 'mouses'] },
    ],
  },
  {
    id: 'g-next-to', title: 'Qayerda turibdi?', description: 'Yana joy so‘zlari', pattern: 'next to · behind · between · in front of',
    tip: 'Next to - yonida, behind - orqasida, between - orasida, in front of - oldida.',
    items: [
      { en: 'The chair is next to the desk.', uz: 'Stul yozuv stoli yonida.', gap: 'next', wrong: ['behind', 'between'] },
      { en: 'The cat is behind the door.', uz: 'Mushuk eshik orqasida.', gap: 'behind', wrong: ['between', 'on'] },
      { en: 'The ball is between two boxes.', uz: 'To‘p ikkita quti orasida.', gap: 'between', wrong: ['behind', 'under'] },
      { en: 'The dog is in front of the house.', uz: 'It uy oldida.', gap: 'front', wrong: ['behind', 'between'] },
    ],
  },
  {
    id: 'g-mine', title: 'Bu kimniki?', description: 'Narsa kimniki ekanini aytamiz', pattern: 'mine · yours · his · hers',
    tip: '«This is my pen» o‘rniga «This pen is mine» desa ham bo‘ladi.',
    items: [
      { en: 'This pen is mine.', uz: 'Bu ruchka meniki.', gap: 'mine', wrong: ['my', 'me'] },
      { en: 'Is this bag yours?', uz: 'Bu sumka senikimi?', gap: 'yours', wrong: ['your', 'you'] },
      { en: 'The blue coat is hers.', uz: 'Ko‘k palto uniki.', gap: 'hers', wrong: ['her', 'she'] },
      { en: 'Whose is this pencil?', uz: 'Bu qalam kimniki?', gap: 'Whose', wrong: ['Who', 'What'] },
      { en: 'This house is ours.', uz: 'Bu uy bizniki.', gap: 'ours', wrong: ['our', 'we'] },
    ],
  },
  {
    id: 'g-do-this', title: 'O‘qituvchi aytadi', description: 'Topshiriqlarni tushunamiz', pattern: 'Open ... · Don’t ...',
    tip: 'Biror ishni buyurganda gap fe’l bilan boshlanadi. Taqiqlaganda oldiga «Don’t» qo‘yiladi.',
    items: [
      { en: 'Open your books, please.', uz: 'Iltimos, kitoblaringizni oching.', gap: 'Open', wrong: ['Look', 'Listen'] },
      { en: 'Listen and draw.', uz: 'Tingla va chiz.', gap: 'draw', wrong: ['book', 'red'] },
      { en: 'Put the pencil on the desk.', uz: 'Qalamni yozuv stoliga qo‘y.', gap: 'Put', wrong: ['Listen', 'Say'] },
      { en: 'Don’t close the door.', uz: 'Eshikni yopma.', gap: 'close', wrong: ['look', 'listen'] },
      { en: 'Write your name here.', uz: 'Ismingni shu yerga yoz.', gap: 'Write', wrong: ['Sit', 'Stand'] },
    ],
  },
  {
    id: 'g-lets', title: 'Kel, o‘ynaymiz!', description: 'Birga ish qilishni taklif qilamiz', pattern: 'Let’s ...',
    tip: '«Let’s ...» - «Kel, birga ...» degani. Undan keyin fe’lning o‘zi keladi.',
    items: [
      { en: 'Let’s play football!', uz: 'Kel, futbol o‘ynaymiz!', gap: 'play', wrong: ['plays', 'playing'] },
      { en: 'Let’s go to the park.', uz: 'Kel, parkka boramiz.', gap: 'go', wrong: ['goes', 'going'] },
      { en: 'Let’s sing a song.', uz: 'Kel, qo‘shiq aytamiz.', gap: 'sing', wrong: ['sings', 'singing'] },
      { en: 'OK, let’s go to sleep.', uz: 'Xo‘p, kel, uxlaymiz.', gap: 'go', wrong: ['goes', 'going'] },
      { en: 'Let’s make a kite!', uz: 'Kel, varrak yasaymiz!', gap: 'make', wrong: ['makes', 'making'] },
    ],
  },
  {
    id: 'g-like-ing', title: 'Nima qilishni yoqtirasan?', description: 'Sevimli mashg‘ulotlar', pattern: 'like + -ing',
    tip: 'Qilishni yoqtirgan ishingni «I like» dan keyin -ing bilan ayt.',
    items: [
      { en: 'I like swimming.', uz: 'Men suzishni yoqtiraman.', gap: 'swimming', wrong: ['swim', 'swims'] },
      { en: 'She likes singing.', uz: 'U qo‘shiq aytishni yoqtiradi.', gap: 'singing', wrong: ['sing', 'sings'] },
      { en: 'We like playing in the park.', uz: 'Biz parkda o‘ynashni yoqtiramiz.', gap: 'playing', wrong: ['play', 'plays'] },
      { en: 'I enjoy skateboarding.', uz: 'Skeytbord uchish menga zavq beradi.', gap: 'skateboarding', wrong: ['skateboard', 'skateboards'] },
      { en: 'Do you like drawing?', uz: 'Rasm chizishni yoqtirasanmi?', gap: 'drawing', wrong: ['draw', 'draws'] },
    ],
  },
  {
    id: 'g-which', title: 'Kim va qaysi?', description: 'Yana savol so‘zlari', pattern: 'Who ...? · Which ...?',
    tip: 'Who - kim, which - qaysi. Bir nechtasidan bittasini so‘rasang, «which» de.',
    items: [
      { en: 'Who is that man?', uz: 'Anavi erkak kim?', gap: 'Who', wrong: ['What', 'Where'] },
      { en: 'Which is your bag?', uz: 'Sening sumkang qaysi?', gap: 'Which', wrong: ['Who', 'Where'] },
      { en: 'Who are those children?', uz: 'Anavi bolalar kim?', gap: 'Who', wrong: ['Which', 'What'] },
      { en: 'Which bus goes to the zoo?', uz: 'Qaysi avtobus hayvonot bog‘iga boradi?', gap: 'Which', wrong: ['Who', 'How'] },
    ],
  },
  {
    id: 'g-and-but', title: 'Va, lekin, yoki', description: 'Ikkita gapni bog‘laymiz', pattern: 'and · but · or',
    tip: 'And - va, but - lekin, or - yoki.',
    items: [
      { en: 'I have a cat and a dog.', uz: 'Mening mushugim va itim bor.', gap: 'and', wrong: ['but', 'or'] },
      { en: 'I like tea but I don’t like coffee.', uz: 'Men choyni yoqtiraman, lekin qahvani yoqtirmayman.', gap: 'but', wrong: ['and', 'or'] },
      { en: 'Is it a boy or a girl?', uz: 'U o‘g‘il bolami yoki qiz bolami?', gap: 'or', wrong: ['and', 'but'] },
      { en: 'It is small but very fast.', uz: 'U kichkina, lekin juda tez.', gap: 'but', wrong: ['or', 'and'] },
    ],
  },
  {
    id: 'g-have-got', title: 'Senda bormi?', description: '«Bor» deyishning yana bir usuli', pattern: 'have got · has got',
    tip: '«I have a cat» va «I have got a cat» bir xil ma’noda. He va she bilan «has got» deyiladi.',
    items: [
      { en: 'Have you got a pet?', uz: 'Senda uy jonivori bormi?', gap: 'got', wrong: ['get', 'am'] },
      { en: 'I have got lots of toys.', uz: 'Mening juda ko‘p o‘yinchoqlarim bor.', gap: 'have', wrong: ['has', 'am'] },
      { en: 'She has got new clothes.', uz: 'Uning yangi kiyimlari bor.', gap: 'has', wrong: ['have', 'is'] },
      { en: 'He hasn’t got a dog.', uz: 'Uning iti yo‘q.', gap: 'hasn’t', wrong: ['haven’t', 'isn’t'] },
    ],
  },
  {
    id: 'g-mr-mrs', title: 'Janob va xonim', description: 'Kattalarga murojaat qilamiz', pattern: 'Mr · Mrs · Miss',
    tip: 'Erkak o‘qituvchi - Mr, turmush qurgan ayol - Mrs, qiz bola yoki yosh ayol - Miss. Keyin familiya aytiladi.',
    items: [
      { en: 'Mr Green is my teacher.', uz: 'Janob Grin - mening o‘qituvchim.', gap: 'Mr', wrong: ['My', 'Me'] },
      { en: 'Good morning, Mrs Brown!', uz: 'Xayrli tong, Braun xonim!', gap: 'Mrs', wrong: ['My', 'Mr'] },
      { en: 'Miss White is my cousin.', uz: 'Miss Uayt - mening amakivachcham.', gap: 'cousin', wrong: ['book', 'desk'] },
      { en: 'Pardon? Say it again, please.', uz: 'Nima dedingiz? Iltimos, yana ayting.', gap: 'Pardon', wrong: ['Hello', 'Goodbye'] },
      { en: 'This classroom is theirs.', uz: 'Bu sinf xonasi ularniki.', gap: 'theirs', wrong: ['they', 'them'] },
    ],
  },
  {
    id: 'g-tick', title: 'Topshiriqni bajaramiz', description: 'Kitobdagi topshiriq so‘zlari', pattern: 'Tick ... · Complete ...',
    tip: 'To‘g‘ri javobga belgi qo‘yish - tick, xato javobga x qo‘yish - put a cross, gapni to‘ldirish - complete.',
    items: [
      { en: 'Tick the correct answer.', uz: 'To‘g‘ri javobga belgi qo‘y.', gap: 'Tick', wrong: ['Eat', 'Drink'] },
      { en: 'Put a cross next to the wrong answer.', uz: 'Xato javob yoniga x belgisini qo‘y.', gap: 'cross', wrong: ['cat', 'chair'] },
      { en: 'Complete the sentence.', uz: 'Gapni to‘ldir.', gap: 'Complete', wrong: ['Close', 'Sleep'] },
      { en: 'Look at the example.', uz: 'Namunaga qara.', gap: 'example', wrong: ['animal', 'apple'] },
      { en: 'This is part two.', uz: 'Bu ikkinchi qism.', gap: 'part', wrong: ['page', 'pen'] },
      { en: 'My name is Anna, with a double N.', uz: 'Ismim Anna, ikkita N bilan.', gap: 'double', wrong: ['two', 'long'] },
    ],
  },
  {
    id: 'g-me-too', title: 'Menga ham!', description: 'Gapga qo‘shilamiz va maqtaymiz', pattern: 'Me too! · What a ...!',
    tip: 'Fikringiz bir xil bo‘lsa «Me too!» de. Maqtash uchun «What a ...!» de.',
    items: [
      { en: 'I like football. Me too!', uz: 'Men futbolni yoqtiraman. Men ham!', gap: 'Me', wrong: ['My', 'I'] },
      { en: 'What a great picture!', uz: 'Qanday zo‘r rasm!', gap: 'What', wrong: ['Who', 'Where'] },
      { en: 'Your painting is fantastic!', uz: 'Chizgan rasming ajoyib!', gap: 'fantastic', wrong: ['dirty', 'sad'] },
      { en: 'What a cool skateboard!', uz: 'Qanday zo‘r skeytbord!', gap: 'cool', wrong: ['sad', 'angry'] },
    ],
  },
  {
    id: 'g-before-after', title: 'Oldin va keyin', description: 'Kunimizni tartib bilan aytamiz', pattern: 'before · after · then',
    tip: 'Before - oldin, after - keyin, then - so‘ng.',
    items: [
      { en: 'I wash my hands before lunch.', uz: 'Tushlikdan oldin qo‘limni yuvaman.', gap: 'before', wrong: ['then', 'on'] },
      { en: 'We play after school.', uz: 'Maktabdan keyin o‘ynaymiz.', gap: 'after', wrong: ['then', 'in'] },
      { en: 'I get undressed, then I have a shower.', uz: 'Yechinaman, so‘ng dush qabul qilaman.', gap: 'then', wrong: ['before', 'after'] },
      { en: 'Brush your teeth before you go to bed.', uz: 'Uxlashdan oldin tishingni yuv.', gap: 'before', wrong: ['after', 'then'] },
      { en: 'What do you do after breakfast?', uz: 'Nonushtadan keyin nima qilasan?', gap: 'after', wrong: ['then', 'at'] },
    ],
  },
  {
    id: 'g-called', title: 'Uning oti nima?', description: 'Nomlarni aytamiz', pattern: 'is called ...',
    tip: 'Biror narsaning nomini «It is called ...» bilan aytamiz.',
    items: [
      { en: 'My dog is called Max.', uz: 'Itimning oti Maks.', gap: 'called', wrong: ['call', 'calls'] },
      { en: 'A baby dog is called a puppy.', uz: 'Itning bolasi kuchukcha deyiladi.', gap: 'is', wrong: ['are', 'am'] },
      { en: 'What is this animal called?', uz: 'Bu hayvon nima deb ataladi?', gap: 'called', wrong: ['call', 'name'] },
      { en: 'The twins are called Tom and Tim.', uz: 'Egizaklarning ismi Tom va Tim.', gap: 'are', wrong: ['is', 'am'] },
    ],
  },
  {
    id: 'g-must', title: 'Shart!', description: 'Qoidalarni aytamiz', pattern: 'must · mustn’t',
    tip: 'Must - albatta qilish kerak, mustn’t - mumkin emas. Undan keyin fe’lning o‘zi keladi.',
    items: [
      { en: 'You must wear a helmet.', uz: 'Shlem kiyishing shart.', gap: 'must', wrong: ['mustn’t', 'are'] },
      { en: 'You mustn’t run on the stairs.', uz: 'Zinapoyada yugurish mumkin emas.', gap: 'mustn’t', wrong: ['must', 'are'] },
      { en: 'I must do my homework.', uz: 'Uy vazifamni bajarishim shart.', gap: 'do', wrong: ['does', 'doing'] },
      { en: 'We mustn’t be late.', uz: 'Kechikishimiz mumkin emas.', gap: 'be', wrong: ['is', 'are'] },
      { en: 'Must I go to bed now?', uz: 'Hozir uxlashim shartmi?', gap: 'Must', wrong: ['Am', 'Do'] },
      { en: 'You mustn’t break the cups.', uz: 'Chashkalarni sindirish mumkin emas.', gap: 'break', wrong: ['breaks', 'breaking'] },
    ],
  },
  {
    id: 'g-how-much', title: 'Qancha va necha marta?', description: 'Miqdor va vaqtni so‘raymiz', pattern: 'How much ...? · How often ...?',
    tip: 'How much - qancha (suv, pul), how many - nechta, how often - qanchalik tez-tez.',
    items: [
      { en: 'How much milk do we need?', uz: 'Bizga qancha sut kerak?', gap: 'much', wrong: ['many', 'often'] },
      { en: 'How often do you have a shower?', uz: 'Dushni qanchalik tez-tez qabul qilasan?', gap: 'often', wrong: ['much', 'many'] },
      { en: 'How many tickets do you want?', uz: 'Nechta chipta kerak?', gap: 'many', wrong: ['much', 'often'] },
      { en: 'How much is this scarf?', uz: 'Bu sharf qancha turadi?', gap: 'much', wrong: ['many', 'often'] },
    ],
  },
  {
    id: 'g-want-to', title: 'Nima qilmoqchisan?', description: 'Istaklarimizni aytamiz', pattern: 'want to + verb',
    tip: 'Biror ish qilishni xohlasang, «I want to» dan keyin fe’lning o‘zini ayt.',
    items: [
      { en: 'I want to go home.', uz: 'Uyga ketmoqchiman.', gap: 'go', wrong: ['goes', 'going'] },
      { en: 'She wants to buy a present.', uz: 'U sovg‘a sotib olmoqchi.', gap: 'wants', wrong: ['want', 'wanting'] },
      { en: 'Do you want to play outside?', uz: 'Tashqarida o‘ynashni xohlaysanmi?', gap: 'play', wrong: ['plays', 'playing'] },
      { en: 'My mum wants me to help her.', uz: 'Oyim unga yordam berishimni xohlaydi.', gap: 'help', wrong: ['helps', 'helping'] },
      { en: 'He started to laugh.', uz: 'U kula boshladi.', gap: 'laugh', wrong: ['laughs', 'laughed'] },
    ],
  },
  {
    id: 'g-matter', title: 'Nima bo‘ldi?', description: 'Holini so‘raymiz va yordam beramiz', pattern: 'What’s the matter?',
    tip: 'Kimdir xafa yoki kasal bo‘lsa, «What’s the matter?» deb so‘ra.',
    items: [
      { en: 'What’s the matter, Daisy?', uz: 'Nima bo‘ldi, Deyzi?', gap: 'matter', wrong: ['name', 'time'] },
      { en: 'I’ve got a stomach-ache.', uz: 'Qornim og‘riyapti.', gap: 'got', wrong: ['get', 'have'] },
      { en: 'Are you all right?', uz: 'Hammasi joyidami?', gap: 'right', wrong: ['bad', 'late'] },
      { en: 'I hurt my leg yesterday.', uz: 'Kecha oyog‘imni og‘ritib oldim.', gap: 'hurt', wrong: ['hurts', 'hurting'] },
      { en: 'Come on, let’s sit down.', uz: 'Qani, kel, o‘tiramiz.', gap: 'on', wrong: ['in', 'at'] },
    ],
  },
  {
    id: 'g-because', title: 'Nega? Chunki...', description: 'Sababini aytamiz', pattern: 'Why ...? · because ...',
    tip: 'Why - nega, because - chunki.',
    items: [
      { en: 'Why are you wet?', uz: 'Nega ho‘lsan?', gap: 'Why', wrong: ['Who', 'Where'] },
      { en: 'I am wet because it is raining.', uz: 'Yomg‘ir yog‘ayotgani uchun ho‘lman.', gap: 'because', wrong: ['but', 'or'] },
      { en: 'She is happy because it is her birthday.', uz: 'U xursand, chunki bugun tug‘ilgan kuni.', gap: 'because', wrong: ['or', 'but'] },
      { en: 'Why is the baby crying?', uz: 'Chaqaloq nega yig‘layapti?', gap: 'Why', wrong: ['Which', 'Who'] },
      { en: 'We went home because we were tired.', uz: 'Charchaganimiz uchun uyga ketdik.', gap: 'because', wrong: ['but', 'then'] },
    ],
  },
  {
    id: 'g-shall', title: 'Yordam beraymi?', description: 'Yordam taklif qilamiz', pattern: 'Shall I ...?',
    tip: '«Shall I ...?» - «... qilaymi?» degani.',
    items: [
      { en: 'Shall I help you?', uz: 'Senga yordam beraymi?', gap: 'Shall', wrong: ['Am', 'Do'] },
      { en: 'Shall I bring you a glass of water?', uz: 'Bir stakan suv olib kelaymi?', gap: 'bring', wrong: ['brings', 'bringing'] },
      { en: 'Shall I open the window?', uz: 'Derazani ochaymi?', gap: 'open', wrong: ['opens', 'opening'] },
      { en: 'Shall I carry your bag, Grandma?', uz: 'Sumkangizni ko‘tarib boraymi, buvijon?', gap: 'carry', wrong: ['carries', 'carrying'] },
    ],
  },
  {
    id: 'g-another', title: 'Yana bitta, ikkalasi, hammasi', description: 'Miqdor so‘zlari', pattern: 'another · both · all · any',
    tip: 'Another - yana bitta, both - ikkalasi, all - hammasi, any - savol va inkorda.',
    items: [
      { en: 'Can I have another pancake?', uz: 'Yana bitta quymoq olsam bo‘ladimi?', gap: 'another', wrong: ['both', 'all'] },
      { en: 'Both my sisters are blond.', uz: 'Ikkala opam ham sariq sochli.', gap: 'Both', wrong: ['Another', 'Any'] },
      { en: 'All the plates are clean.', uz: 'Hamma likopchalar toza.', gap: 'All', wrong: ['Another', 'Any'] },
      { en: 'Is there any sauce?', uz: 'Qayla bormi?', gap: 'any', wrong: ['both', 'another'] },
      { en: 'There is only one cup.', uz: 'Faqat bitta chashka bor.', gap: 'only', wrong: ['any', 'both'] },
    ],
  },
  {
    id: 'g-think', title: 'Menimcha...', description: 'Fikrimizni aytamiz', pattern: 'I think ... · I know ...',
    tip: 'Fikringni «I think ...», aniq bilganingni «I know ...» bilan ayt.',
    items: [
      { en: 'I think he is very nice.', uz: 'Menimcha, u juda yoqimli.', gap: 'think', wrong: ['thinks', 'thinking'] },
      { en: 'I know this village well.', uz: 'Men bu qishloqni yaxshi bilaman.', gap: 'know', wrong: ['knows', 'knowing'] },
      { en: 'Do you think it is difficult?', uz: 'Sencha, bu qiyinmi?', gap: 'think', wrong: ['thinks', 'thinking'] },
      { en: 'She thinks the film is boring.', uz: 'Uningcha, film zerikarli.', gap: 'thinks', wrong: ['think', 'thinking'] },
      { en: 'I think this is a beautiful place.', uz: 'Menimcha, bu go‘zal joy.', gap: 'think', wrong: ['thinks', 'thinking'] },
      { en: 'I know the name of this country.', uz: 'Men bu mamlakatning nomini bilaman.', gap: 'know', wrong: ['knows', 'knowing'] },
    ],
  },
  {
    id: 'g-how-about', title: 'Borsak-chi?', description: 'Taklif qilamiz', pattern: 'How about ...? · What about ...?',
    tip: 'Taklif uchun «How about ...?» de. Fe’l bo‘lsa, -ing qo‘shiladi.',
    items: [
      { en: 'How about going to the cinema?', uz: 'Kinoga borsak-chi?', gap: 'going', wrong: ['go', 'goes'] },
      { en: 'What about a picnic on Sunday?', uz: 'Yakshanba kuni piknik qilsak-chi?', gap: 'about', wrong: ['with', 'from'] },
      { en: 'How about playing outside?', uz: 'Tashqarida o‘ynasak-chi?', gap: 'playing', wrong: ['play', 'plays'] },
      { en: 'Good idea! Let’s go.', uz: 'Zo‘r fikr! Ketdik.', gap: 'idea', wrong: ['map', 'film'] },
    ],
  },
  {
    id: 'g-to-buy', title: 'Nima uchun?', description: 'Maqsadimizni aytamiz', pattern: 'to + verb',
    tip: 'Nima uchun borganingni «to» va fe’l bilan ayt: I went to the shop to buy bread.',
    items: [
      { en: 'I went to the shop to buy bread.', uz: 'Non sotib olgani do‘konga bordim.', gap: 'buy', wrong: ['buys', 'bought'] },
      { en: 'We go to the park to skate.', uz: 'Konkida uchgani parkka boramiz.', gap: 'skate', wrong: ['skates', 'skated'] },
      { en: 'She came to help us.', uz: 'U bizga yordam bergani keldi.', gap: 'help', wrong: ['helps', 'helped'] },
      { en: 'He stopped to look at the map.', uz: 'U xaritaga qarash uchun to‘xtadi.', gap: 'look', wrong: ['looks', 'looked'] },
      { en: 'Excuse me, where is the town centre?', uz: 'Kechirasiz, shahar markazi qayerda?', gap: 'Excuse', wrong: ['Say', 'Tell'] },
    ],
  },
  {
    id: 'g-could', title: 'Qila olardim', description: 'O‘tmishda nima qila olardik?', pattern: 'could · couldn’t',
    tip: 'Could - «can» ning o‘tgan zamoni: qila olardi. Couldn’t - qila olmasdi.',
    items: [
      { en: 'I could swim when I was five.', uz: 'Besh yoshimda suza olardim.', gap: 'could', wrong: ['can', 'am'] },
      { en: 'We could see the lake from the train.', uz: 'Poyezddan ko‘lni ko‘ra olardik.', gap: 'see', wrong: ['saw', 'sees'] },
      { en: 'She couldn’t find her ticket.', uz: 'U chiptasini topa olmadi.', gap: 'couldn’t', wrong: ['can’t', 'isn’t'] },
      { en: 'He couldn’t climb the tree.', uz: 'U daraxtga chiqa olmadi.', gap: 'climb', wrong: ['climbs', 'climbed'] },
    ],
  },
  {
    id: 'g-who-which', title: 'Qaysi biri haqida?', description: 'Ikki gapni bitta qilamiz', pattern: 'who · which · where',
    tip: 'Odam haqida who, narsa haqida which, joy haqida where ishlatiladi.',
    items: [
      { en: 'This is the girl who can fix bikes.', uz: 'Bu velosiped tuzata oladigan qiz.', gap: 'who', wrong: ['which', 'where'] },
      { en: 'That is the parrot which can talk.', uz: 'Anavi - gapira oladigan to‘ti.', gap: 'which', wrong: ['who', 'where'] },
      { en: 'This is the house where I live.', uz: 'Bu men yashaydigan uy.', gap: 'where', wrong: ['who', 'which'] },
      { en: 'I have an uncle who drives a bus.', uz: 'Mening avtobus haydaydigan amakim bor.', gap: 'who', wrong: ['where', 'which'] },
      { en: 'This is the lake where we swim.', uz: 'Bu biz suzadigan ko‘l.', gap: 'where', wrong: ['who', 'which'] },
      { en: 'A grown-up is a person who is not a child.', uz: 'Katta odam - bola bo‘lmagan odam.', gap: 'who', wrong: ['which', 'where'] },
    ],
  },
  {
    id: 'g-good-at', title: 'Nimaga ustasan?', description: 'Qobiliyatimizni aytamiz', pattern: 'good at ...',
    tip: 'Yaxshi uddalaydigan ishingni «I am good at ...» bilan ayt. Fe’lga -ing qo‘shiladi.',
    items: [
      { en: 'I am good at swimming.', uz: 'Men yaxshi suzaman.', gap: 'swimming', wrong: ['swim', 'swims'] },
      { en: 'She is good at tennis.', uz: 'U tennisni yaxshi o‘ynaydi.', gap: 'at', wrong: ['in', 'on'] },
      { en: 'He is bad at singing.', uz: 'U qo‘shiqni yaxshi ayta olmaydi.', gap: 'singing', wrong: ['sing', 'sings'] },
      { en: 'What are you good at?', uz: 'Sen nimaga ustasan?', gap: 'good', wrong: ['well', 'best'] },
      { en: 'You need more practice.', uz: 'Ko‘proq mashq qilishing kerak.', gap: 'practice', wrong: ['player', 'score'] },
    ],
  },
  {
    id: 'g-quickly', title: 'Qanday qilyapti?', description: 'Ish qanday bajarilishini aytamiz', pattern: 'quick → quickly',
    tip: 'Sifatga -ly qo‘shilsa, ish qanday bajarilishini bildiradi: slow - slowly. Good o‘zgaradi: well.',
    items: [
      { en: 'The snail moves slowly.', uz: 'Shilliqqurt sekin harakatlanadi.', gap: 'slowly', wrong: ['slow', 'quickly'] },
      { en: 'Carry the glasses carefully.', uz: 'Stakanlarni ehtiyotkorlik bilan ko‘tar.', gap: 'carefully', wrong: ['careful', 'badly'] },
      { en: 'He sang very loudly.', uz: 'U juda baland ovozda kuyladi.', gap: 'loudly', wrong: ['loud', 'noise'] },
      { en: 'She speaks English well.', uz: 'U inglizcha yaxshi gapiradi.', gap: 'well', wrong: ['good', 'bad'] },
      { en: 'We played badly but it was fun.', uz: 'Biz yomon o‘ynadik, lekin qiziq bo‘ldi.', gap: 'badly', wrong: ['bad', 'good'] },
      { en: 'The horse ran quickly round the field.', uz: 'Ot dala atrofida tez chopdi.', gap: 'quickly', wrong: ['quick', 'slow'] },
    ],
  },
  {
    id: 'g-everyone', title: 'Hamma va hech narsa', description: 'Kim va nima ekanini aniq aytmaymiz', pattern: 'everyone · someone · something · nothing',
    tip: 'Everyone - hamma, someone - kimdir, something - nimadir, nothing - hech narsa.',
    items: [
      { en: 'Everyone is at the party.', uz: 'Hamma bazmda.', gap: 'Everyone', wrong: ['Nothing', 'Something'] },
      { en: 'There is someone at the door.', uz: 'Eshik oldida kimdir bor.', gap: 'someone', wrong: ['something', 'nothing'] },
      { en: 'I want to eat something sweet.', uz: 'Shirin narsa yegim kelyapti.', gap: 'something', wrong: ['someone', 'everyone'] },
      { en: 'There is nothing in the box.', uz: 'Qutida hech narsa yo‘q.', gap: 'nothing', wrong: ['someone', 'everyone'] },
      { en: 'Everything is all right.', uz: 'Hammasi joyida.', gap: 'Everything', wrong: ['Someone', 'Everyone'] },
      { en: 'Everyone in my family has fair hair.', uz: 'Oilamizda hammaning sochi och rangda.', gap: 'Everyone', wrong: ['Something', 'Nothing'] },
    ],
  },
  {
    id: 'g-when-past', title: 'O‘shanda...', description: 'Bir vaqtda bo‘lgan ishlar', pattern: 'When ..., ...',
    tip: '«When» bilan ikki ishni bog‘laymiz: When he got home, he had dinner.',
    items: [
      { en: 'When he got home, he had his dinner.', uz: 'Uyga kelgach, u kechki ovqatini yedi.', gap: 'When', wrong: ['Why', 'Who'] },
      { en: 'I was happy when I saw the puppy.', uz: 'Kuchukchani ko‘rib xursand bo‘ldim.', gap: 'when', wrong: ['who', 'which'] },
      { en: 'When it rains, we stay inside.', uz: 'Yomg‘ir yog‘sa, ichkarida qolamiz.', gap: 'When', wrong: ['Where', 'Who'] },
      { en: 'The cat ran out of the house when I came back.', uz: 'Qaytib kelganimda, mushuk uydan yugurib chiqib ketdi.', gap: 'out', wrong: ['on', 'at'] },
      { en: 'We walked along the road and into the forest.', uz: 'Biz yo‘l bo‘ylab yurib, o‘rmonga kirdik.', gap: 'into', wrong: ['off', 'from'] },
    ],
  },
  {
    id: 'g-worse', title: 'Yaxshiroq va yomonroq', description: 'Alohida o‘zgaradigan so‘zlar', pattern: 'better · best · worse · worst',
    tip: 'Good - better - best. Bad - worse - worst. Bular -er va -est olmaydi.',
    items: [
      { en: 'My cold is worse today.', uz: 'Shamollashim bugun yomonroq.', gap: 'worse', wrong: ['bad', 'worst'] },
      { en: 'This is the best café in town.', uz: 'Bu shaharchadagi eng yaxshi kafe.', gap: 'best', wrong: ['better', 'good'] },
      { en: 'It was the worst day of the week.', uz: 'Bu haftaning eng yomon kuni bo‘ldi.', gap: 'worst', wrong: ['worse', 'bad'] },
      { en: 'Which film do you like best?', uz: 'Qaysi film senga eng ko‘p yoqadi?', gap: 'best', wrong: ['better', 'well'] },
      { en: 'She sings better than me.', uz: 'U mendan yaxshiroq kuylaydi.', gap: 'better', wrong: ['best', 'good'] },
    ],
  },
];

export function getPhraseLesson(id: string) {
  return phraseLessons.find((lesson) => lesson.id === id);
}
