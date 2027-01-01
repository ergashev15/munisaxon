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
      { en: 'What is your name?', uz: 'Isming nima?', gap: 'name', wrong: ['hello', 'please'] },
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
      { en: 'This is a cat.', uz: 'Bu mushuk.', gap: 'cat', wrong: ['red', 'hello'] },
      { en: 'This is a book.', uz: 'Bu kitob.', gap: 'book', wrong: ['blue', 'thanks'] },
      { en: 'This is my mother.', uz: 'Bu mening onam.', gap: 'mother', wrong: ['ball', 'red'] },
      { en: 'This is a red ball.', uz: 'Bu qizil to‘p.', gap: 'red', wrong: ['cat', 'book'] },
    ],
  },
  {
    id: 'g-i-like', title: 'Menga yoqadi', description: 'Nimani yoqtirishingni ayt', pattern: 'I like ...',
    tip: 'Yoqtirgan narsangni «I like ...» bilan ayt. Bir nechta narsa bo‘lsa, so‘z oxiriga -s qo‘shiladi.',
    items: [
      { en: 'I like apples.', uz: 'Men olmalarni yoqtiraman.', gap: 'like', wrong: ['am', 'is'] },
      { en: 'I like milk.', uz: 'Men sutni yoqtiraman.', gap: 'milk', wrong: ['happy', 'six'] },
      { en: 'I like my dog.', uz: 'Men itimni yoqtiraman.', gap: 'dog', wrong: ['green', 'hello'] },
      { en: 'I like red cherries.', uz: 'Men qizil giloslarni yoqtiraman.', gap: 'cherries', wrong: ['seven', 'blue'] },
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
      { en: 'My shoes are black.', uz: 'Poyabzalim qora.', gap: 'black', wrong: ['three', 'five'] },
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
      { en: 'There are three books on the table.', uz: 'Stol ustida uchta kitob bor.', gap: 'are', wrong: ['is', 'am'] },
      { en: 'There is a playground at our school.', uz: 'Maktabimizda o‘yin maydonchasi bor.', gap: 'playground', wrong: ['playgrounds', 'two'] },
      { en: 'There are many trees here.', uz: 'Bu yerda daraxtlar ko‘p.', gap: 'trees', wrong: ['tree', 'a tree'] },
      { en: 'Is there a beach here?', uz: 'Bu yerda sohil bormi?', gap: 'there', wrong: ['this', 'it'] },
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
      { en: 'I go to bed at nine.', uz: 'Men soat to‘qqizda uxlagani yotaman.', gap: 'go', wrong: ['goes', 'going'] },
      { en: 'I go home with my mum.', uz: 'Men uyga oyim bilan boraman.', gap: 'home', wrong: ['book', 'music'] },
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
      { en: 'My phone is better than yours.', uz: 'Mening telefonim senikidan yaxshiroq.', gap: 'better', wrong: ['good', 'best'] },
      { en: 'It is the tallest building in the city.', uz: 'Bu shahardagi eng baland bino.', gap: 'tallest', wrong: ['taller', 'tall', 'more tall'] },
    ],
  },
  // 6+
  {
    id: 'g-he-she', title: 'U xursand', description: 'He va She haqida gapiramiz', pattern: 'He is ... · She is ...',
    tip: 'O‘g‘il bola haqida «He is ...», qiz bola haqida «She is ...» deymiz.',
    items: [
      { en: 'He is my brother.', uz: 'U mening akam.', gap: 'He', wrong: ['She', 'I'] },
      { en: 'She is my sister.', uz: 'U mening singlim.', gap: 'She', wrong: ['He', 'I'] },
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
      { en: 'I have three apples.', uz: 'Menda uchta olma bor.', gap: 'apples', wrong: ['apple', 'one'] },
      { en: 'I see one dog.', uz: 'Men bitta itni ko‘ryapman.', gap: 'dog', wrong: ['dogs', 'are'] },
      { en: 'We have five balls.', uz: 'Bizda beshta to‘p bor.', gap: 'balls', wrong: ['ball', 'a'] },
      { en: 'How many dogs? Two dogs!', uz: 'Nechta it? Ikkita it!', gap: 'many', wrong: ['one', 'is'] },
    ],
  },
  // 6+
  {
    id: 'g-i-can', title: 'Men qila olaman', description: 'Nima qila olishingni ayt', pattern: 'I can ...',
    tip: 'Biror ishni qila olsang, «I can ...» deb ayt.',
    items: [
      { en: 'I can jump.', uz: 'Men sakray olaman.', gap: 'can', wrong: ['is', 'are'] },
      { en: 'I can sing a song.', uz: 'Men qo‘shiq ayta olaman.', gap: 'sing', wrong: ['sings', 'song'] },
      { en: 'A bird can fly.', uz: 'Qush ucha oladi.', gap: 'fly', wrong: ['flies', 'bird'] },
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
      { en: 'We love our school.', uz: 'Biz maktabimizni yaxshi ko‘ramiz.', gap: 'our', wrong: ['we', 'I'] },
      { en: 'What is your name?', uz: 'Isming nima?', gap: 'your', wrong: ['you', 'yours'] },
      { en: 'They are playing with their dog.', uz: 'Ular o‘z iti bilan o‘ynayapti.', gap: 'their', wrong: ['they', 'he'] },
      { en: 'The cat is in its box.', uz: 'Mushuk o‘z qutisida.', gap: 'its', wrong: ['our', 'my'] },
      { en: 'This is my brother. I love him.', uz: 'Bu mening akam. Men uni yaxshi ko‘raman.', gap: 'him', wrong: ['his', 'he'] },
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
      { en: 'Do you like bees?', uz: 'Asalarilarni yoqtirasanmi?', gap: 'Do', wrong: ['Does', 'Are'] },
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
      { en: 'Whose is this pencil?', uz: 'Bu qalam kimniki?', gap: 'Whose', wrong: ['You', 'What'] },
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
      { en: 'Add one and two.', uz: 'Birga ikkini qo‘sh.', gap: 'Add', wrong: ['Say', 'Sit'] },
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
      { en: 'Let’s start the lesson.', uz: 'Kel, darsni boshlaymiz.', gap: 'start', wrong: ['starts', 'starting'] },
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
      { en: 'Which animal is in the sea? A jellyfish!', uz: 'Qaysi jonivor dengizda? Meduza!', gap: 'Which', wrong: ['Who', 'Where'] },
      { en: 'What is this thing?', uz: 'Bu narsa nima?', gap: 'What', wrong: ['Who', 'Where'] },
    ],
  },
  {
    id: 'g-kitten-home', title: 'Mushukcha uyidagi so‘zlar', description: 'Uychadagi yozuvlar', pattern: 'Learn and earn stars!',
    tip: 'Bu so‘zlarni mushukcha uyida ko‘rasan va eshitasan.',
    items: [
      { en: 'Learn and earn stars!', uz: 'Dars qilib, yulduz yig‘!', gap: 'earn', wrong: ['eat', 'open'] },
      { en: 'Learn to unlock the room.', uz: 'Xona ochilishi uchun dars qil.', gap: 'unlock', wrong: ['draw', 'wash'] },
      { en: 'My room is empty.', uz: 'Xonam bo‘m-bo‘sh.', gap: 'empty', wrong: ['big', 'clean'] },
      { en: 'I want to decorate my room.', uz: 'Xonamni bezamoqchiman.', gap: 'decorate', wrong: ['eat', 'read'] },
      { en: 'I read in the study.', uz: 'Men o‘qish xonasida kitob o‘qiyman.', gap: 'study', wrong: ['kitchen', 'bathroom'] },
      { en: 'Look, your kitten grew!', uz: 'Qara, mushukchang ulg‘aydi!', gap: 'grew', wrong: ['jumps', 'swims'] },
      { en: 'Can I remind you when I am hungry?', uz: 'Och qolsam, senga eslataymi?', gap: 'remind', wrong: ['help', 'see'] },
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
      { en: 'We eat and then we play.', uz: 'Ovqatlanamiz, keyin o‘ynaymiz.', gap: 'then', wrong: ['but', 'or'] },
    ],
  },
  {
    id: 'g-have-got', title: 'Senda bormi?', description: '«Bor» deyishning yana bir usuli', pattern: 'have got · has got',
    tip: '«I have a cat» va «I have got a cat» bir xil ma’noda. He va she bilan «has got» deyiladi.',
    items: [
      { en: 'Have you got a pet?', uz: 'Senda uy jonivori bormi?', gap: 'got', wrong: ['has', 'am'] },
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
      { en: 'This classroom is theirs.', uz: 'Bu sinf xonasi ularniki.', gap: 'theirs', wrong: ['they', 'he'] },
    ],
  },
  {
    id: 'g-tick', title: 'Topshiriqni bajaramiz', description: 'Kitobdagi topshiriq so‘zlari', pattern: 'Tick ... · Complete ...',
    tip: 'To‘g‘ri javobga belgi qo‘yish - tick, xato javobga x qo‘yish - put a cross, gapni to‘ldirish - complete.',
    items: [
      { en: 'Tick the correct answer.', uz: 'To‘g‘ri javobga belgi qo‘y.', gap: 'Tick', wrong: ['Eat', 'Drink'] },
      { en: 'Put a cross next to the wrong answer.', uz: 'Xato javob yoniga x belgisini qo‘y.', gap: 'cross', wrong: ['cat', 'chair'] },
      { en: 'Complete the sentence.', uz: 'Gapni to‘ldir.', gap: 'Complete', wrong: ['Close', 'Sleep'] },
      { en: 'Look at the example.', uz: 'Namunaga qara.', gap: 'example', wrong: ['apple', 'friend'] },
      { en: 'This is part two.', uz: 'Bu ikkinchi qism.', gap: 'part', wrong: ['page', 'pen'] },
      { en: 'My name is Anna, with a double N.', uz: 'Ismim Anna, ikkita N bilan.', gap: 'double', wrong: ['two', 'long'] },
      { en: 'Write your name at the end.', uz: 'Oxirida ismingni yoz.', gap: 'end', wrong: ['part', 'page'] },
    ],
  },
  {
    id: 'g-me-too', title: 'Menga ham!', description: 'Gapga qo‘shilamiz va maqtaymiz', pattern: 'Me too! · What a ...!',
    tip: 'Fikringiz bir xil bo‘lsa «Me too!» de. Maqtash uchun «What a ...!» de.',
    items: [
      { en: 'I like football. Me too!', uz: 'Men futbolni yoqtiraman. Men ham!', gap: 'Me', wrong: ['My', 'I'] },
      { en: 'What a great picture!', uz: 'Qanday zo‘r rasm!', gap: 'What', wrong: ['This', 'Where'] },
      { en: 'Your painting is fantastic!', uz: 'Chizgan rasming ajoyib!', gap: 'fantastic', wrong: ['dirty', 'sad'] },
      { en: 'What a cool skateboard!', uz: 'Qanday zo‘r skeytbord!', gap: 'cool', wrong: ['sad', 'angry'] },
      { en: 'I love music. So do I!', uz: 'Men musiqani juda yaxshi ko‘raman. Men ham!', gap: 'So', wrong: ['My', 'Me'] },
      { en: 'I really like this story.', uz: 'Bu hikoya menga rostdan ham yoqadi.', gap: 'really', wrong: ['sad', 'dirty'] },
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
      { en: 'Are you all right?', uz: 'Hammasi joyidami?', gap: 'right', wrong: ['red', 'late'] },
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
      { en: 'Good idea! Let’s go.', uz: 'Zo‘r fikr! Ketdik.', gap: 'idea', wrong: ['film', 'picture'] },
      { en: 'Let’s go for a walk.', uz: 'Kel, sayr qilib kelamiz.', gap: 'for', wrong: ['with', 'from'] },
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
      { en: 'You need more practice.', uz: 'Ko‘proq mashq qilishing kerak.', gap: 'practice', wrong: ['player', 'game'] },
    ],
  },
  {
    id: 'g-quickly', title: 'Qanday qilyapti?', description: 'Ish qanday bajarilishini aytamiz', pattern: 'quick → quickly',
    tip: 'Sifatga -ly qo‘shilsa, ish qanday bajarilishini bildiradi: slow - slowly. Good o‘zgaradi: well.',
    items: [
      { en: 'The snail moves slowly.', uz: 'Shilliqqurt sekin harakatlanadi.', gap: 'slowly', wrong: ['slow', 'quickly'] },
      { en: 'Carry the glasses carefully.', uz: 'Stakanlarni ehtiyotkorlik bilan ko‘tar.', gap: 'carefully', wrong: ['careful', 'badly'] },
      { en: 'He sang very loudly.', uz: 'U juda baland ovozda kuyladi.', gap: 'loudly', wrong: ['loud', 'big'] },
      { en: 'She speaks English well.', uz: 'U inglizcha yaxshi gapiradi.', gap: 'well', wrong: ['good', 'bad'] },
      { en: 'We played badly but it was fun.', uz: 'Biz yomon o‘ynadik, lekin qiziq bo‘ldi.', gap: 'badly', wrong: ['bad', 'good'] },
      { en: 'The horse ran quickly round the field.', uz: 'Ot dala atrofida tez chopdi.', gap: 'quickly', wrong: ['fast', 'slow'] },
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
  {
    id: 'g-usually', title: 'Odatda nima qilasan?', description: 'Odatlarimiz va soat haqida', pattern: 'usually · twice · am / pm',
    tip: 'Usually - odatda, once - bir marta, twice - ikki marta. Am - tushgacha, pm - tushdan keyin.',
    items: [
      { en: 'I usually wake up at 7 am.', uz: 'Odatda ertalab soat 7 da uyg‘onaman.', gap: 'usually', wrong: ['once', 'yesterday'] },
      { en: 'The film starts at 6 pm.', uz: 'Film kechqurun soat 6 da boshlanadi.', gap: 'at', wrong: ['on', 'in'] },
      { en: 'We go to the gym twice a week.', uz: 'Sport zaliga haftasiga ikki marta boramiz.', gap: 'twice', wrong: ['two', 'second'] },
      { en: 'I clean my room once a month.', uz: 'Xonamni oyiga bir marta yig‘ishtiraman.', gap: 'once', wrong: ['one', 'first'] },
      { en: 'It is half past five.', uz: 'Soat besh yarim.', gap: 'half', wrong: ['next', 'last'] },
    ],
  },
  {
    id: 'g-could-you', title: 'Muloyim so‘raymiz', description: 'Kattalar bilan gaplashamiz', pattern: 'Could you ...? · May I ...?',
    tip: 'Muloyim so‘rash uchun «Could you ...?» yoki «May I ...?» deymiz.',
    items: [
      { en: 'Could you repeat that, please?', uz: 'Iltimos, qaytarib yubora olasizmi?', gap: 'Could', wrong: ['Are', 'Do'] },
      { en: 'May I speak to the manager?', uz: 'Menejer bilan gaplashsam bo‘ladimi?', gap: 'May', wrong: ['Am', 'Do'] },
      { en: 'Do you mind if I sit here?', uz: 'Shu yerga o‘tirsam, qarshi emasmisiz?', gap: 'mind', wrong: ['think', 'know'] },
      { en: 'I am pleased to meet you.', uz: 'Siz bilan tanishganimdan mamnunman.', gap: 'pleased', wrong: ['please', 'like'] },
      { en: 'Dear Mrs Green, thank you for your letter.', uz: 'Hurmatli Grin xonim, xatingiz uchun rahmat.', gap: 'Dear', wrong: ['Hello', 'Please'] },
      { en: 'Could you give this to the teacher?', uz: 'Buni o‘qituvchiga bera olasizmi?', gap: 'to', wrong: ['at', 'on'] },
    ],
  },
  {
    id: 'g-going-to', title: 'Rejalarimiz', description: 'Nima qilmoqchi ekanimizni aytamiz', pattern: 'am / is / are going to',
    tip: 'Oldindan qilingan reja uchun «going to» va fe’lning o‘zi ishlatiladi.',
    items: [
      { en: 'I am going to visit my aunt.', uz: 'Xolamnikiga bormoqchiman.', gap: 'going', wrong: ['go', 'goes'] },
      { en: 'She is going to be a dancer.', uz: 'U raqqosa bo‘lmoqchi.', gap: 'is', wrong: ['am', 'are'] },
      { en: 'We are going to join the club.', uz: 'To‘garakka a’zo bo‘lmoqchimiz.', gap: 'join', wrong: ['joins', 'joining'] },
      { en: 'They are not going to sell the house.', uz: 'Ular uyni sotmoqchi emas.', gap: 'are', wrong: ['is', 'am'] },
      { en: 'What are you going to do next?', uz: 'Keyin nima qilmoqchisan?', gap: 'do', wrong: ['does', 'doing'] },
    ],
  },
  {
    id: 'g-will', title: 'Kelajakda', description: 'Bo‘ladigan ishni aytamiz', pattern: 'will · won’t',
    tip: 'Kelajakda bo‘ladigan ish uchun «will», bo‘lmaydigan ish uchun «won’t» deymiz.',
    items: [
      { en: 'I will call you later.', uz: 'Senga keyinroq qo‘ng‘iroq qilaman.', gap: 'will', wrong: ['am', 'do'] },
      { en: 'It will be warm soon.', uz: 'Tez orada havo iliydi.', gap: 'be', wrong: ['is', 'being'] },
      { en: 'She won’t forget the date.', uz: 'U sanani unutmaydi.', gap: 'won’t', wrong: ['isn’t', 'don’t'] },
      { en: 'Will you help me tomorrow?', uz: 'Ertaga menga yordam berasanmi?', gap: 'Will', wrong: ['Are', 'Is'] },
      { en: 'We will find out the secret tonight.', uz: 'Sirni bugun kechqurun bilib olamiz.', gap: 'find', wrong: ['finds', 'found'] },
    ],
  },
  {
    id: 'g-enough', title: 'Yetarli yoki juda ko‘p', description: 'Miqdorni baholaymiz', pattern: 'enough · too · a little · a few',
    tip: 'Enough - yetarli, too - haddan ortiq, a few - bir nechta, a little - ozgina.',
    items: [
      { en: 'We have enough eggs for the cake.', uz: 'Tortga tuxum yetarli.', gap: 'enough', wrong: ['too', 'very'] },
      { en: 'This soup is too hot to eat.', uz: 'Bu sho‘rva haddan tashqari issiq, yeb bo‘lmaydi.', gap: 'too', wrong: ['enough', 'much'] },
      { en: 'There are only a few biscuits left.', uz: 'Atigi bir nechta pechenye qoldi.', gap: 'few', wrong: ['little', 'much'] },
      { en: 'Add a little salt.', uz: 'Ozgina tuz qo‘sh.', gap: 'little', wrong: ['few', 'many'] },
      { en: 'I am not tall enough to reach the shelf.', uz: 'Bo‘yim tokchaga yetmaydi.', gap: 'enough', wrong: ['too', 'very'] },
    ],
  },
  {
    id: 'g-made-of', title: 'Nimadan yasalgan?', description: 'Buyumlarni ta’riflaymiz', pattern: 'made of · used for',
    tip: 'Made of - nimadandir yasalgan, used for - nima uchun ishlatiladi.',
    items: [
      { en: 'The spoon is made of wood.', uz: 'Qoshiq yog‘ochdan yasalgan.', gap: 'made', wrong: ['make', 'making'] },
      { en: 'What is this bracelet made of?', uz: 'Bu bilaguzuk nimadan yasalgan?', gap: 'of', wrong: ['for', 'in'] },
      { en: 'A comb is used for tidying your hair.', uz: 'Taroq sochni tartibga solish uchun ishlatiladi.', gap: 'used', wrong: ['use', 'using'] },
      { en: 'These rings are made of silver.', uz: 'Bu uzuklar kumushdan yasalgan.', gap: 'are', wrong: ['is', 'am'] },
      { en: 'You eat rice without a knife.', uz: 'Guruchni pichoqsiz yeysan.', gap: 'without', wrong: ['with', 'for'] },
    ],
  },
  {
    id: 'g-look-like', title: 'U nimaga o‘xshaydi?', description: 'Sezgilarimiz haqida', pattern: 'looks like · feels · smells · sounds · tastes',
    tip: 'Like dan keyin ot keladi: looks like a cat. Sifat bo‘lsa, like kerak emas: smells good.',
    items: [
      { en: 'That cloud looks like a camel.', uz: 'Anavi bulut tuyaga o‘xshaydi.', gap: 'like', wrong: ['at', 'for'] },
      { en: 'This bread smells lovely.', uz: 'Bu nonning hidi yoqimli.', gap: 'smells', wrong: ['smell', 'smelling'] },
      { en: 'Your idea sounds excellent.', uz: 'Fikring juda zo‘r eshitilyapti.', gap: 'sounds', wrong: ['sound', 'smells'] },
      { en: 'The jam tastes like honey.', uz: 'Murabboning ta’mi asalga o‘xshaydi.', gap: 'tastes', wrong: ['taste', 'eats'] },
      { en: 'The cushion feels soft and furry.', uz: 'Yostiq ushlab ko‘rsang yumshoq va momiq.', gap: 'feels', wrong: ['feel', 'touch'] },
      { en: 'This film makes me sad.', uz: 'Bu film meni xafa qiladi.', gap: 'makes', wrong: ['make', 'making'] },
      { en: 'What is your new school like?', uz: 'Yangi maktabing qanaqa?', gap: 'like', wrong: ['look', 'do'] },
    ],
  },
  {
    id: 'g-should', title: 'Maslahat beramiz', description: 'Nima qilgan yaxshi?', pattern: 'should · shouldn’t',
    tip: 'Maslahat uchun «should» va fe’lning o‘zi ishlatiladi. Shouldn’t - bunday qilmagan ma’qul.',
    items: [
      { en: 'You should stay in bed.', uz: 'Yotoqda yotishing kerak.', gap: 'should', wrong: ['are', 'is'] },
      { en: 'You shouldn’t eat so much sugar.', uz: 'Bunchalik ko‘p shakar yemasliging kerak.', gap: 'shouldn’t', wrong: ['isn’t', 'aren’t'] },
      { en: 'Should I put a bandage on my knee?', uz: 'Tizzamga bint bog‘lashim kerakmi?', gap: 'Should', wrong: ['Am', 'Do'] },
      { en: 'He should look after his teeth.', uz: 'U tishlariga qarashi kerak.', gap: 'look', wrong: ['looks', 'looking'] },
      { en: 'We should turn off the light.', uz: 'Chiroqni o‘chirishimiz kerak.', gap: 'off', wrong: ['up', 'down'] },
    ],
  },
  {
    id: 'g-across', title: 'Qaysi yo‘ldan?', description: 'Yo‘l tushuntiramiz', pattern: 'across · through · past · over',
    tip: 'Across - narigi tomonga, through - ichidan, past - yonidan, over - ustidan.',
    items: [
      { en: 'Walk across the road carefully.', uz: 'Yo‘lni ehtiyot bo‘lib kesib o‘t.', gap: 'across', wrong: ['under', 'between'] },
      { en: 'The train goes through the hill.', uz: 'Poyezd tepalik ichidan o‘tadi.', gap: 'through', wrong: ['between', 'on'] },
      { en: 'Go past the post office and turn left.', uz: 'Pochtaning yonidan o‘tib, chapga buril.', gap: 'past', wrong: ['between', 'under'] },
      { en: 'The bird flew over the castle.', uz: 'Qush qal’a ustidan uchib o‘tdi.', gap: 'over', wrong: ['between', 'under'] },
      { en: 'How do we get to the airport?', uz: 'Aeroportga qanday boramiz?', gap: 'get', wrong: ['gets', 'getting'] },
    ],
  },
  {
    id: 'g-how-far', title: 'Qancha uzoq?', description: 'Masofa va vaqtni so‘raymiz', pattern: 'How far ...? · How long ...? · It takes ...',
    tip: 'How far - qancha uzoq, how long - qancha vaqt. It takes - shuncha vaqt ketadi.',
    items: [
      { en: 'How far is the stadium from here?', uz: 'Stadion bu yerdan qancha uzoq?', gap: 'far', wrong: ['long', 'much'] },
      { en: 'It is three kilometres away.', uz: 'U uch kilometr uzoqda.', gap: 'away', wrong: ['far', 'over'] },
      { en: 'How long does the journey take?', uz: 'Safar qancha vaqt oladi?', gap: 'long', wrong: ['far', 'many'] },
      { en: 'It takes half an hour by bus.', uz: 'Avtobusda yarim soat ketadi.', gap: 'takes', wrong: ['take', 'goes'] },
      { en: 'The entrance is in front of the bank, and the exit is behind it.', uz: 'Kirish bankning oldida, chiqish esa orqasida.', gap: 'front', wrong: ['next', 'last'] },
    ],
  },
  {
    id: 'g-somewhere', title: 'Biror joyda, hech kim', description: 'Noaniq odam va joylar', pattern: 'somewhere · anyone · no one · nowhere',
    tip: 'Some - gapda, any - savolda, no - «hech» ma’nosida.',
    items: [
      { en: 'My glasses are somewhere in the house.', uz: 'Ko‘zoynagim uyning biror joyida.', gap: 'somewhere', wrong: ['anyone', 'everyone'] },
      { en: 'Is there anyone in the office?', uz: 'Ofisda biror kim bormi?', gap: 'anyone', wrong: ['somewhere', 'anywhere'] },
      { en: 'There was no one at the meeting.', uz: 'Yig‘ilishda hech kim yo‘q edi.', gap: 'one', wrong: ['where', 'any'] },
      { en: 'I can’t find my file anywhere.', uz: 'Faylimni hech qayerdan topa olmayapman.', gap: 'anywhere', wrong: ['anyone', 'everyone'] },
      { en: 'Would you like something else?', uz: 'Yana biror narsa xohlaysizmi?', gap: 'else', wrong: ['other', 'more'] },
      { en: 'I don’t remember where I put my keys.', uz: 'Kalitlarimni qayerga qo‘yganimni eslay olmayapman.', gap: 'where', wrong: ['who', 'what'] },
    ],
  },
  {
    id: 'g-prefer', title: 'Nimani afzal ko‘rasan?', description: 'Tanlaymiz va fikr aytamiz', pattern: 'prefer · instead · also',
    tip: 'Prefer - afzal ko‘rmoq, instead - o‘rniga, also - ham.',
    items: [
      { en: 'I prefer rock music to pop music.', uz: 'Rok musiqani pop musiqadan afzal ko‘raman.', gap: 'prefer', wrong: ['prefers', 'preferring'] },
      { en: 'Let’s walk instead of taking the bus.', uz: 'Kel, avtobusga chiqish o‘rniga piyoda yuramiz.', gap: 'instead', wrong: ['because', 'also'] },
      { en: 'She is a singer and also an actor.', uz: 'U qo‘shiqchi va yana aktyor ham.', gap: 'also', wrong: ['else', 'instead'] },
      { en: 'I hate loud noises.', uz: 'Baland shovqinni yomon ko‘raman.', gap: 'hate', wrong: ['hates', 'hating'] },
      { en: 'Both hotels are good, but this one has wifi.', uz: 'Ikkala mehmonxona ham yaxshi, lekin bunisida wifi bor.', gap: 'Both', wrong: ['All', 'Many'] },
      { en: 'What else shall we buy?', uz: 'Yana nima sotib olamiz?', gap: 'else', wrong: ['also', 'instead'] },
    ],
  },
  {
    id: 'g-past-cont', title: 'O‘sha paytda', description: 'O‘tgan paytdagi davomli ish', pattern: 'was / were + -ing',
    tip: 'O‘tgan bir paytda davom etayotgan ish: was yoki were va fe’lga -ing.',
    items: [
      { en: 'I was sleeping at midnight.', uz: 'Yarim tunda uxlayotgan edim.', gap: 'was', wrong: ['were', 'am'] },
      { en: 'They were looking for wood.', uz: 'Ular o‘tin qidirayotgan edi.', gap: 'were', wrong: ['was', 'are'] },
      { en: 'What were you doing at six?', uz: 'Soat oltida nima qilayotgan eding?', gap: 'doing', wrong: ['do', 'did'] },
      { en: 'It wasn’t raining this morning.', uz: 'Bugun ertalab yomg‘ir yog‘mayotgan edi.', gap: 'raining', wrong: ['rain', 'rains'] },
      { en: 'The camels were walking across the desert.', uz: 'Tuyalar cho‘ldan o‘tib ketayotgan edi.', gap: 'walking', wrong: ['walk', 'walked'] },
      { en: 'We were sleeping when the storm started.', uz: 'Bo‘ron boshlanganda biz uxlayotgan edik.', gap: 'were', wrong: ['was', 'are'] },
    ],
  },
  {
    id: 'g-while', title: 'Birdan nima bo‘ldi?', description: 'Ikki voqeani bog‘laymiz', pattern: 'while · when · suddenly · during',
    tip: 'While - biror ish davom etayotganda, suddenly - birdan, during dan keyin ot keladi.',
    items: [
      { en: 'While we were eating, the light went out.', uz: 'Ovqatlanayotganimizda chiroq o‘chib qoldi.', gap: 'While', wrong: ['During', 'Until'] },
      { en: 'Suddenly a fox appeared near the tent.', uz: 'Birdan chodir yonida tulki paydo bo‘ldi.', gap: 'Suddenly', wrong: ['Usually', 'Always'] },
      { en: 'He fell over when he was skiing.', uz: 'U chang‘i uchayotganda yiqilib tushdi.', gap: 'when', wrong: ['during', 'until'] },
      { en: 'We were quiet during the film.', uz: 'Film paytida jim o‘tirdik.', gap: 'during', wrong: ['while', 'when'] },
      { en: 'Wait here until I come back.', uz: 'Men qaytguncha shu yerda kut.', gap: 'until', wrong: ['during', 'while'] },
    ],
  },
  {
    id: 'g-have-been', title: 'Umringda hech ...?', description: 'Hayotimizdagi tajriba', pattern: 'Have you ever ...?',
    tip: 'Hayotda bo‘lgan ish uchun have yoki has va fe’lning uchinchi shakli: been, seen, eaten.',
    items: [
      { en: 'Have you ever seen a camel?', uz: 'Hech tuya ko‘rganmisan?', gap: 'seen', wrong: ['see', 'saw'] },
      { en: 'I have never been to London.', uz: 'Men hech qachon Londonda bo‘lmaganman.', gap: 'been', wrong: ['was', 'be'] },
      { en: 'She has flown in a helicopter.', uz: 'U vertolyotda uchgan.', gap: 'has', wrong: ['have', 'is'] },
      { en: 'We have eaten here before.', uz: 'Bu yerda oldin ham ovqatlanganmiz.', gap: 'have', wrong: ['has', 'are'] },
      { en: 'He has never slept in a cave.', uz: 'U hech qachon g‘orda uxlamagan.', gap: 'slept', wrong: ['sleep', 'sleeps'] },
    ],
  },
  {
    id: 'g-already', title: 'Allaqachon yoki hali', description: 'Hozirgina bo‘lgan ishlar', pattern: 'already · just · yet · still',
    tip: 'Already - allaqachon, just - hozirgina, yet - hali (inkor va savolda, gap oxirida).',
    items: [
      { en: 'I have already packed my suitcase.', uz: 'Chamadonimni allaqachon yig‘ib bo‘ldim.', gap: 'already', wrong: ['yet', 'ever'] },
      { en: 'The plane has just arrived.', uz: 'Samolyot hozirgina keldi.', gap: 'just', wrong: ['yet', 'ever'] },
      { en: 'Has the train left yet?', uz: 'Poyezd jo‘nab ketdimi?', gap: 'yet', wrong: ['just', 'never'] },
      { en: 'They haven’t finished yet.', uz: 'Ular hali tugatmadi.', gap: 'finished', wrong: ['finish', 'finishes'] },
      { en: 'It is still snowing.', uz: 'Hali ham qor yog‘yapti.', gap: 'still', wrong: ['yet', 'never'] },
    ],
  },
  {
    id: 'g-since', title: 'Qachondan beri?', description: 'Davom etayotgan ishlar', pattern: 'for · since · ago',
    tip: 'For - qancha vaqt davomida, since - qachondan beri, ago - oldin.',
    items: [
      { en: 'I have lived here for ten years.', uz: 'Bu yerda o‘n yildan beri yashayman.', gap: 'for', wrong: ['since', 'ago'] },
      { en: 'We have been friends since April.', uz: 'Biz apreldan beri do‘stmiz.', gap: 'since', wrong: ['for', 'ago'] },
      { en: 'She has known him since 2020.', uz: 'U uni 2020-yildan beri taniydi.', gap: 'known', wrong: ['know', 'knows'] },
      { en: 'Dinosaurs lived millions of years ago.', uz: 'Dinozavrlar millionlab yil oldin yashagan.', gap: 'ago', wrong: ['since', 'for'] },
      { en: 'How long have you had this backpack?', uz: 'Bu ryukzak qachondan beri senda?', gap: 'had', wrong: ['have', 'has'] },
    ],
  },
  {
    id: 'g-as-as', title: 'Xuddi shunday', description: 'Ikki narsa bir xil', pattern: 'as ... as · the same as',
    tip: 'Ikki narsa teng bo‘lsa, sifatni ikkita as orasiga qo‘yamiz.',
    items: [
      { en: 'The tent is as big as a room.', uz: 'Chodir xonadek katta.', gap: 'as big as', wrong: ['bigger as', 'big than'] },
      { en: 'A beetle isn’t as fast as a horse.', uz: 'Qo‘ng‘iz otdek tez emas.', gap: 'isn’t', wrong: ['aren’t', 'don’t'] },
      { en: 'Your trainers are the same as mine.', uz: 'Krossovkang menikidek.', gap: 'same', wrong: ['as', 'like'] },
      { en: 'This path is not as long as that one.', uz: 'Bu so‘qmoq anavisidek uzun emas.', gap: 'long', wrong: ['longer', 'longest'] },
      { en: 'She can sing as well as a real singer.', uz: 'U haqiqiy qo‘shiqchidek yaxshi kuylaydi.', gap: 'well', wrong: ['better', 'best'] },
    ],
  },
  {
    id: 'g-if', title: 'Agar ...', description: 'Shart va natija', pattern: 'If ..., ... will ...',
    tip: 'If dan keyin hozirgi zamon, ikkinchi qismda will keladi. Har doim shunday bo‘lsa, will kerak emas.',
    items: [
      { en: 'If it snows, we will build a snowman.', uz: 'Qor yog‘sa, qorbobo yasaymiz.', gap: 'will', wrong: ['are', 'do'] },
      { en: 'If you hurry, you will catch the train.', uz: 'Shoshilsang, poyezdga ulgurasan.', gap: 'If', wrong: ['Until', 'While'] },
      { en: 'We will stay at home if there is fog.', uz: 'Tuman bo‘lsa, uyda qolamiz.', gap: 'stay', wrong: ['stays', 'staying'] },
      { en: 'You can borrow my torch if you want.', uz: 'Xohlasang, fonarimni olib tur.', gap: 'want', wrong: ['wants', 'wanting'] },
      { en: 'If I win, I will be very happy.', uz: 'Yutsam, juda xursand bo‘laman.', gap: 'win', wrong: ['won', 'winning'] },
      { en: 'If I am tired, I go to bed early.', uz: 'Charchasam, erta yotaman.', gap: 'go', wrong: ['goes', 'going'] },
    ],
  },
  {
    id: 'g-might', title: 'Balki', description: 'Aniq bo‘lmagan narsalar', pattern: 'might · may · perhaps · sure',
    tip: 'Aniq bilmasang, «might» yoki «perhaps» de. Might dan keyin fe’lning o‘zi keladi.',
    items: [
      { en: 'It might rain this afternoon.', uz: 'Bugun tushdan keyin yomg‘ir yog‘ishi mumkin.', gap: 'might', wrong: ['is', 'does'] },
      { en: 'She may be at the theatre.', uz: 'U teatrda bo‘lishi mumkin.', gap: 'be', wrong: ['is', 'being'] },
      { en: 'Perhaps the shop is closed.', uz: 'Balki do‘kon yopiqdir.', gap: 'Perhaps', wrong: ['Suddenly', 'Already'] },
      { en: 'Are you sure about the answer?', uz: 'Javobga ishonching komilmi?', gap: 'sure', wrong: ['ready', 'right'] },
      { en: 'Make sure the gate is closed.', uz: 'Darvoza yopiqligini tekshir.', gap: 'sure', wrong: ['ready', 'right'] },
    ],
  },
  {
    id: 'g-tag', title: 'Shunday emasmi?', description: 'Fikrimizni tasdiqlatamiz', pattern: '..., isn’t it? · ..., doesn’t he?',
    tip: 'Gap tasdiq bo‘lsa, oxiridagi savol inkor bo‘ladi.',
    items: [
      { en: 'It is a lovely view, isn’t it?', uz: 'Manzara chiroyli, shunday emasmi?', gap: 'isn’t', wrong: ['doesn’t', 'aren’t'] },
      { en: 'You like chess, don’t you?', uz: 'Shaxmatni yoqtirasan, to‘g‘rimi?', gap: 'don’t', wrong: ['aren’t', 'isn’t'] },
      { en: 'He plays golf, doesn’t he?', uz: 'U golf o‘ynaydi, to‘g‘rimi?', gap: 'doesn’t', wrong: ['isn’t', 'don’t'] },
      { en: 'They were late, weren’t they?', uz: 'Ular kechikdi, to‘g‘rimi?', gap: 'weren’t', wrong: ['wasn’t', 'didn’t'] },
      { en: 'Actually, you can swim, can’t you?', uz: 'Aslida, sen suza olasan, shunday emasmi?', gap: 'can’t', wrong: ['don’t', 'aren’t'] },
    ],
  },
  {
    id: 'g-myself', title: 'O‘zim', description: 'Yordamsiz qilamiz', pattern: 'by myself · by yourself · alone',
    tip: 'By myself - yolg‘iz o‘zim, by yourself - yolg‘iz o‘zing.',
    items: [
      { en: 'I made this kite by myself.', uz: 'Bu varrakni o‘zim yasadim.', gap: 'myself', wrong: ['me', 'mine'] },
      { en: 'Can you do it by yourself?', uz: 'Buni o‘zing qila olasanmi?', gap: 'yourself', wrong: ['you', 'your'] },
      { en: 'The old man lives alone.', uz: 'Qariya yolg‘iz yashaydi.', gap: 'alone', wrong: ['only', 'one'] },
      { en: 'Each child has a different costume.', uz: 'Har bir bolaning kostyumi har xil.', gap: 'Each', wrong: ['All', 'Both'] },
      { en: 'Several friends came to look after her.', uz: 'Unga qarash uchun bir nechta do‘sti keldi.', gap: 'Several', wrong: ['Every', 'Each'] },
    ],
  },
  {
    id: 'g-so-that', title: 'Shunchalik ...', description: 'His-tuyg‘uni kuchaytiramiz', pattern: 'so · such a · What a ...!',
    tip: 'So dan keyin sifat, such a dan keyin sifat va ot keladi.',
    items: [
      { en: 'I was so tired after the race.', uz: 'Poygadan keyin shunchalik charchadimki!', gap: 'so', wrong: ['such', 'too much'] },
      { en: 'It was such a wonderful surprise!', uz: 'Shunday ajoyib sovg‘a bo‘ldi!', gap: 'such', wrong: ['so', 'very'] },
      { en: 'Nothing happened, don’t be so worried.', uz: 'Hech narsa bo‘lmadi, bunchalik xavotir olma.', gap: 'happened', wrong: ['happen', 'happens'] },
      { en: 'I wish you a lovely trip.', uz: 'Senga yaxshi safar tilayman.', gap: 'wish', wrong: ['wishes', 'wishing'] },
      { en: 'What an unusual tune!', uz: 'Qanday noodatiy kuy!', gap: 'an', wrong: ['a', 'the'] },
    ],
  },
];

export function getPhraseLesson(id: string) {
  return phraseLessons.find((lesson) => lesson.id === id);
}
