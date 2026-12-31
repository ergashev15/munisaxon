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
];

export function getPhraseLesson(id: string) {
  return phraseLessons.find((lesson) => lesson.id === id);
}
