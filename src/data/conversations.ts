import type { AgeGroup } from './ages';

export type Conversation = {
  id: string;
  age: AgeGroup;
  title: string;
  coverKey: string;
  lines: { speaker: string; english: string; uzbek: string }[];
  prompt: string;
  choices: { english: string; uzbek: string }[];
  answer: string;
};

export const conversations: Conversation[] = [
  {
    id: 'greeting', age: '6-8', title: 'Salomlashish', coverKey: 'greetings:Hello',
    lines: [
      { speaker: 'Mushukcha', english: 'Hello! My name is Mimi.', uzbek: 'Salom! Mening ismim Mimi.' },
      { speaker: 'Do‘st', english: 'Hello, Mimi! How are you?', uzbek: 'Salom, Mimi! Ahvoling qanday?' },
    ],
    prompt: 'Mimi qanday javob beradi?',
    choices: [
      { english: 'I am happy, thanks!', uzbek: 'Men xursandman, rahmat!' },
      { english: 'This is a red ball.', uzbek: 'Bu qizil to‘p.' },
      { english: 'I have a book.', uzbek: 'Menda kitob bor.' },
    ], answer: 'I am happy, thanks!',
  },
  {
    id: 'fruit', age: '6-8', title: 'Meva tanlash', coverKey: 'things:Apple',
    lines: [
      { speaker: 'Do‘st', english: 'Do you like apples?', uzbek: 'Sen olmalarni yoqtirasanmi?' },
      { speaker: 'Mushukcha', english: 'Yes, I like apples!', uzbek: 'Ha, men olmalarni yoqtiraman!' },
    ],
    prompt: 'Mushukcha qaysi gapni ayta oladi?',
    choices: [
      { english: 'I like red apples.', uzbek: 'Men qizil olmalarni yoqtiraman.' },
      { english: 'The bus is big.', uzbek: 'Avtobus katta.' },
      { english: 'It is rainy today.', uzbek: 'Bugun yomg‘ir yog‘moqda.' },
    ], answer: 'I like red apples.',
  },
  {
    id: 'school', age: '9-11', title: 'Maktabda', coverKey: 'school:Pencil',
    lines: [
      { speaker: 'Mushukcha', english: 'I have a pencil.', uzbek: 'Menda qalam bor.' },
      { speaker: 'Do‘st', english: 'Can I have a pencil, please?', uzbek: 'Iltimos, menga qalam bera olasanmi?' },
    ],
    prompt: 'Muloyim javobni tanla.',
    choices: [
      { english: 'Yes, here you are!', uzbek: 'Ha, mana, ol!' },
      { english: 'I am sleepy.', uzbek: 'Uyqum kelyapti.' },
      { english: 'The fish is blue.', uzbek: 'Baliq ko‘k.' },
    ], answer: 'Yes, here you are!',
  },
  {
    id: 'weather', age: '9-11', title: 'Ob-havo', coverKey: 'weather:Sunny',
    lines: [
      { speaker: 'Do‘st', english: 'What is the weather like today?', uzbek: 'Bugun ob-havo qanday?' },
      { speaker: 'Mushukcha', english: 'Look! The sun is shining.', uzbek: 'Qara! Quyosh charaqlayapti.' },
    ],
    prompt: 'Bugungi ob-havoni ayt.',
    choices: [
      { english: 'It is sunny today.', uzbek: 'Bugun havo quyoshli.' },
      { english: 'It is snowy today.', uzbek: 'Bugun qor yog‘moqda.' },
      { english: 'It is rainy today.', uzbek: 'Bugun yomg‘ir yog‘moqda.' },
    ], answer: 'It is sunny today.',
  },
  {
    id: 'family', age: '6-8', title: 'Oilam', coverKey: 'family:Mother',
    lines: [
      { speaker: 'Mushukcha', english: 'This is my mother.', uzbek: 'Bu mening onam.' },
      { speaker: 'Do‘st', english: 'Hello! Nice to meet you.', uzbek: 'Salom! Tanishganimdan xursandman.' },
    ],
    prompt: 'Mushukcha kimni tanishtirdi?',
    choices: [
      { english: 'This is my mother.', uzbek: 'Bu mening onam.' },
      { english: 'This is my brother.', uzbek: 'Bu mening akam yoki ukam.' },
      { english: 'This is my friend.', uzbek: 'Bu mening do‘stim.' },
    ], answer: 'This is my mother.',
  },
  {
    id: 'directions', age: '9-11', title: 'Yo‘l so‘rash', coverKey: 'places:Library',
    lines: [
      { speaker: 'Mushukcha', english: 'Excuse me, where is the library?', uzbek: 'Kechirasiz, kutubxona qayerda?' },
      { speaker: 'Do‘st', english: 'It is next to the museum.', uzbek: 'U muzeyning yonida.' },
      { speaker: 'Mushukcha', english: 'Can I go there by bus?', uzbek: 'U yerga avtobusda borsam bo‘ladimi?' },
    ],
    prompt: 'Do‘st qanday javob beradi?',
    choices: [
      { english: 'Yes, take bus number five.', uzbek: 'Ha, beshinchi avtobusga chiq.' },
      { english: 'My book is blue.', uzbek: 'Kitobim ko‘k.' },
      { english: 'She is a doctor.', uzbek: 'U shifokor.' },
    ], answer: 'Yes, take bus number five.',
  },
  {
    id: 'cafe', age: '12-15', title: 'Kafeda', coverKey: 'food:Sandwich',
    lines: [
      { speaker: 'Do‘st', english: 'Hi! What would you like to order?', uzbek: 'Salom! Nima buyurtma qilasiz?' },
      { speaker: 'Mushukcha', english: 'I would like a cheese sandwich, please.', uzbek: 'Pishloqli sendvich bersangiz.' },
      { speaker: 'Do‘st', english: 'Would you like anything to drink?', uzbek: 'Biror ichimlik ham olasizmi?' },
    ],
    prompt: 'Eng mos va muloyim javobni tanla.',
    choices: [
      { english: 'Just a glass of water, please.', uzbek: 'Faqat bir stakan suv, iltimos.' },
      { english: 'I drank water yesterday.', uzbek: 'Kecha suv ichdim.' },
      { english: 'Give me water now!', uzbek: 'Hozir suv ber!' },
    ], answer: 'Just a glass of water, please.',
  },
  {
    id: 'weekend', age: '12-15', title: 'Dam olish rejasi', coverKey: 'days:Weekend',
    lines: [
      { speaker: 'Mushukcha', english: 'Are you doing anything this weekend?', uzbek: 'Dam olish kunlari biror rejang bormi?' },
      { speaker: 'Do‘st', english: 'Not really. Do you have an idea?', uzbek: 'Uncha emas. Biror taklifing bormi?' },
      { speaker: 'Mushukcha', english: 'Why don’t we go to the space museum?', uzbek: 'Koinot muzeyiga bormaymizmi?' },
    ],
    prompt: 'Do‘st taklifga rozi. U nima deydi?',
    choices: [
      { english: 'That sounds great! What time shall we meet?', uzbek: 'Zo‘r-ku! Soat nechada uchrashamiz?' },
      { english: 'Sorry, I can’t. I am busy.', uzbek: 'Uzr, borolmayman. Bandman.' },
      { english: 'The museum was built long ago.', uzbek: 'Muzey ancha oldin qurilgan.' },
    ], answer: 'That sounds great! What time shall we meet?',
  },
  {
    id: 'airport', age: '12-15', title: 'Aeroportda', coverKey: 'transport:Plane',
    lines: [
      { speaker: 'Do‘st', english: 'Good morning. May I see your passport?', uzbek: 'Xayrli tong. Pasportingizni ko‘rsam maylimi?' },
      { speaker: 'Mushukcha', english: 'Of course. Here it is.', uzbek: 'Albatta. Mana.' },
      { speaker: 'Do‘st', english: 'How many bags do you have?', uzbek: 'Nechta sumkangiz bor?' },
    ],
    prompt: 'Mushukcha nima deb javob beradi?',
    choices: [
      { english: 'I have one suitcase and a backpack.', uzbek: 'Bitta jomadon va bitta ryukzagim bor.' },
      { english: 'I have been here for two hours.', uzbek: 'Bu yerda ikki soatdan beri turibman.' },
      { english: 'My bag was very expensive.', uzbek: 'Sumkam juda qimmat edi.' },
    ], answer: 'I have one suitcase and a backpack.',
  },
  {
    id: 'toy', age: '6-8', title: 'Yo‘qolgan to‘p', coverKey: 'things:Ball',
    lines: [
      { speaker: 'Mushukcha', english: 'Where is my ball?', uzbek: 'To‘pim qayerda?' },
      { speaker: 'Do‘st', english: 'It is under the table.', uzbek: 'U stol tagida.' },
    ],
    prompt: 'Mushukcha to‘pni topdi. U nima deydi?',
    choices: [
      { english: 'Thanks! You are a good friend.', uzbek: 'Rahmat! Sen yaxshi do‘stsan.' },
      { english: 'Good night!', uzbek: 'Xayrli tun!' },
      { english: 'I am a car.', uzbek: 'Men mashinaman.' },
    ], answer: 'Thanks! You are a good friend.',
  },
  {
    id: 'birthday', age: '9-11', title: 'Tug‘ilgan kun', coverKey: 'food:Cake',
    lines: [
      { speaker: 'Do‘st', english: 'When is your birthday?', uzbek: 'Tug‘ilgan kuning qachon?' },
      { speaker: 'Mushukcha', english: 'It is on Saturday. Can you come to my party?', uzbek: 'Shanba kuni. Bayramimga kela olasanmi?' },
    ],
    prompt: 'Do‘st taklifga rozi. U nima deydi?',
    choices: [
      { english: 'Yes, I can! What time does it start?', uzbek: 'Ha, kelaman! Soat nechada boshlanadi?' },
      { english: 'It was a big cake.', uzbek: 'Bu katta tort edi.' },
      { english: 'No, it is my pencil.', uzbek: 'Yo‘q, bu mening qalamim.' },
    ], answer: 'Yes, I can! What time does it start?',
  },
  {
    id: 'doctor', age: '12-15', title: 'Shifokor qabulida', coverKey: 'jobs:Doctor',
    lines: [
      { speaker: 'Do‘st', english: 'What seems to be the problem?', uzbek: 'Nima bezovta qilyapti?' },
      { speaker: 'Mushukcha', english: 'I have had a headache since yesterday.', uzbek: 'Kechadan beri boshim og‘riyapti.' },
      { speaker: 'Do‘st', english: 'Have you taken any medicine?', uzbek: 'Biror dori ichdingizmi?' },
    ],
    prompt: 'Eng mos javobni tanla.',
    choices: [
      { english: 'No, I haven’t taken anything yet.', uzbek: 'Yo‘q, hali hech narsa ichmadim.' },
      { english: 'Yes, I am going to school.', uzbek: 'Ha, maktabga ketyapman.' },
      { english: 'The doctor was very kind.', uzbek: 'Shifokor juda mehribon edi.' },
    ], answer: 'No, I haven’t taken anything yet.',
  },
];

export type Story = {
  id: string;
  age: AgeGroup;
  title: string;
  coverKey: string;
  lines: { english: string; uzbek: string; imageKey: string }[];
  questions: { prompt: string; choices: string[]; answer: string }[];
};

export const stories: Story[] = [
  {
    id: 'market', age: '6-8', title: 'Bozordagi mevalar', coverKey: 'places:Market',
    lines: [
      { english: 'Mimi goes to the market.', uzbek: 'Mimi bozorga boradi.', imageKey: 'places:Market' },
      { english: 'She sees a red apple and a yellow banana.', uzbek: 'U qizil olma va sariq bananni ko‘radi.', imageKey: 'fruits:Banana' },
      { english: 'Mimi takes the red apple.', uzbek: 'Mimi qizil olmani oladi.', imageKey: 'things:Apple' },
    ],
    questions: [
      { prompt: 'Mimi qayerga bordi?', choices: ['Bozorga', 'Maktabga', 'Uyga'], answer: 'Bozorga' },
      { prompt: 'Mimi qaysi mevani oldi?', choices: ['Qizil olma', 'Sariq banan', 'Yashil nok'], answer: 'Qizil olma' },
    ],
  },
  {
    id: 'park', age: '6-8', title: 'Bog‘dagi do‘st', coverKey: 'places:Park',
    lines: [
      { english: 'It is a sunny day.', uzbek: 'Bugun havo quyoshli.', imageKey: 'weather:Sunny' },
      { english: 'Mimi goes to the park with a ball.', uzbek: 'Mimi to‘p bilan bog‘ga boradi.', imageKey: 'things:Ball' },
      { english: 'A little dog plays with Mimi.', uzbek: 'Kichkina it Mimi bilan o‘ynaydi.', imageKey: 'animals:Dog' },
    ],
    questions: [
      { prompt: 'Mimi qayerga bordi?', choices: ['Bog‘ga', 'Bozorga', 'Maktabga'], answer: 'Bog‘ga' },
      { prompt: 'Kim Mimi bilan o‘ynadi?', choices: ['Kichkina it', 'Katta ayiq', 'Sariq qush'], answer: 'Kichkina it' },
    ],
  },
  {
    id: 'school-day', age: '6-8', title: 'Maktab kuni', coverKey: 'school:Bag',
    lines: [
      { english: 'Mimi puts a book in her bag.', uzbek: 'Mimi sumkasiga kitob soladi.', imageKey: 'things:Book' },
      { english: 'She takes a pencil to school.', uzbek: 'U maktabga qalam olib boradi.', imageKey: 'school:Pencil' },
      { english: 'Mimi writes in her notebook.', uzbek: 'Mimi daftariga yozadi.', imageKey: 'school:Notebook' },
    ],
    questions: [
      { prompt: 'Mimi sumkasiga nima soldi?', choices: ['Kitob', 'Olma', 'To‘p'], answer: 'Kitob' },
      { prompt: 'Mimi nimaga yozdi?', choices: ['Daftarga', 'Derazaga', 'Stolga'], answer: 'Daftarga' },
    ],
  },
  {
    id: 'lost-dog', age: '9-11', title: 'Yo‘qolgan it', coverKey: 'animals:Dog',
    lines: [
      { english: 'Aziz finds a small dog near the school.', uzbek: 'Aziz maktab yonida kichkina itni topib oladi.', imageKey: 'animals:Dog' },
      { english: 'The dog is cold and hungry.', uzbek: 'It sovqotgan va och.', imageKey: 'weather:Cold' },
      { english: 'He gives the dog some bread and water.', uzbek: 'U itga non va suv beradi.', imageKey: 'food:Bread' },
      { english: 'A police officer helps him find the owner.', uzbek: 'Politsiyachi unga it egasini topishda yordam beradi.', imageKey: 'jobs:Police officer' },
    ],
    questions: [
      { prompt: 'Aziz itni qayerdan topdi?', choices: ['Maktab yonidan', 'Bozordan', 'Hayvonot bog‘idan'], answer: 'Maktab yonidan' },
      { prompt: 'Aziz itga nima berdi?', choices: ['Non va suv', 'Baliq', 'To‘p'], answer: 'Non va suv' },
      { prompt: 'Egasini topishga kim yordam berdi?', choices: ['Politsiyachi', 'O‘qituvchi', 'Shifokor'], answer: 'Politsiyachi' },
    ],
  },
  {
    id: 'first-concert', age: '9-11', title: 'Birinchi konsert', coverKey: 'music:Guitar',
    lines: [
      { english: 'Lola plays the guitar every evening.', uzbek: 'Lola har oqshom gitara chaladi.', imageKey: 'music:Guitar' },
      { english: 'On Saturday there is a concert at school.', uzbek: 'Shanba kuni maktabda konsert bor.', imageKey: 'days:Saturday' },
      { english: 'Lola is scared, but her friend smiles at her.', uzbek: 'Lola qo‘rqadi, lekin do‘sti unga jilmayib qaraydi.', imageKey: 'feelings:Scared' },
      { english: 'She plays well and everybody is happy.', uzbek: 'U yaxshi chaladi va hamma xursand bo‘ladi.', imageKey: 'feelings:Happy' },
    ],
    questions: [
      { prompt: 'Lola qaysi asbobni chaladi?', choices: ['Gitara', 'Pianino', 'Baraban'], answer: 'Gitara' },
      { prompt: 'Konsert qaysi kuni?', choices: ['Shanba', 'Dushanba', 'Juma'], answer: 'Shanba' },
      { prompt: 'Lola boshida o‘zini qanday his qildi?', choices: ['Qo‘rqdi', 'Jahli chiqdi', 'Uyqusi keldi'], answer: 'Qo‘rqdi' },
    ],
  },
  {
    id: 'silk-road', age: '12-15', title: 'Registondagi kun', coverKey: 'places:Museum',
    lines: [
      { english: 'Last spring Madina travelled to Samarkand with her class.', uzbek: 'O‘tgan bahorda Madina sinfi bilan Samarqandga bordi.', imageKey: 'transport:Train' },
      { english: 'They took an early train and arrived before noon.', uzbek: 'Ular ertalabki poyezdga chiqib, tushgacha yetib kelishdi.', imageKey: 'things:Clock' },
      { english: 'The blue tiles of Registan were brighter than in the photos.', uzbek: 'Registonning ko‘k koshinlari suratdagidan yorqinroq edi.', imageKey: 'hobbies:Photography' },
      { english: 'A guide explained that traders had met here for centuries.', uzbek: 'Gid savdogarlar bu yerda asrlar davomida uchrashganini aytdi.', imageKey: 'places:Market' },
      { english: 'Madina decided to write about the trip in English.', uzbek: 'Madina safar haqida ingliz tilida yozishga qaror qildi.', imageKey: 'actions:Write' },
    ],
    questions: [
      { prompt: 'How did the class travel?', choices: ['By train', 'By plane', 'By bus'], answer: 'By train' },
      { prompt: 'What did Madina think about the tiles?', choices: ['They were brighter than in the photos', 'They were too old', 'They were red'], answer: 'They were brighter than in the photos' },
      { prompt: 'What did she decide to do?', choices: ['Write about the trip', 'Become a trader', 'Stay in Samarkand'], answer: 'Write about the trip' },
    ],
  },
  {
    id: 'phone-free', age: '12-15', title: 'Telefonsiz bir kun', coverKey: 'things:Phone',
    lines: [
      { english: 'Jasur spent five hours a day on his phone.', uzbek: 'Jasur kuniga besh soatini telefonda o‘tkazardi.', imageKey: 'things:Phone' },
      { english: 'One day the battery died, and he couldn’t find the charger.', uzbek: 'Bir kuni batareya tugadi, u zaryadlovchini topa olmadi.', imageKey: 'feelings:Surprised' },
      { english: 'At first he was bored, so he went outside.', uzbek: 'Avvaliga zerikdi va tashqariga chiqdi.', imageKey: 'places:Park' },
      { english: 'He played basketball and met two new friends.', uzbek: 'U basketbol o‘ynadi va ikki yangi do‘st orttirdi.', imageKey: 'sports:Basketball' },
      { english: 'Now he leaves his phone at home every Sunday.', uzbek: 'Endi u har yakshanba telefonini uyda qoldiradi.', imageKey: 'days:Sunday' },
    ],
    questions: [
      { prompt: 'Why did Jasur stop using his phone that day?', choices: ['The battery died', 'His mother took it', 'He sold it'], answer: 'The battery died' },
      { prompt: 'What did he do outside?', choices: ['Played basketball', 'Went swimming', 'Bought a charger'], answer: 'Played basketball' },
      { prompt: 'What does he do every Sunday now?', choices: ['Leaves his phone at home', 'Watches films', 'Plays phone games'], answer: 'Leaves his phone at home' },
    ],
  },
  {
    id: 'farm-day', age: '6-8', title: 'Fermada bir kun', coverKey: 'farm:Cow',
    lines: [
      { english: 'Mimi is on a farm.', uzbek: 'Mimi fermada.', imageKey: 'farm:Goat' },
      { english: 'She sees a big cow and a small duck.', uzbek: 'U katta sigir va kichik o‘rdakni ko‘radi.', imageKey: 'farm:Cow' },
      { english: 'The duck swims in the river.', uzbek: 'O‘rdak daryoda suzadi.', imageKey: 'farm:Duck' },
      { english: 'Mimi is happy.', uzbek: 'Mimi xursand.', imageKey: 'feelings:Happy' },
    ],
    questions: [
      { prompt: 'Mimi qayerda?', choices: ['Fermada', 'Maktabda', 'Dengizda'], answer: 'Fermada' },
      { prompt: 'Kim daryoda suzadi?', choices: ['O‘rdak', 'Sigir', 'Mimi'], answer: 'O‘rdak' },
    ],
  },
  {
    id: 'snow-day', age: '9-11', title: 'Qorli kun', coverKey: 'weather:Snowy',
    lines: [
      { english: 'It was cold on Monday morning.', uzbek: 'Dushanba ertalab havo sovuq edi.', imageKey: 'weather:Cold' },
      { english: 'There was a lot of snow, and the bus was late.', uzbek: 'Qor ko‘p yoqqan, avtobus kechikkan edi.', imageKey: 'transport:Bus' },
      { english: 'Kamila and her brother walked to school.', uzbek: 'Kamila va ukasi maktabga piyoda borishdi.', imageKey: 'actions:Walk' },
      { english: 'They were cold, but they were not late.', uzbek: 'Ular sovqotishdi, lekin kechikishmadi.', imageKey: 'things:Clock' },
    ],
    questions: [
      { prompt: 'Avtobusga nima bo‘ldi?', choices: ['Kechikdi', 'Buzildi', 'Erta keldi'], answer: 'Kechikdi' },
      { prompt: 'Kamila maktabga qanday bordi?', choices: ['Piyoda', 'Taksida', 'Velosipedda'], answer: 'Piyoda' },
      { prompt: 'Ular darsga kechikishdimi?', choices: ['Yo‘q', 'Ha', 'Maktab yopiq edi'], answer: 'Yo‘q' },
    ],
  },
  {
    id: 'young-inventor', age: '12-15', title: 'Yosh ixtirochi', coverKey: 'things:Key',
    lines: [
      { english: 'Dilnoza’s grandfather often lost his keys.', uzbek: 'Dilnozaning bobosi kalitlarini tez-tez yo‘qotardi.', imageKey: 'family:Grandfather' },
      { english: 'She decided to build a small device that could find them.', uzbek: 'U ularni topadigan kichik qurilma yasashga qaror qildi.', imageKey: 'things:Key' },
      { english: 'Her first three models didn’t work, but she didn’t give up.', uzbek: 'Dastlabki uchta modeli ishlamadi, lekin u taslim bo‘lmadi.', imageKey: 'feelings:Tired' },
      { english: 'The fourth one made a sound when you clapped.', uzbek: 'To‘rtinchisi qarsak chalinganda ovoz chiqardi.', imageKey: 'music:Microphone' },
      { english: 'Now her invention is used by many older people.', uzbek: 'Endi uning ixtirosidan ko‘p keksalar foydalanadi.', imageKey: 'family:Grandmother' },
    ],
    questions: [
      { prompt: 'Why did Dilnoza build the device?', choices: ['To help her grandfather', 'To win money', 'To play music'], answer: 'To help her grandfather' },
      { prompt: 'How many models did not work?', choices: ['Three', 'One', 'Four'], answer: 'Three' },
      { prompt: 'What made the device sound?', choices: ['Clapping', 'A phone call', 'A key'], answer: 'Clapping' },
    ],
  },
];
