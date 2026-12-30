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
    id: 'school', age: '9-12', title: 'Maktabda', coverKey: 'school:Pencil',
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
    id: 'weather', age: '9-12', title: 'Ob-havo', coverKey: 'weather:Sunny',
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
      { english: 'This is my brother.', uzbek: 'Bu mening akam.' },
      { english: 'This is my friend.', uzbek: 'Bu mening do‘stim.' },
    ], answer: 'This is my mother.',
  },
  {
    id: 'directions', age: '9-12', title: 'Yo‘l so‘rash', coverKey: 'places:Library',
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
    id: 'cafe', age: '9-12', title: 'Kafeda', coverKey: 'food:Sandwich',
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
    id: 'weekend', age: '9-12', title: 'Dam olish rejasi', coverKey: 'days:Weekend',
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
    id: 'birthday', age: '9-12', title: 'Tug‘ilgan kun', coverKey: 'food:Cake',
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
    id: 'snack', age: '6-8', title: 'Och qoldim', coverKey: 'food:Sandwich',
    lines: [
      { speaker: 'Do‘st', english: 'I am hungry.', uzbek: 'Qornim och.' },
      { speaker: 'Mushukcha', english: 'Do you like cheese?', uzbek: 'Pishloqni yoqtirasanmi?' },
      { speaker: 'Do‘st', english: 'Yes, I do!', uzbek: 'Ha, yoqtiraman!' },
    ],
    prompt: 'Mushukcha endi nima deydi?',
    choices: [
      { english: 'Here is a cheese sandwich.', uzbek: 'Mana pishloqli sendvich.' },
      { english: 'The sky is blue.', uzbek: 'Osmon ko‘k.' },
      { english: 'I am six years old.', uzbek: 'Men olti yoshdaman.' },
    ], answer: 'Here is a cheese sandwich.',
  },
  {
    id: 'pet', age: '6-8', title: 'Mening itim', coverKey: 'animals:Dog',
    lines: [
      { speaker: 'Mushukcha', english: 'Is this your dog?', uzbek: 'Bu sening itingmi?' },
      { speaker: 'Do‘st', english: 'Yes, his name is Rex.', uzbek: 'Ha, uning ismi Reks.' },
      { speaker: 'Mushukcha', english: 'What can he do?', uzbek: 'U nima qila oladi?' },
    ],
    prompt: 'Do‘st qanday javob beradi?',
    choices: [
      { english: 'He can jump high.', uzbek: 'U baland sakray oladi.' },
      { english: 'It is on the table.', uzbek: 'U stol ustida.' },
      { english: 'I like red apples.', uzbek: 'Men qizil olmalarni yoqtiraman.' },
    ], answer: 'He can jump high.',
  },
  {
    id: 'shop', age: '9-12', title: 'Do‘konda', coverKey: 'things:Book',
    lines: [
      { speaker: 'Do‘st', english: 'Hello, I want to buy a notebook.', uzbek: 'Salom, daftar sotib olmoqchiman.' },
      { speaker: 'Mushukcha', english: 'What colour do you like?', uzbek: 'Qaysi rangni yoqtirasan?' },
      { speaker: 'Do‘st', english: 'Blue, please. How much is it?', uzbek: 'Ko‘k, iltimos. Qancha turadi?' },
    ],
    prompt: 'Mushukcha qanday javob beradi?',
    choices: [
      { english: 'It is two dollars.', uzbek: 'Ikki dollar.' },
      { english: 'It is Tuesday.', uzbek: 'Bugun seshanba.' },
      { english: 'It is under the chair.', uzbek: 'U stul tagida.' },
    ], answer: 'It is two dollars.',
  },
  {
    id: 'sports-club', age: '9-12', title: 'Sport to‘garagi', coverKey: 'sports:Basketball',
    lines: [
      { speaker: 'Mushukcha', english: 'What do you do after school?', uzbek: 'Maktabdan keyin nima qilasan?' },
      { speaker: 'Do‘st', english: 'I play basketball on Tuesday and Friday.', uzbek: 'Seshanba va juma kunlari basketbol o‘ynayman.' },
      { speaker: 'Mushukcha', english: 'Can I come with you?', uzbek: 'Sen bilan borsam bo‘ladimi?' },
    ],
    prompt: 'Do‘st qanday javob beradi?',
    choices: [
      { english: 'Of course! Bring your sports shoes.', uzbek: 'Albatta! Sport poyabzalingni olib kel.' },
      { english: 'My brother is ten.', uzbek: 'Ukam o‘n yoshda.' },
      { english: 'It was cold yesterday.', uzbek: 'Kecha sovuq edi.' },
    ], answer: 'Of course! Bring your sports shoes.',
  },
];

export type Story = {
  id: string;
  age: AgeGroup;
  title: string;
  coverKey: string;
  lines: { english: string; uzbek: string; imageKey?: string; speaker?: string }[];
  questions: { prompt: string; choices: string[]; answer: string }[];
};

/** The last eight are Aesop’s fables (public domain), told again in short sentences for each age. */
export const stories: Story[] = [
  {
    id: 'meeting', age: '6-8', title: 'Tanishamiz', coverKey: 'greetings:Hello',
    lines: [
      { speaker: 'Mushukcha', english: 'Hello! My name is Mimi.', uzbek: 'Salom! Mening ismim Mimi.' },
      { speaker: 'Mushukcha', english: 'What is your name?', uzbek: 'Isming nima?' },
      { speaker: 'Do‘st', english: 'Hello, my name is Aziz.', uzbek: 'Salom, mening ismim Aziz.' },
      { speaker: 'Mushukcha', english: 'Hello! Nice to meet you.', uzbek: 'Salom! Tanishganimizdan xursandman.' },
    ],
    questions: [
      { prompt: 'Mushukchaning ismi nima?', choices: ['Mimi', 'Aziz', 'Lola'], answer: 'Mimi' },
      { prompt: 'Mimi kim bilan tanishdi?', choices: ['Aziz bilan', 'Lola bilan', 'Kamila bilan'], answer: 'Aziz bilan' },
    ],
  },
  {
    id: 'new-friend', age: '9-12', title: 'Yangi do‘st', coverKey: 'greetings:Hello',
    lines: [
      { speaker: 'Do‘st', english: 'Hello, my name is Aziz.', uzbek: 'Salom, mening ismim Aziz.' },
      { speaker: 'Mushukcha', english: 'Hello! Nice to meet you.', uzbek: 'Salom! Tanishganimizdan xursandman.' },
      { speaker: 'Do‘st', english: 'What is your name?', uzbek: 'Isming nima?' },
      { speaker: 'Mushukcha', english: 'My name is Mimi.', uzbek: 'Mening ismim Mimi.' },
      { speaker: 'Do‘st', english: 'How old are you?', uzbek: 'Yoshing nechada?' },
      { speaker: 'Mushukcha', english: 'I am seven.', uzbek: 'Men yetti yoshdaman.' },
    ],
    questions: [
      { prompt: 'Kim birinchi salom berdi?', choices: ['Aziz', 'Mimi', 'Lola'], answer: 'Aziz' },
      { prompt: 'Mimi kim bilan tanishdi?', choices: ['Aziz bilan', 'Lola bilan', 'Kamila bilan'], answer: 'Aziz bilan' },
      { prompt: 'Mimi necha yoshda?', choices: ['Yetti', 'Olti', 'Sakkiz'], answer: 'Yetti' },
    ],
  },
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
    id: 'lost-dog', age: '9-12', title: 'Yo‘qolgan it', coverKey: 'animals:Dog',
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
    id: 'first-concert', age: '9-12', title: 'Birinchi konsert', coverKey: 'music:Guitar',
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
    id: 'snow-day', age: '9-12', title: 'Qorli kun', coverKey: 'weather:Snowy',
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
    id: 'birthday-cake', age: '6-8', title: 'Tug‘ilgan kun torti', coverKey: 'food:Cake',
    lines: [
      { english: 'Today is Mimi’s birthday.', uzbek: 'Bugun Mimining tug‘ilgan kuni.', imageKey: 'feelings:Happy' },
      { english: 'Her mother makes a big cake.', uzbek: 'Onasi katta tort tayyorlaydi.', imageKey: 'food:Cake' },
      { english: 'There are six cherries on the cake.', uzbek: 'Tortda oltita gilos bor.', imageKey: 'fruits:Cherry' },
      { english: 'Mimi gives the cake to her friends.', uzbek: 'Mimi do‘stlariga tort beradi.', imageKey: 'family:Friend' },
    ],
    questions: [
      { prompt: 'Bugun nima bayram?', choices: ['Tug‘ilgan kun', 'Yangi yil', 'Navro‘z'], answer: 'Tug‘ilgan kun' },
      { prompt: 'Tortda nechta gilos bor?', choices: ['Oltita', 'Ikkita', 'O‘nta'], answer: 'Oltita' },
    ],
  },
  {
    id: 'lost-hat', age: '6-8', title: 'Shlyapa qayerda?', coverKey: 'clothes:Hat',
    lines: [
      { english: 'Mimi can’t find her blue hat.', uzbek: 'Mimi ko‘k shlyapasini topa olmayapti.', imageKey: 'clothes:Hat' },
      { english: 'It is not under the bed.', uzbek: 'U karavot tagida emas.', imageKey: 'home:Bed' },
      { english: 'It is not on the table.', uzbek: 'U stol ustida ham emas.', imageKey: 'home:Table' },
      { english: 'Look! The hat is on the dog!', uzbek: 'Qara! Shlyapa itning boshida!', imageKey: 'animals:Dog' },
    ],
    questions: [
      { prompt: 'Mimi nimani qidirdi?', choices: ['Shlyapasini', 'To‘pini', 'Kitobini'], answer: 'Shlyapasini' },
      { prompt: 'Shlyapa kimda edi?', choices: ['Itda', 'Qushda', 'Onasida'], answer: 'Itda' },
    ],
  },
  {
    id: 'rainy-day', age: '6-8', title: 'Yomg‘irli kun', coverKey: 'weather:Rainy',
    lines: [
      { english: 'It is rainy today.', uzbek: 'Bugun havo yomg‘irli.', imageKey: 'weather:Rainy' },
      { english: 'Mimi can’t go to the park.', uzbek: 'Mimi bog‘ga bora olmaydi.', imageKey: 'places:Park' },
      { english: 'She reads a book at home.', uzbek: 'U uyda kitob o‘qiydi.', imageKey: 'things:Book' },
      { english: 'Now the sun is out!', uzbek: 'Mana, quyosh chiqdi!', imageKey: 'nature:Sun' },
    ],
    questions: [
      { prompt: 'Bugun ob-havo qanday edi?', choices: ['Yomg‘irli', 'Qorli', 'Shamolli'], answer: 'Yomg‘irli' },
      { prompt: 'Mimi uyda nima qildi?', choices: ['Kitob o‘qidi', 'Uxladi', 'Tort yedi'], answer: 'Kitob o‘qidi' },
    ],
  },
  {
    id: 'school-garden', age: '9-12', title: 'Maktab bog‘i', coverKey: 'vegetables:Carrot',
    lines: [
      { english: 'Our class has a small garden behind the school.', uzbek: 'Sinfimizning maktab orqasida kichik bog‘i bor.', imageKey: 'nature:Tree' },
      { english: 'On Monday we put the carrot seeds in the ground.', uzbek: 'Dushanba kuni yerga sabzi urug‘ini ekdik.', imageKey: 'vegetables:Carrot' },
      { english: 'Every day one student gives them water.', uzbek: 'Har kuni bitta o‘quvchi ularni sug‘oradi.', imageKey: 'weather:Rainy' },
      { english: 'After three months the carrots were big and orange.', uzbek: 'Uch oydan keyin sabzilar katta va to‘q sariq bo‘ldi.', imageKey: 'feelings:Surprised' },
      { english: 'We made soup for the whole school.', uzbek: 'Biz butun maktabga sho‘rva pishirdik.', imageKey: 'food:Soup' },
    ],
    questions: [
      { prompt: 'Bolalar nima ekishdi?', choices: ['Sabzi', 'Pomidorlar', 'Gullar'], answer: 'Sabzi' },
      { prompt: 'Sabzilar qancha vaqtda o‘sdi?', choices: ['Uch oyda', 'Uch kunda', 'Bir yilda'], answer: 'Uch oyda' },
      { prompt: 'Sabzidan nima tayyorlashdi?', choices: ['Sho‘rva', 'Tort', 'Sharbat'], answer: 'Sho‘rva' },
    ],
  },
  {
    id: 'big-match', age: '9-12', title: 'Katta o‘yin', coverKey: 'sports:Football',
    lines: [
      { english: 'Today our team plays an important match.', uzbek: 'Bugun jamoamiz muhim o‘yin o‘ynaydi.', imageKey: 'sports:Football' },
      { english: 'Jasur is the smallest boy in the team, but he is very fast.', uzbek: 'Jasur jamoadagi eng kichkina bola, lekin u juda tez.', imageKey: 'sports:Running' },
      { english: 'In the last minute he gets the ball and runs.', uzbek: 'Oxirgi daqiqada u to‘pni oladi va yuguradi.', imageKey: 'things:Clock' },
      { english: 'Goal! Everybody shouts his name.', uzbek: 'Gol! Hamma uning ismini aytib qichqiradi.', imageKey: 'feelings:Excited' },
      { english: 'After the match he is tired but very happy.', uzbek: 'O‘yindan keyin u charchagan, lekin juda xursand.', imageKey: 'feelings:Happy' },
    ],
    questions: [
      { prompt: 'Jasur qanday bola?', choices: ['Kichkina, lekin tez', 'Katta va kuchli', 'Baland, lekin sekin'], answer: 'Kichkina, lekin tez' },
      { prompt: 'U golni qachon urdi?', choices: ['Oxirgi daqiqada', 'O‘yin boshida', 'Tanaffusda'], answer: 'Oxirgi daqiqada' },
      { prompt: 'O‘yindan keyin u o‘zini qanday his qildi?', choices: ['Charchagan, lekin xursand edi', 'U xafa edi', 'Jahli chiqqan edi'], answer: 'Charchagan, lekin xursand edi' },
    ],
  },
  {
    id: 'night-train', age: '9-12', title: 'Tungi poyezd', coverKey: 'transport:Train',
    lines: [
      { english: 'Laylo and her father are on the train to Khiva.', uzbek: 'Laylo otasi bilan Xivaga ketayotgan poyezdda.', imageKey: 'transport:Train' },
      { english: 'It is night, and she can see many stars.', uzbek: 'Tun, u ko‘p yulduzlarni ko‘ryapti.', imageKey: 'nature:Star' },
      { english: 'An old woman gives them warm bread and tea.', uzbek: 'Bir keksa ayol ularga issiq non va choy beradi.', imageKey: 'food:Bread' },
      { english: 'Laylo sleeps, and in the morning they are in Khiva.', uzbek: 'Laylo uxlaydi, ertalab esa ular Xivada bo‘ladi.', imageKey: 'nature:Sun' },
      { english: 'The old city is more beautiful than in the pictures.', uzbek: 'Eski shahar rasmlardagidan ham chiroyli.', imageKey: 'places:Museum' },
    ],
    questions: [
      { prompt: 'Laylo kim bilan sayohat qildi?', choices: ['Otasi bilan', 'Buvisi bilan', 'Sinfi bilan'], answer: 'Otasi bilan' },
      { prompt: 'Keksa ayol ularga nima berdi?', choices: ['Non va choy', 'Meva', 'Shirinlik'], answer: 'Non va choy' },
      { prompt: 'Ular Xivaga qachon yetib bordi?', choices: ['Ertasi kuni ertalab', 'Shu kuni kechqurun', 'Tushda'], answer: 'Ertasi kuni ertalab' },
    ],
  },
  {
    id: 'cooking-contest', age: '9-12', title: 'Oshpazlar bellashuvi', coverKey: 'jobs:Chef',
    lines: [
      { english: 'Madina entered a cooking contest at her school.', uzbek: 'Madina maktabidagi pazandalik tanlovida qatnashdi.', imageKey: 'jobs:Chef' },
      { english: 'She wanted to make her grandmother’s soup.', uzbek: 'U buvisining sho‘rvasini pishirmoqchi edi.', imageKey: 'food:Soup' },
      { english: 'Ten minutes before the end she dropped the pot.', uzbek: 'Tugashiga o‘n daqiqa qolganda u qozonni tushirib yubordi.', imageKey: 'things:Clock' },
      { english: 'She didn’t cry, she took bread, cheese and tomatoes.', uzbek: 'U yig‘lamadi, non, pishloq va pomidor oldi.', imageKey: 'food:Cheese' },
      { english: 'Her simple sandwich won the second prize.', uzbek: 'Uning oddiy sendvichi ikkinchi o‘rinni oldi.', imageKey: 'food:Sandwich' },
      { english: 'The judges said, “You never gave up.”', uzbek: 'Hakamlar: «Sen taslim bo‘lmading», deyishdi.', imageKey: 'feelings:Happy' },
    ],
    questions: [
      { prompt: 'What did Madina want to cook first?', choices: ['Her grandmother’s soup', 'A sandwich', 'A cake'], answer: 'Her grandmother’s soup' },
      { prompt: 'What happened ten minutes before the end?', choices: ['She dropped the pot', 'She won a prize', 'She went home'], answer: 'She dropped the pot' },
      { prompt: 'Why did the judges like her?', choices: ['She didn’t give up', 'She was the oldest', 'She cooked the most food'], answer: 'She didn’t give up' },
    ],
  },
  {
    id: 'lion-mouse', age: '6-8', title: 'Sher va sichqon', coverKey: 'animals:Lion',
    lines: [
      { english: 'A big lion catches a little mouse.', uzbek: 'Katta sher kichkina sichqonni tutib oladi.', imageKey: 'animals:Lion' },
      { english: 'The mouse says, “Please let me go!”', uzbek: 'Sichqon: «Iltimos, qo‘yib yubor!» deydi.', imageKey: 'feelings:Scared' },
      { english: 'The lion is kind and lets the mouse go.', uzbek: 'Sher mehribon, u sichqonni qo‘yib yuboradi.', imageKey: 'feelings:Happy' },
      { english: 'One day the lion can’t walk. He is in a net.', uzbek: 'Bir kuni sher yura olmaydi. U to‘rga tushgan.', imageKey: 'feelings:Sad' },
      { english: 'The little mouse cuts the net, and they are friends.', uzbek: 'Kichkina sichqon to‘rni kesadi, ular do‘st bo‘ladi.', imageKey: 'family:Friend' },
    ],
    questions: [
      { prompt: 'Sher kimni tutib oldi?', choices: ['Sichqonni', 'Quyonni', 'Qushni'], answer: 'Sichqonni' },
      { prompt: 'Sherga kim yordam berdi?', choices: ['Kichkina sichqon', 'Katta ayiq', 'Oq qo‘y'], answer: 'Kichkina sichqon' },
    ],
  },
  {
    id: 'rabbit-turtle', age: '6-8', title: 'Quyon va toshbaqa', coverKey: 'animals:Rabbit',
    lines: [
      { english: 'The rabbit is fast. The turtle is slow.', uzbek: 'Quyon tez. Toshbaqa sekin.', imageKey: 'animals:Rabbit' },
      { english: 'They run to the big tree.', uzbek: 'Ular katta daraxtgacha yugurishadi.', imageKey: 'nature:Tree' },
      { english: 'The rabbit sleeps under a flower.', uzbek: 'Quyon gul tagida uxlab qoladi.', imageKey: 'feelings:Sleepy' },
      { english: 'The turtle walks and walks. She is first!', uzbek: 'Toshbaqa yuradi, yuradi. U birinchi keladi!', imageKey: 'sea:Turtle' },
    ],
    questions: [
      { prompt: 'Kim uxlab qoldi?', choices: ['Quyon', 'Toshbaqa', 'It'], answer: 'Quyon' },
      { prompt: 'Kim birinchi keldi?', choices: ['Toshbaqa', 'Quyon', 'Mushuk'], answer: 'Toshbaqa' },
    ],
  },
  {
    id: 'clever-bird', age: '9-12', title: 'Aqlli qush', coverKey: 'animals:Bird',
    lines: [
      { english: 'It was a hot summer day, and a bird was very thirsty.', uzbek: 'Issiq yoz kuni edi, bir qush juda chanqagan edi.', imageKey: 'weather:Hot' },
      { english: 'She found a tall jug with a little water in it.', uzbek: 'U ichida ozgina suvi bor baland ko‘za topdi.', imageKey: 'animals:Bird' },
      { english: 'The water was too low for her.', uzbek: 'Suv juda pastda edi, u yeta olmadi.', imageKey: 'feelings:Sad' },
      { english: 'She put small stones into the jug, one after another.', uzbek: 'U ko‘zaga birin-ketin kichik toshlar tashladi.', imageKey: 'nature:Mountain' },
      { english: 'The water came up, and the clever bird drank it.', uzbek: 'Suv ko‘tarildi va aqlli qush uni ichdi.', imageKey: 'feelings:Happy' },
    ],
    questions: [
      { prompt: 'Qush nimani xohlardi?', choices: ['Suv ichishni', 'Uxlashni', 'Uchishni'], answer: 'Suv ichishni' },
      { prompt: 'U ko‘zaga nima tashladi?', choices: ['Kichik toshlar', 'Barglar', 'Mevalar'], answer: 'Kichik toshlar' },
      { prompt: 'Nega suv ko‘tarildi?', choices: ['Toshlar sababli', 'Yomg‘ir yog‘di', 'Qush suv quydi'], answer: 'Toshlar sababli' },
    ],
  },
  {
    id: 'ant-grasshopper', age: '9-12', title: 'Chumoli va chigirtka', coverKey: 'insects:Ant',
    lines: [
      { english: 'All summer the grasshopper sang and danced.', uzbek: 'Chigirtka butun yoz kuylab, raqsga tushdi.', imageKey: 'insects:Grasshopper' },
      { english: 'The ant carried food to her house every day.', uzbek: 'Chumoli har kuni uyiga ovqat tashidi.', imageKey: 'insects:Ant' },
      { english: 'Then winter came, and there was snow everywhere.', uzbek: 'Keyin qish keldi, hamma yoq qor bo‘ldi.', imageKey: 'weather:Snowy' },
      { english: 'The grasshopper was cold and had no food.', uzbek: 'Chigirtka sovqotdi, ovqati ham yo‘q edi.', imageKey: 'weather:Cold' },
      { english: 'The ant gave him some bread and said, “Next summer we will work together.”', uzbek: 'Chumoli unga non berib: «Kelasi yozda birga ishlaymiz», dedi.', imageKey: 'food:Bread' },
    ],
    questions: [
      { prompt: 'Yozda chigirtka nima qildi?', choices: ['Kuyladi va raqsga tushdi', 'Ovqat tashidi', 'Uy qurdi'], answer: 'Kuyladi va raqsga tushdi' },
      { prompt: 'Qishda chigirtkaga nima yetmadi?', choices: ['Ovqat', 'Toza suv', 'Do‘stlar'], answer: 'Ovqat' },
      { prompt: 'Chumoli nima qildi?', choices: ['Unga non berdi', 'Eshikni yopdi', 'Uxlab qoldi'], answer: 'Unga non berdi' },
    ],
  },
  {
    id: 'wind-sun', age: '9-12', title: 'Shamol va quyosh', coverKey: 'weather:Windy',
    lines: [
      { english: 'The wind and the sun saw a man in a long coat.', uzbek: 'Shamol va quyosh uzun palto kiygan odamni ko‘rdi.', imageKey: 'clothes:Coat' },
      { english: '“I am stronger than you,” said the wind.', uzbek: '«Men sendan kuchliroqman», dedi shamol.', imageKey: 'weather:Windy' },
      { english: 'The wind blew hard, but the man held his coat.', uzbek: 'Shamol qattiq esdi, lekin odam paltosini ushlab oldi.', imageKey: 'weather:Cold' },
      { english: 'Then the sun smiled, and the day became warm.', uzbek: 'Keyin quyosh jilmaydi, kun isib ketdi.', imageKey: 'nature:Sun' },
      { english: 'The man took off his coat, and the wind went away.', uzbek: 'Odam paltosini yechdi, shamol esa ketib qoldi.', imageKey: 'weather:Sunny' },
    ],
    questions: [
      { prompt: 'Odam nima kiygan edi?', choices: ['Uzun palto', 'Qizil shlyapa', 'Oq ko‘ylak'], answer: 'Uzun palto' },
      { prompt: 'Shamol esganda odam nima qildi?', choices: ['Paltosini ushladi', 'Paltosini yechdi', 'Uyga kirdi'], answer: 'Paltosini ushladi' },
      { prompt: 'Kim yutdi?', choices: ['Quyosh', 'Shamol', 'Hech kim'], answer: 'Quyosh' },
    ],
  },
  {
    id: 'boy-wolf', age: '9-12', title: 'Yolg‘onchi cho‘pon', coverKey: 'farm:Sheep',
    lines: [
      { english: 'A boy looked after the sheep of his village.', uzbek: 'Bir bola qishlog‘ining qo‘ylarini boqardi.', imageKey: 'farm:Sheep' },
      { english: 'He was bored, so he shouted, “A wolf! A wolf!”', uzbek: 'U zerikib: «Bo‘ri! Bo‘ri!» deb qichqirdi.', imageKey: 'music:Microphone' },
      { english: 'Everybody ran to help him, but there was no wolf.', uzbek: 'Hamma yordamga yugurdi, lekin bo‘ri yo‘q edi.', imageKey: 'sports:Running' },
      { english: 'He laughed and did the same thing the next day.', uzbek: 'U kuldi va ertasi kuni yana shunday qildi.', imageKey: 'feelings:Happy' },
      { english: 'Then a real wolf came, and he shouted again.', uzbek: 'Keyin haqiqiy bo‘ri keldi, u yana qichqirdi.', imageKey: 'feelings:Scared' },
      { english: 'This time nobody believed him, and nobody came.', uzbek: 'Bu safar unga hech kim ishonmadi, hech kim kelmadi.', imageKey: 'feelings:Sad' },
    ],
    questions: [
      { prompt: 'Why did the boy shout the first time?', choices: ['He was bored', 'He saw a wolf', 'He was hungry'], answer: 'He was bored' },
      { prompt: 'What did the people do the first time?', choices: ['They ran to help', 'They laughed', 'They stayed at home'], answer: 'They ran to help' },
      { prompt: 'Why did nobody come in the end?', choices: ['They didn’t believe him', 'They were asleep', 'They were afraid of the wolf'], answer: 'They didn’t believe him' },
    ],
  },
  {
    id: 'golden-egg', age: '9-12', title: 'Oltin tuxum', coverKey: 'food:Egg',
    lines: [
      { english: 'A poor farmer had a very unusual goose.', uzbek: 'Bir kambag‘al dehqonning juda g‘alati g‘ozi bor edi.', imageKey: 'jobs:Farmer' },
      { english: 'Every morning there was a golden egg under it.', uzbek: 'Har kuni ertalab uning tagida bitta oltin tuxum bo‘lardi.', imageKey: 'food:Egg' },
      { english: 'The farmer became rich, but he wanted more.', uzbek: 'Dehqon boyib ketdi, lekin ko‘proq narsa xohladi.', imageKey: 'feelings:Excited' },
      { english: '“If I sell the goose to the king, I will get a lot of money today,” he thought.', uzbek: '«G‘ozni shohga sotsam, bugunoq ko‘p pul olaman», deb o‘yladi u.', imageKey: 'places:Market' },
      { english: 'In the king’s house the goose never made a golden egg again.', uzbek: 'Shohning uyida g‘oz boshqa hech qachon oltin tuxum qo‘ymadi.', imageKey: 'things:House' },
      { english: 'The farmer spent all his money and had nothing left.', uzbek: 'Dehqon hamma pulini sarfladi va hech vaqosi qolmadi.', imageKey: 'feelings:Sad' },
    ],
    questions: [
      { prompt: 'What was special about the goose?', choices: ['It made golden eggs', 'It could speak', 'It was very big'], answer: 'It made golden eggs' },
      { prompt: 'Why did the farmer sell the goose?', choices: ['He wanted more money', 'He was ill', 'He didn’t like birds'], answer: 'He wanted more money' },
      { prompt: 'What did the farmer have at the end?', choices: ['Nothing', 'A new goose', 'A big house'], answer: 'Nothing' },
    ],
  },
  {
    id: 'bear-friends', age: '9-12', title: 'Ikki do‘st va ayiq', coverKey: 'animals:Bear',
    lines: [
      { english: 'Two friends were walking through a forest when they saw a bear.', uzbek: 'Ikki do‘st o‘rmonda ketayotib, ayiqni ko‘rib qoldi.', imageKey: 'animals:Bear' },
      { english: 'One of them climbed a tree and didn’t help his friend.', uzbek: 'Bittasi daraxtga chiqib oldi va do‘stiga yordam bermadi.', imageKey: 'nature:Tree' },
      { english: 'The other lay down on the ground and didn’t move.', uzbek: 'Ikkinchisi yerga yotib, qimirlamay turdi.', imageKey: 'feelings:Scared' },
      { english: 'The bear smelled his face and slowly walked away.', uzbek: 'Ayiq uning yuzini hidladi va sekin ketib qoldi.', imageKey: 'body:Nose' },
      { english: '“What did the bear tell you?” asked the first friend.', uzbek: '«Ayiq senga nima dedi?» deb so‘radi birinchi do‘sti.', imageKey: 'body:Ear' },
      { english: '“It said that a real friend doesn’t run away.”', uzbek: '«Haqiqiy do‘st qochib ketmaydi, dedi».', imageKey: 'family:Friend' },
    ],
    questions: [
      { prompt: 'Where did the first friend go?', choices: ['Up a tree', 'Into a river', 'Back home'], answer: 'Up a tree' },
      { prompt: 'What did the second friend do?', choices: ['He didn’t move', 'He ran away', 'He shouted'], answer: 'He didn’t move' },
      { prompt: 'What does the story teach us?', choices: ['Real friends help each other', 'Bears can talk', 'Trees are dangerous'], answer: 'Real friends help each other' },
    ],
  },
];
