export type Conversation = {
  id: string;
  title: string;
  coverKey: string;
  lines: { speaker: string; english: string; uzbek: string }[];
  prompt: string;
  choices: { english: string; uzbek: string }[];
  answer: string;
};

export const conversations: Conversation[] = [
  {
    id: 'greeting', title: 'Salomlashish', coverKey: 'greetings:Hello',
    lines: [
      { speaker: 'Mushukcha', english: 'Hello! My name is Mimi.', uzbek: 'Salom! Mening ismim Mimi.' },
      { speaker: 'Do‘st', english: 'Hello, Mimi! How are you?', uzbek: 'Salom, Mimi! Ahvoling qanday?' },
    ],
    prompt: 'Mimi qanday javob beradi?',
    choices: [
      { english: 'I am happy, thanks!', uzbek: 'Men xursandman, rahmat!' },
      { english: 'What is your name?', uzbek: 'Isming nima?' },
      { english: 'How old are you?', uzbek: 'Yoshing nechada?' },
    ], answer: 'I am happy, thanks!',
  },
  {
    id: 'fruit', title: 'Meva tanlash', coverKey: 'things:Apple',
    lines: [
      { speaker: 'Do‘st', english: 'Do you like apples?', uzbek: 'Sen olmalarni yoqtirasanmi?' },
      { speaker: 'Mushukcha', english: 'Yes, I like apples!', uzbek: 'Ha, men olmalarni yoqtiraman!' },
    ],
    prompt: 'Mushukcha qaysi gapni ayta oladi?',
    choices: [
      { english: 'I like red apples.', uzbek: 'Men qizil olmalarni yoqtiraman.' },
      { english: 'My ball is red.', uzbek: 'Mening to‘pim qizil.' },
      { english: 'My cat is black.', uzbek: 'Mening mushugim qora.' },
    ], answer: 'I like red apples.',
  },
  {
    id: 'school', title: 'Maktabda', coverKey: 'school:Pencil',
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
    id: 'weather', title: 'Ob-havo', coverKey: 'weather:Sunny',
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
    id: 'family', title: 'Oilam', coverKey: 'family:Mother',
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
    id: 'directions', title: 'Yo‘l so‘rash', coverKey: 'places:Library',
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
    id: 'cafe', title: 'Kafeda', coverKey: 'food:Sandwich',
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
    id: 'weekend', title: 'Dam olish rejasi', coverKey: 'days:Weekend',
    lines: [
      { speaker: 'Mushukcha', english: 'Are you doing anything this weekend?', uzbek: 'Dam olish kunlari biror rejang bormi?' },
      { speaker: 'Do‘st', english: 'Not really. Do you have an idea?', uzbek: 'Uncha emas. Biror taklifing bormi?' },
      { speaker: 'Mushukcha', english: 'Why don’t we go to the space museum?', uzbek: 'Koinot muzeyiga bormaymizmi?' },
    ],
    prompt: 'Do‘st taklifga rozi. U nima deydi?',
    choices: [
      { english: 'That sounds great! What time shall we meet?', uzbek: 'Zo‘r-ku! Soat nechada uchrashamiz?' },
      { english: 'Sorry, I can’t. I am busy.', uzbek: 'Uzr, borolmayman. Bandman.' },
      { english: 'The dog is in the garden.', uzbek: 'It bog‘da.' },
    ], answer: 'That sounds great! What time shall we meet?',
  },
  {
    id: 'toy', title: 'Yo‘qolgan to‘p', coverKey: 'things:Ball',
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
    id: 'birthday', title: 'Tug‘ilgan kun', coverKey: 'food:Cake',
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
    id: 'snack', title: 'Och qoldim', coverKey: 'food:Sandwich',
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
    id: 'pet', title: 'Mening itim', coverKey: 'animals:Dog',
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
    id: 'shop', title: 'Do‘konda', coverKey: 'things:Book',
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
    id: 'sports-club', title: 'Sport to‘garagi', coverKey: 'sports:Basketball',
    lines: [
      { speaker: 'Mushukcha', english: 'What do you do after school?', uzbek: 'Maktabdan keyin nima qilasan?' },
      { speaker: 'Do‘st', english: 'I play basketball on Tuesday and Friday.', uzbek: 'Seshanba va juma kunlari basketbol o‘ynayman.' },
      { speaker: 'Mushukcha', english: 'Can I come with you?', uzbek: 'Sen bilan borsam bo‘ladimi?' },
    ],
    prompt: 'Do‘st qanday javob beradi?',
    choices: [
      { english: 'Of course! Bring your sports shoes.', uzbek: 'Albatta! Sport poyabzalingni olib kel.' },
      { english: 'My brother is ten.', uzbek: 'Ukam o‘n yoshda.' },
      { english: 'The ball is under the bed.', uzbek: 'To‘p karavot tagida.' },
    ], answer: 'Of course! Bring your sports shoes.',
  },
  {
    id: 'hotel', title: 'Mehmonxonada', coverKey: 'town-places:Hotel',
    lines: [
      { speaker: 'Do‘st', english: 'Good evening. Can I help you?', uzbek: 'Xayrli kech. Sizga yordam bera olamanmi?' },
      { speaker: 'Mushukcha', english: 'Good evening. My surname is Brown.', uzbek: 'Xayrli kech. Mening familiyam Braun.' },
      { speaker: 'Do‘st', english: 'Could you spell that, please?', uzbek: 'Iltimos, uni harflab ayta olasizmi?' },
    ],
    prompt: 'Qiz qanday javob beradi?',
    choices: [
      { english: 'Of course. It is B-R-O-W-N.', uzbek: 'Albatta. B-R-O-W-N.' },
      { english: 'No, I am not hungry.', uzbek: 'Yo‘q, qornim och emas.' },
      { english: 'It is a brown dog.', uzbek: 'Bu jigarrang it.' },
    ], answer: 'Of course. It is B-R-O-W-N.',
  },
  {
    id: 'station', title: 'Vokzalda', coverKey: 'vehicles:Platform',
    lines: [
      { speaker: 'Mushukcha', english: 'Excuse me, which platform is the train to London?', uzbek: 'Kechirasiz, London poyezdi qaysi perronda?' },
      { speaker: 'Do‘st', english: 'Platform two. It leaves at quarter past ten.', uzbek: 'Ikkinchi perron. U o‘ndan o‘n besh daqiqa o‘tganda jo‘naydi.' },
      { speaker: 'Mushukcha', english: 'Thank you. How long does it take?', uzbek: 'Rahmat. Yo‘l qancha vaqt oladi?' },
      { speaker: 'Do‘st', english: 'About two hours.', uzbek: 'Taxminan ikki soat.' },
    ],
    prompt: 'Yo‘lovchi yana nimani so‘raydi?',
    choices: [
      { english: 'Great. Is there a café on the train?', uzbek: 'Zo‘r. Poyezdda kafe bormi?' },
      { english: 'The train is my brother.', uzbek: 'Poyezd mening akam.' },
      { english: 'I don’t like Monday.', uzbek: 'Menga dushanba yoqmaydi.' },
    ], answer: 'Great. Is there a café on the train?',
  },
  {
    id: 'phone-call', title: 'Telefon suhbati', coverKey: 'media:App',
    lines: [
      { speaker: 'Mushukcha', english: 'Hello! May I speak to Tom, please?', uzbek: 'Salom! Tom bilan gaplashsam bo‘ladimi?' },
      { speaker: 'Do‘st', english: 'I am sorry, he is out at the moment.', uzbek: 'Afsuski, u hozir uyda yo‘q.' },
      { speaker: 'Mushukcha', english: 'Could you ask him to call me later?', uzbek: 'Menga keyinroq qo‘ng‘iroq qilsin, deb aytib qo‘ya olasizmi?' },
      { speaker: 'Do‘st', english: 'Yes, no problem.', uzbek: 'Ha, hech qisi yo‘q.' },
    ],
    prompt: 'Oxirida nima deydi?',
    choices: [
      { english: 'Thank you very much. Goodbye!', uzbek: 'Katta rahmat. Xayr!' },
      { english: 'He is a big elephant.', uzbek: 'U katta fil.' },
      { english: 'Good morning, spoon!', uzbek: 'Xayrli tong, qoshiq!' },
    ], answer: 'Thank you very much. Goodbye!',
  },
  {
    id: 'project', title: 'Fan loyihasi', coverKey: 'inventions:Project',
    lines: [
      { speaker: 'Mushukcha', english: 'What is our science project going to be about?', uzbek: 'Fan loyihamiz nima haqida bo‘ladi?' },
      { speaker: 'Do‘st', english: 'Perhaps we could write about dinosaurs.', uzbek: 'Balki dinozavrlar haqida yozarmiz.' },
      { speaker: 'Mushukcha', english: 'Good idea! Where can we find information?', uzbek: 'Yaxshi fikr! Ma’lumotni qayerdan topamiz?' },
    ],
    prompt: 'Do‘sti nima deydi?',
    choices: [
      { english: 'We should go to the library first.', uzbek: 'Avval kutubxonaga borishimiz kerak.' },
      { english: 'Dinosaurs are extinct, goodbye.', uzbek: 'Dinozavrlar qirilib ketgan, xayr.' },
      { english: 'I have already eaten it.', uzbek: 'Men uni allaqachon yeb qo‘ydim.' },
    ], answer: 'We should go to the library first.',
  },
  {
    id: 'plans', title: 'Kelajak rejalari', coverKey: 'jobs-more:Engineer',
    lines: [
      { speaker: 'Mushukcha', english: 'What do you want to be in the future?', uzbek: 'Kelajakda kim bo‘lmoqchisan?' },
      { speaker: 'Do‘st', english: 'I might be an engineer. And you?', uzbek: 'Balki muhandis bo‘larman. Sen-chi?' },
      { speaker: 'Mushukcha', english: 'I am going to be a journalist. I love writing!', uzbek: 'Men jurnalist bo‘lmoqchiman. Yozishni yaxshi ko‘raman!' },
    ],
    prompt: 'Do‘sti qanday javob beradi?',
    choices: [
      { english: 'Then you will write about my inventions!', uzbek: 'Unda sen mening ixtirolarim haqida yozasan!' },
      { english: 'Yes, the bin is empty.', uzbek: 'Ha, chiqindi qutisi bo‘sh.' },
      { english: 'It was on Tuesday.', uzbek: 'U seshanba kuni edi.' },
    ], answer: 'Then you will write about my inventions!',
  },
];

export type Story = {
  id: string;
  title: string;
  coverKey: string;
  lines: { english: string; uzbek: string; imageKey?: string; speaker?: string }[];
  questions: { prompt: string; choices: string[]; answer: string }[];
};

/** The last eight are Aesop’s fables (public domain), told again in short sentences for each age. */
export const stories: Story[] = [
  {
    id: 'meeting', title: 'Tanishamiz', coverKey: 'meeting:4',
    lines: [
      { speaker: 'Mushukcha', english: 'Hello! My name is Mimi.', uzbek: 'Salom! Mening ismim Mimi.', imageKey: 'meeting:1' },
      { speaker: 'Mushukcha', english: 'What is your name?', uzbek: 'Isming nima?', imageKey: 'meeting:2' },
      { speaker: 'Do‘st', english: 'Hello, my name is Aziz.', uzbek: 'Salom, mening ismim Aziz.', imageKey: 'meeting:3' },
      { speaker: 'Mushukcha', english: 'Hello! Nice to meet you.', uzbek: 'Salom! Tanishganimizdan xursandman.', imageKey: 'meeting:4' },
    ],
    questions: [
      { prompt: 'Mushukchaning ismi nima?', choices: ['Mimi', 'Aziz', 'Lola'], answer: 'Mimi' },
      { prompt: 'Mimi kim bilan tanishdi?', choices: ['Aziz bilan', 'Lola bilan', 'Kamila bilan'], answer: 'Aziz bilan' },
    ],
  },
  {
    id: 'new-friend', title: 'Yangi do‘st', coverKey: 'new-friend:1',
    lines: [
      { speaker: 'Do‘st', english: 'Hello, my name is Aziz.', uzbek: 'Salom, mening ismim Aziz.', imageKey: 'new-friend:1' },
      { speaker: 'Mushukcha', english: 'Hello! Nice to meet you.', uzbek: 'Salom! Tanishganimizdan xursandman.', imageKey: 'new-friend:2' },
      { speaker: 'Do‘st', english: 'What is your name?', uzbek: 'Isming nima?', imageKey: 'new-friend:3' },
      { speaker: 'Mushukcha', english: 'My name is Mimi.', uzbek: 'Mening ismim Mimi.', imageKey: 'new-friend:4' },
      { speaker: 'Do‘st', english: 'How old are you?', uzbek: 'Yoshing nechada?', imageKey: 'new-friend:5' },
      { speaker: 'Mushukcha', english: 'I am seven.', uzbek: 'Men yetti yoshdaman.', imageKey: 'new-friend:6' },
    ],
    questions: [
      { prompt: 'Kim birinchi salom berdi?', choices: ['Aziz', 'Mimi', 'Lola'], answer: 'Aziz' },
      { prompt: 'Mimi kim bilan tanishdi?', choices: ['Aziz bilan', 'Lola bilan', 'Kamila bilan'], answer: 'Aziz bilan' },
      { prompt: 'Mimi necha yoshda?', choices: ['Yetti', 'Olti', 'Sakkiz'], answer: 'Yetti' },
    ],
  },
  {
    id: 'market', title: 'Bozordagi mevalar', coverKey: 'market:2',
    lines: [
      { english: 'Mimi goes to the market.', uzbek: 'Mimi bozorga boradi.', imageKey: 'market:1' },
      { english: 'She sees a red apple and a yellow banana.', uzbek: 'U qizil olma va sariq bananni ko‘radi.', imageKey: 'market:2' },
      { english: 'Mimi takes the red apple.', uzbek: 'Mimi qizil olmani oladi.', imageKey: 'market:3' },
    ],
    questions: [
      { prompt: 'Mimi qayerga bordi?', choices: ['Bozorga', 'Maktabga', 'Uyga'], answer: 'Bozorga' },
      { prompt: 'Mimi qaysi mevani oldi?', choices: ['Qizil olma', 'Sariq banan', 'Yashil nok'], answer: 'Qizil olma' },
    ],
  },
  {
    id: 'park', title: 'Bog‘dagi do‘st', coverKey: 'park:3',
    lines: [
      { english: 'It is a sunny day.', uzbek: 'Bugun havo quyoshli.', imageKey: 'park:1' },
      { english: 'Mimi goes to the park with a ball.', uzbek: 'Mimi to‘p bilan bog‘ga boradi.', imageKey: 'park:2' },
      { english: 'A little dog plays with Mimi.', uzbek: 'Kichkina it Mimi bilan o‘ynaydi.', imageKey: 'park:3' },
    ],
    questions: [
      { prompt: 'Mimi qayerga bordi?', choices: ['Bog‘ga', 'Bozorga', 'Maktabga'], answer: 'Bog‘ga' },
      { prompt: 'Kim Mimi bilan o‘ynadi?', choices: ['Kichkina it', 'Katta ayiq', 'Sariq qush'], answer: 'Kichkina it' },
    ],
  },
  {
    id: 'school-day', title: 'Maktab kuni', coverKey: 'school-day:1',
    lines: [
      { english: 'Mimi puts a book in her bag.', uzbek: 'Mimi sumkasiga kitob soladi.', imageKey: 'school-day:1' },
      { english: 'She takes a pencil to school.', uzbek: 'U maktabga qalam olib boradi.', imageKey: 'school-day:2' },
      { english: 'Mimi writes in her notebook.', uzbek: 'Mimi daftariga yozadi.', imageKey: 'school-day:3' },
    ],
    questions: [
      { prompt: 'Mimi sumkasiga nima soldi?', choices: ['Kitob', 'Olma', 'To‘p'], answer: 'Kitob' },
      { prompt: 'Mimi nimaga yozdi?', choices: ['Daftarga', 'Derazaga', 'Stolga'], answer: 'Daftarga' },
    ],
  },
  {
    id: 'lost-dog', title: 'Yo‘qolgan it', coverKey: 'lost-dog:1',
    lines: [
      { english: 'Aziz finds a small dog near the school.', uzbek: 'Aziz maktab yonida kichkina itni topib oladi.', imageKey: 'lost-dog:1' },
      { english: 'The dog is cold and hungry.', uzbek: 'It sovqotgan va och.', imageKey: 'lost-dog:2' },
      { english: 'He gives the dog some bread and water.', uzbek: 'U itga non va suv beradi.', imageKey: 'lost-dog:3' },
      { english: 'A police officer helps him find the owner.', uzbek: 'Politsiyachi unga it egasini topishda yordam beradi.', imageKey: 'lost-dog:4' },
    ],
    questions: [
      { prompt: 'Aziz itni qayerdan topdi?', choices: ['Maktab yonidan', 'Bozordan', 'Hayvonot bog‘idan'], answer: 'Maktab yonidan' },
      { prompt: 'Aziz itga nima berdi?', choices: ['Non va suv', 'Baliq', 'To‘p'], answer: 'Non va suv' },
      { prompt: 'Egasini topishga kim yordam berdi?', choices: ['Politsiyachi', 'O‘qituvchi', 'Shifokor'], answer: 'Politsiyachi' },
    ],
  },
  {
    id: 'first-concert', title: 'Birinchi konsert', coverKey: 'first-concert:4',
    lines: [
      { english: 'Lola plays the guitar every evening.', uzbek: 'Lola har oqshom gitara chaladi.', imageKey: 'first-concert:1' },
      { english: 'On Saturday there is a concert at school.', uzbek: 'Shanba kuni maktabda konsert bor.', imageKey: 'first-concert:2' },
      { english: 'Lola is scared, but her friend smiles at her.', uzbek: 'Lola qo‘rqadi, lekin do‘sti unga jilmayib qaraydi.', imageKey: 'first-concert:3' },
      { english: 'She plays well and everybody is happy.', uzbek: 'U yaxshi chaladi va hamma xursand bo‘ladi.', imageKey: 'first-concert:4' },
    ],
    questions: [
      { prompt: 'Lola qaysi asbobni chaladi?', choices: ['Gitara', 'Pianino', 'Baraban'], answer: 'Gitara' },
      { prompt: 'Konsert qaysi kuni?', choices: ['Shanba', 'Dushanba', 'Juma'], answer: 'Shanba' },
      { prompt: 'Lola boshida o‘zini qanday his qildi?', choices: ['Qo‘rqdi', 'Jahli chiqdi', 'Uyqusi keldi'], answer: 'Qo‘rqdi' },
    ],
  },
  {
    id: 'farm-day', title: 'Fermada bir kun', coverKey: 'farm-day:4',
    lines: [
      { english: 'Mimi is on a farm.', uzbek: 'Mimi fermada.', imageKey: 'farm-day:1' },
      { english: 'She sees a big cow and a small duck.', uzbek: 'U katta sigir va kichik o‘rdakni ko‘radi.', imageKey: 'farm-day:2' },
      { english: 'The duck swims in the river.', uzbek: 'O‘rdak daryoda suzadi.', imageKey: 'farm-day:3' },
      { english: 'Mimi is happy.', uzbek: 'Mimi xursand.', imageKey: 'farm-day:4' },
    ],
    questions: [
      { prompt: 'Mimi qayerda?', choices: ['Fermada', 'Maktabda', 'Dengizda'], answer: 'Fermada' },
      { prompt: 'Kim daryoda suzadi?', choices: ['O‘rdak', 'Sigir', 'Mimi'], answer: 'O‘rdak' },
    ],
  },
  {
    id: 'snow-day', title: 'Qorli kun', coverKey: 'snow-day:3',
    lines: [
      { english: 'It was cold on Monday morning.', uzbek: 'Dushanba ertalab havo sovuq edi.', imageKey: 'snow-day:1' },
      { english: 'There was a lot of snow, and the bus was late.', uzbek: 'Qor ko‘p yoqqan, avtobus kechikkan edi.', imageKey: 'snow-day:2' },
      { english: 'Kamila and her brother walked to school.', uzbek: 'Kamila va ukasi maktabga piyoda borishdi.', imageKey: 'snow-day:3' },
      { english: 'They were cold, but they were not late.', uzbek: 'Ular sovqotishdi, lekin kechikishmadi.', imageKey: 'snow-day:4' },
    ],
    questions: [
      { prompt: 'Avtobusga nima bo‘ldi?', choices: ['Kechikdi', 'Buzildi', 'Erta keldi'], answer: 'Kechikdi' },
      { prompt: 'Kamila maktabga qanday bordi?', choices: ['Piyoda', 'Taksida', 'Velosipedda'], answer: 'Piyoda' },
      { prompt: 'Ular darsga kechikishdimi?', choices: ['Yo‘q', 'Ha', 'Maktab yopiq edi'], answer: 'Yo‘q' },
    ],
  },
  {
    id: 'birthday-cake', title: 'Tug‘ilgan kun torti', coverKey: 'birthday-cake:1',
    lines: [
      { english: 'Today is Mimi’s birthday.', uzbek: 'Bugun Mimining tug‘ilgan kuni.', imageKey: 'birthday-cake:1' },
      { english: 'Her mother makes a big cake.', uzbek: 'Onasi katta tort tayyorlaydi.', imageKey: 'birthday-cake:2' },
      { english: 'There are six cherries on the cake.', uzbek: 'Tortda oltita gilos bor.', imageKey: 'birthday-cake:3' },
      { english: 'Mimi gives the cake to her friends.', uzbek: 'Mimi do‘stlariga tort beradi.', imageKey: 'birthday-cake:4' },
    ],
    questions: [
      { prompt: 'Bugun nima bayram?', choices: ['Tug‘ilgan kun', 'Yangi yil', 'Navro‘z'], answer: 'Tug‘ilgan kun' },
      { prompt: 'Tortda nechta gilos bor?', choices: ['Oltita', 'Ikkita', 'O‘nta'], answer: 'Oltita' },
    ],
  },
  {
    id: 'lost-hat', title: 'Shlyapa qayerda?', coverKey: 'lost-hat:1',
    lines: [
      { english: 'Mimi can’t find her blue hat.', uzbek: 'Mimi ko‘k shlyapasini topa olmayapti.', imageKey: 'lost-hat:1' },
      { english: 'It is not under the bed.', uzbek: 'U karavot tagida emas.', imageKey: 'lost-hat:2' },
      { english: 'It is not on the table.', uzbek: 'U stol ustida ham emas.', imageKey: 'lost-hat:3' },
      { english: 'Look! The hat is on the dog!', uzbek: 'Qara! Shlyapa itning boshida!', imageKey: 'lost-hat:4' },
    ],
    questions: [
      { prompt: 'Mimi nimani qidirdi?', choices: ['Shlyapasini', 'To‘pini', 'Kitobini'], answer: 'Shlyapasini' },
      { prompt: 'Shlyapa kimda edi?', choices: ['Itda', 'Qushda', 'Onasida'], answer: 'Itda' },
    ],
  },
  {
    id: 'rainy-day', title: 'Yomg‘irli kun', coverKey: 'rainy-day:1',
    lines: [
      { english: 'It is rainy today.', uzbek: 'Bugun havo yomg‘irli.', imageKey: 'rainy-day:1' },
      { english: 'Mimi can’t go to the park.', uzbek: 'Mimi bog‘ga bora olmaydi.', imageKey: 'rainy-day:2' },
      { english: 'She reads a book at home.', uzbek: 'U uyda kitob o‘qiydi.', imageKey: 'rainy-day:3' },
      { english: 'Now the sun is out!', uzbek: 'Mana, quyosh chiqdi!', imageKey: 'rainy-day:4' },
    ],
    questions: [
      { prompt: 'Bugun ob-havo qanday edi?', choices: ['Yomg‘irli', 'Qorli', 'Shamolli'], answer: 'Yomg‘irli' },
      { prompt: 'Mimi uyda nima qildi?', choices: ['Kitob o‘qidi', 'Uxladi', 'Tort yedi'], answer: 'Kitob o‘qidi' },
    ],
  },
  {
    id: 'school-garden', title: 'Maktab bog‘i', coverKey: 'school-garden:4',
    lines: [
      { english: 'Our class has a small garden behind the school.', uzbek: 'Sinfimizning maktab orqasida kichik bog‘i bor.', imageKey: 'school-garden:1' },
      { english: 'On Monday we put the carrot seeds in the ground.', uzbek: 'Dushanba kuni yerga sabzi urug‘ini ekdik.', imageKey: 'school-garden:2' },
      { english: 'Every day one student gives them water.', uzbek: 'Har kuni bitta o‘quvchi ularni sug‘oradi.', imageKey: 'school-garden:3' },
      { english: 'After three months the carrots were big and orange.', uzbek: 'Uch oydan keyin sabzilar katta va to‘q sariq bo‘ldi.', imageKey: 'school-garden:4' },
      { english: 'We made soup for the whole school.', uzbek: 'Biz butun maktabga sho‘rva pishirdik.', imageKey: 'school-garden:5' },
    ],
    questions: [
      { prompt: 'Bolalar nima ekishdi?', choices: ['Sabzi', 'Pomidorlar', 'Gullar'], answer: 'Sabzi' },
      { prompt: 'Sabzilar qancha vaqtda o‘sdi?', choices: ['Uch oyda', 'Uch kunda', 'Bir yilda'], answer: 'Uch oyda' },
      { prompt: 'Sabzidan nima tayyorlashdi?', choices: ['Sho‘rva', 'Tort', 'Sharbat'], answer: 'Sho‘rva' },
    ],
  },
  {
    id: 'big-match', title: 'Katta o‘yin', coverKey: 'big-match:3',
    lines: [
      { english: 'Today our team plays an important match.', uzbek: 'Bugun jamoamiz muhim o‘yin o‘ynaydi.', imageKey: 'big-match:1' },
      { english: 'Jasur is the smallest boy in the team, but he is very fast.', uzbek: 'Jasur jamoadagi eng kichkina bola, lekin u juda tez.', imageKey: 'big-match:2' },
      { english: 'In the last minute he gets the ball and runs.', uzbek: 'Oxirgi daqiqada u to‘pni oladi va yuguradi.', imageKey: 'big-match:3' },
      { english: 'Goal! Everybody shouts his name.', uzbek: 'Gol! Hamma uning ismini aytib qichqiradi.', imageKey: 'big-match:4' },
      { english: 'After the match he is tired but very happy.', uzbek: 'O‘yindan keyin u charchagan, lekin juda xursand.', imageKey: 'big-match:5' },
    ],
    questions: [
      { prompt: 'Jasur qanday bola?', choices: ['Kichkina, lekin tez', 'Katta va kuchli', 'Baland, lekin sekin'], answer: 'Kichkina, lekin tez' },
      { prompt: 'U golni qachon urdi?', choices: ['Oxirgi daqiqada', 'O‘yin boshida', 'Tanaffusda'], answer: 'Oxirgi daqiqada' },
      { prompt: 'O‘yindan keyin u o‘zini qanday his qildi?', choices: ['Charchagan, lekin xursand edi', 'U xafa edi', 'Jahli chiqqan edi'], answer: 'Charchagan, lekin xursand edi' },
    ],
  },
  {
    id: 'night-train', title: 'Tungi poyezd', coverKey: 'night-train:2',
    lines: [
      { english: 'Laylo and her father are on the train to Khiva.', uzbek: 'Laylo otasi bilan Xivaga ketayotgan poyezdda.', imageKey: 'night-train:1' },
      { english: 'It is night, and she can see many stars.', uzbek: 'Tun, u ko‘p yulduzlarni ko‘ryapti.', imageKey: 'night-train:2' },
      { english: 'An old woman gives them warm bread and tea.', uzbek: 'Bir keksa ayol ularga issiq non va choy beradi.', imageKey: 'night-train:3' },
      { english: 'Laylo sleeps, and in the morning they are in Khiva.', uzbek: 'Laylo uxlaydi, ertalab esa ular Xivada bo‘ladi.', imageKey: 'night-train:4' },
      { english: 'The old city is more beautiful than in the pictures.', uzbek: 'Eski shahar rasmlardagidan ham chiroyli.', imageKey: 'night-train:5' },
    ],
    questions: [
      { prompt: 'Laylo kim bilan sayohat qildi?', choices: ['Otasi bilan', 'Buvisi bilan', 'Sinfi bilan'], answer: 'Otasi bilan' },
      { prompt: 'Keksa ayol ularga nima berdi?', choices: ['Non va choy', 'Meva', 'Shirinlik'], answer: 'Non va choy' },
      { prompt: 'Ular Xivaga qachon yetib bordi?', choices: ['Ertasi kuni ertalab', 'Shu kuni kechqurun', 'Tushda'], answer: 'Ertasi kuni ertalab' },
    ],
  },
  {
    id: 'cooking-contest', title: 'Oshpazlar bellashuvi', coverKey: 'cooking-contest:5',
    lines: [
      { english: 'Madina entered a cooking contest at her school.', uzbek: 'Madina maktabidagi pazandalik tanlovida qatnashdi.', imageKey: 'cooking-contest:1' },
      { english: 'She wanted to make her grandmother’s soup.', uzbek: 'U buvisining sho‘rvasini pishirmoqchi edi.', imageKey: 'cooking-contest:2' },
      { english: 'Ten minutes before the end she dropped the pot.', uzbek: 'Tugashiga o‘n daqiqa qolganda u qozonni tushirib yubordi.', imageKey: 'cooking-contest:3' },
      { english: 'She didn’t cry, she took bread, cheese and tomatoes.', uzbek: 'U yig‘lamadi, non, pishloq va pomidor oldi.', imageKey: 'cooking-contest:4' },
      { english: 'Her simple sandwich won the second prize.', uzbek: 'Uning oddiy sendvichi ikkinchi o‘rinni oldi.', imageKey: 'cooking-contest:5' },
      { english: 'The judges said, “You never gave up.”', uzbek: 'Hakamlar: «Sen taslim bo‘lmading», deyishdi.', imageKey: 'cooking-contest:6' },
    ],
    questions: [
      { prompt: 'What did Madina want to cook first?', choices: ['Her grandmother’s soup', 'A sandwich', 'A cake'], answer: 'Her grandmother’s soup' },
      { prompt: 'What happened ten minutes before the end?', choices: ['She dropped the pot', 'She won a prize', 'She went home'], answer: 'She dropped the pot' },
      { prompt: 'Why did the judges like her?', choices: ['She didn’t give up', 'She was the oldest', 'She cooked the most food'], answer: 'She didn’t give up' },
    ],
  },
  {
    id: 'lion-mouse', title: 'Sher va sichqon', coverKey: 'lion-mouse:cover',
    lines: [
      { english: 'A big lion catches a little mouse.', uzbek: 'Katta sher kichkina sichqonni tutib oladi.', imageKey: 'lion-mouse:1' },
      { english: 'The mouse says, “Please let me go!”', uzbek: 'Sichqon: «Iltimos, qo‘yib yubor!» deydi.', imageKey: 'lion-mouse:2' },
      { english: 'The lion is kind and lets the mouse go.', uzbek: 'Sher mehribon, u sichqonni qo‘yib yuboradi.', imageKey: 'lion-mouse:3' },
      { english: 'One day the lion can’t walk. He is in a net.', uzbek: 'Bir kuni sher yura olmaydi. U to‘rga tushgan.', imageKey: 'lion-mouse:4' },
      { english: 'The little mouse cuts the net, and they are friends.', uzbek: 'Kichkina sichqon to‘rni kesadi, ular do‘st bo‘ladi.', imageKey: 'lion-mouse:5' },
    ],
    questions: [
      { prompt: 'Sher kimni tutib oldi?', choices: ['Sichqonni', 'Quyonni', 'Qushni'], answer: 'Sichqonni' },
      { prompt: 'Sherga kim yordam berdi?', choices: ['Kichkina sichqon', 'Katta ayiq', 'Oq qo‘y'], answer: 'Kichkina sichqon' },
    ],
  },
  {
    id: 'rabbit-turtle', title: 'Quyon va toshbaqa', coverKey: 'rabbit-turtle:1',
    lines: [
      { english: 'The rabbit is fast. The turtle is slow.', uzbek: 'Quyon tez. Toshbaqa sekin.', imageKey: 'rabbit-turtle:1' },
      { english: 'They run to the big tree.', uzbek: 'Ular katta daraxtgacha yugurishadi.', imageKey: 'rabbit-turtle:2' },
      { english: 'The rabbit sleeps under a flower.', uzbek: 'Quyon gul tagida uxlab qoladi.', imageKey: 'rabbit-turtle:3' },
      { english: 'The turtle walks and walks. She is first!', uzbek: 'Toshbaqa yuradi, yuradi. U birinchi keladi!', imageKey: 'rabbit-turtle:4' },
    ],
    questions: [
      { prompt: 'Kim uxlab qoldi?', choices: ['Quyon', 'Toshbaqa', 'It'], answer: 'Quyon' },
      { prompt: 'Kim birinchi keldi?', choices: ['Toshbaqa', 'Quyon', 'Mushuk'], answer: 'Toshbaqa' },
    ],
  },
  {
    id: 'clever-bird', title: 'Aqlli qush', coverKey: 'clever-bird:4',
    lines: [
      { english: 'It was a hot summer day, and a bird was very thirsty.', uzbek: 'Issiq yoz kuni edi, bir qush juda chanqagan edi.', imageKey: 'clever-bird:1' },
      { english: 'She found a tall jug with a little water in it.', uzbek: 'U ichida ozgina suvi bor baland ko‘za topdi.', imageKey: 'clever-bird:2' },
      { english: 'The water was too low for her.', uzbek: 'Suv juda pastda edi, u yeta olmadi.', imageKey: 'clever-bird:3' },
      { english: 'She put small stones into the jug, one after another.', uzbek: 'U ko‘zaga birin-ketin kichik toshlar tashladi.', imageKey: 'clever-bird:4' },
      { english: 'The water came up, and the clever bird drank it.', uzbek: 'Suv ko‘tarildi va aqlli qush uni ichdi.', imageKey: 'clever-bird:5' },
    ],
    questions: [
      { prompt: 'Qush nimani xohlardi?', choices: ['Suv ichishni', 'Uxlashni', 'Uchishni'], answer: 'Suv ichishni' },
      { prompt: 'U ko‘zaga nima tashladi?', choices: ['Kichik toshlar', 'Barglar', 'Mevalar'], answer: 'Kichik toshlar' },
      { prompt: 'Nega suv ko‘tarildi?', choices: ['Toshlar sababli', 'Yomg‘ir yog‘di', 'Qush suv quydi'], answer: 'Toshlar sababli' },
    ],
  },
  {
    id: 'ant-grasshopper', title: 'Chumoli va chigirtka', coverKey: 'ant-grasshopper:cover',
    lines: [
      { english: 'All summer the grasshopper sang and danced.', uzbek: 'Chigirtka butun yoz kuylab, raqsga tushdi.', imageKey: 'ant-grasshopper:1' },
      { english: 'The ant carried food to her house every day.', uzbek: 'Chumoli har kuni uyiga ovqat tashidi.', imageKey: 'ant-grasshopper:2' },
      { english: 'Then winter came, and there was snow everywhere.', uzbek: 'Keyin qish keldi, hamma yoq qor bo‘ldi.', imageKey: 'ant-grasshopper:3' },
      { english: 'The grasshopper was cold and had no food.', uzbek: 'Chigirtka sovqotdi, ovqati ham yo‘q edi.', imageKey: 'ant-grasshopper:4' },
      { english: 'The ant gave him some bread and said, “Next summer we will work together.”', uzbek: 'Chumoli unga non berib: «Kelasi yozda birga ishlaymiz», dedi.', imageKey: 'ant-grasshopper:5' },
    ],
    questions: [
      { prompt: 'Yozda chigirtka nima qildi?', choices: ['Kuyladi va raqsga tushdi', 'Ovqat tashidi', 'Uy qurdi'], answer: 'Kuyladi va raqsga tushdi' },
      { prompt: 'Qishda chigirtkaga nima yetmadi?', choices: ['Ovqat', 'Toza suv', 'Do‘stlar'], answer: 'Ovqat' },
      { prompt: 'Chumoli nima qildi?', choices: ['Unga non berdi', 'Eshikni yopdi', 'Uxlab qoldi'], answer: 'Unga non berdi' },
    ],
  },
  {
    id: 'wind-sun', title: 'Shamol va quyosh', coverKey: 'wind-sun:cover',
    lines: [
      { english: 'The wind and the sun saw a man in a long coat.', uzbek: 'Shamol va quyosh uzun palto kiygan odamni ko‘rdi.', imageKey: 'wind-sun:1' },
      { english: '“I am stronger than you,” said the wind.', uzbek: '«Men sendan kuchliroqman», dedi shamol.', imageKey: 'wind-sun:2' },
      { english: 'The wind blew hard, but the man held his coat.', uzbek: 'Shamol qattiq esdi, lekin odam paltosini ushlab oldi.', imageKey: 'wind-sun:3' },
      { english: 'Then the sun smiled, and the day became warm.', uzbek: 'Keyin quyosh jilmaydi, kun isib ketdi.', imageKey: 'wind-sun:4' },
      { english: 'The man took off his coat, and the wind went away.', uzbek: 'Odam paltosini yechdi, shamol esa ketib qoldi.', imageKey: 'wind-sun:5' },
    ],
    questions: [
      { prompt: 'Odam nima kiygan edi?', choices: ['Uzun palto', 'Qizil shlyapa', 'Oq ko‘ylak'], answer: 'Uzun palto' },
      { prompt: 'Shamol esganda odam nima qildi?', choices: ['Paltosini ushladi', 'Paltosini yechdi', 'Uyga kirdi'], answer: 'Paltosini ushladi' },
      { prompt: 'Kim yutdi?', choices: ['Quyosh', 'Shamol', 'Hech kim'], answer: 'Quyosh' },
    ],
  },
  {
    id: 'boy-wolf', title: 'Yolg‘onchi cho‘pon', coverKey: 'boy-wolf:1',
    lines: [
      { english: 'A boy looked after the sheep of his village.', uzbek: 'Bir bola qishlog‘ining qo‘ylarini boqardi.', imageKey: 'boy-wolf:1' },
      { english: 'He was bored, so he shouted, “A wolf! A wolf!”', uzbek: 'U zerikib: «Bo‘ri! Bo‘ri!» deb qichqirdi.', imageKey: 'boy-wolf:2' },
      { english: 'Everybody ran to help him, but there was no wolf.', uzbek: 'Hamma yordamga yugurdi, lekin bo‘ri yo‘q edi.', imageKey: 'boy-wolf:3' },
      { english: 'He laughed and did the same thing the next day.', uzbek: 'U kuldi va ertasi kuni yana shunday qildi.', imageKey: 'boy-wolf:4' },
      { english: 'Then a real wolf came, and he shouted again.', uzbek: 'Keyin haqiqiy bo‘ri keldi, u yana qichqirdi.', imageKey: 'boy-wolf:5' },
      { english: 'This time nobody believed him, and nobody came.', uzbek: 'Bu safar unga hech kim ishonmadi, hech kim kelmadi.', imageKey: 'boy-wolf:6' },
    ],
    questions: [
      { prompt: 'Why did the boy shout the first time?', choices: ['He was bored', 'He saw a wolf', 'He was hungry'], answer: 'He was bored' },
      { prompt: 'What did the people do the first time?', choices: ['They ran to help', 'They laughed', 'They stayed at home'], answer: 'They ran to help' },
      { prompt: 'Why did nobody come in the end?', choices: ['They didn’t believe him', 'They were asleep', 'They were afraid of the wolf'], answer: 'They didn’t believe him' },
    ],
  },
  {
    id: 'golden-egg', title: 'Oltin tuxum', coverKey: 'golden-egg:1',
    lines: [
      { english: 'A poor farmer had a very unusual goose.', uzbek: 'Bir kambag‘al dehqonning juda g‘alati g‘ozi bor edi.', imageKey: 'golden-egg:1' },
      { english: 'Every morning there was a golden egg under it.', uzbek: 'Har kuni ertalab uning tagida bitta oltin tuxum bo‘lardi.', imageKey: 'golden-egg:2' },
      { english: 'The farmer became rich, but he wanted more.', uzbek: 'Dehqon boyib ketdi, lekin ko‘proq narsa xohladi.', imageKey: 'golden-egg:3' },
      { english: '“If I sell the goose to the king, I will get a lot of money today,” he thought.', uzbek: '«G‘ozni shohga sotsam, bugunoq ko‘p pul olaman», deb o‘yladi u.', imageKey: 'golden-egg:4' },
      { english: 'In the king’s house the goose never made a golden egg again.', uzbek: 'Shohning uyida g‘oz boshqa hech qachon oltin tuxum qo‘ymadi.', imageKey: 'golden-egg:5' },
      { english: 'The farmer spent all his money and had nothing left.', uzbek: 'Dehqon hamma pulini sarfladi va hech vaqosi qolmadi.', imageKey: 'golden-egg:6' },
    ],
    questions: [
      { prompt: 'What was special about the goose?', choices: ['It made golden eggs', 'It could speak', 'It was very big'], answer: 'It made golden eggs' },
      { prompt: 'Why did the farmer sell the goose?', choices: ['He wanted more money', 'He was ill', 'He didn’t like birds'], answer: 'He wanted more money' },
      { prompt: 'What did the farmer have at the end?', choices: ['Nothing', 'A new goose', 'A big house'], answer: 'Nothing' },
    ],
  },
  {
    id: 'bear-friends', title: 'Ikki do‘st va ayiq', coverKey: 'bear-friends:1',
    lines: [
      { english: 'Two friends were walking through a forest when they saw a bear.', uzbek: 'Ikki do‘st o‘rmonda ketayotib, ayiqni ko‘rib qoldi.', imageKey: 'bear-friends:1' },
      { english: 'One of them climbed a tree and didn’t help his friend.', uzbek: 'Bittasi daraxtga chiqib oldi va do‘stiga yordam bermadi.', imageKey: 'bear-friends:2' },
      { english: 'The other lay down on the ground and didn’t move.', uzbek: 'Ikkinchisi yerga yotib, qimirlamay turdi.', imageKey: 'bear-friends:3' },
      { english: 'The bear smelled his face and slowly walked away.', uzbek: 'Ayiq uning yuzini hidladi va sekin ketib qoldi.', imageKey: 'bear-friends:4' },
      { english: '“What did the bear tell you?” asked the first friend.', uzbek: '«Ayiq senga nima dedi?» deb so‘radi birinchi do‘sti.', imageKey: 'bear-friends:5' },
      { english: '“It said that a real friend doesn’t run away.”', uzbek: '«Haqiqiy do‘st qochib ketmaydi, dedi».', imageKey: 'bear-friends:6' },
    ],
    questions: [
      { prompt: 'Where did the first friend go?', choices: ['Up a tree', 'Into a river', 'Back home'], answer: 'Up a tree' },
      { prompt: 'What did the second friend do?', choices: ['He didn’t move', 'He ran away', 'He shouted'], answer: 'He didn’t move' },
      { prompt: 'What does the story teach us?', choices: ['Real friends help each other', 'Bears can talk', 'Trees are dangerous'], answer: 'Real friends help each other' },
    ],
  },
  {
    id: 'dragon-birthday', title: 'Ajdahochaning tug‘ilgan kuni', coverKey: 'dragon-birthday:1',
    lines: [
      { english: 'The little dragon was unhappy. Nobody said happy birthday to him.', uzbek: 'Kichkina ajdahocha xafa edi. Hech kim uni tug‘ilgan kuni bilan tabriklamadi.', imageKey: 'dragon-birthday:1' },
      { english: 'But his friends were whispering in the forest. They had a secret!', uzbek: 'Do‘stlari esa o‘rmonda shivirlashayotgan edi. Ularning siri bor edi!', imageKey: 'dragon-birthday:2' },
      { english: 'The dragon tried to blow out the candle, but fire came out of his mouth.', uzbek: 'Ajdahocha shamni puflab o‘chirmoqchi bo‘ldi, lekin og‘zidan olov chiqdi.', imageKey: 'dragon-birthday:3' },
      { english: 'Suddenly all his friends arrived. “Surprise!” they shouted.', uzbek: 'Birdan hamma do‘stlari yetib keldi. «Kutilmagan sovg‘a!» deb qichqirishdi ular.', imageKey: 'dragon-birthday:4' },
      { english: 'Everyone danced until midnight, and the dragon made fireworks.', uzbek: 'Hamma yarim tungacha raqsga tushdi, ajdahocha esa mushak otdi.', imageKey: 'dragon-birthday:5' },
    ],
    questions: [
      { prompt: 'Why was the dragon unhappy?', choices: ['Nobody said happy birthday', 'He was hungry', 'He lost his toy'], answer: 'Nobody said happy birthday' },
      { prompt: 'What did his friends have?', choices: ['A secret', 'A map', 'A big dog'], answer: 'A secret' },
      { prompt: 'What came out of the dragon’s mouth?', choices: ['Fire', 'Water', 'Snow'], answer: 'Fire' },
    ],
  },
  {
    id: 'restaurant-day', title: 'Restoranda', coverKey: 'restaurant-day:2',
    lines: [
      { english: 'Mimi and Anna arrived at a restaurant. The waiter showed them a table by the window.', uzbek: 'Mimi va Anna restoranga keldi. Ofitsiant ularga deraza yonidagi stolni ko‘rsatdi.', imageKey: 'restaurant-day:1' },
      { english: 'They read the menu together and decided to have a pizza.', uzbek: 'Ular menyuni birga o‘qib, pitsa yeyishga qaror qilishdi.', imageKey: 'restaurant-day:2' },
      { english: 'But the waiter brought them a fish! “Excuse me, this isn’t our meal,” said Anna.', uzbek: 'Lekin ofitsiant baliq olib keldi! «Kechirasiz, bu bizning ovqatimiz emas», dedi Anna.', imageKey: 'restaurant-day:3' },
      { english: '“I am so sorry!” said the waiter, and he hurried back to the kitchen.', uzbek: '«Meni kechiringlar!» dedi ofitsiant va shoshilib oshxonaga qaytdi.', imageKey: 'restaurant-day:4' },
      { english: 'The pizza was delicious, and they ate every piece of it.', uzbek: 'Pitsa juda mazali edi, ular uning har bir bo‘lagini yeyishdi.', imageKey: 'restaurant-day:5' },
    ],
    questions: [
      { prompt: 'What did they want to eat?', choices: ['A pizza', 'A fish', 'A salad'], answer: 'A pizza' },
      { prompt: 'What did the waiter bring first?', choices: ['A fish', 'A pizza', 'A cake'], answer: 'A fish' },
      { prompt: 'How was the pizza?', choices: ['Delicious', 'Horrible', 'Cold'], answer: 'Delicious' },
    ],
  },
  {
    id: 'kitten-doctor', title: 'Mushukcha shifokorda', coverKey: 'kitten-doctor:2',
    lines: [
      { english: 'Mimi was playing in the snow without her scarf.', uzbek: 'Mimi sharfsiz qorda o‘ynayotgan edi.', imageKey: 'kitten-doctor:1' },
      { english: 'The next day she felt terrible and stayed in bed.', uzbek: 'Ertasi kuni u o‘zini juda yomon his qildi va yotoqda qoldi.', imageKey: 'kitten-doctor:2' },
      { english: '“You have a sore throat,” explained the doctor. “You should drink warm milk.”', uzbek: '«Tomog‘ing og‘riyapti, - deb tushuntirdi shifokor. - Iliq sut ichishing kerak».', imageKey: 'kitten-doctor:3' },
      { english: 'The doctor looked after Mimi and brought her medicine twice a day.', uzbek: 'Shifokor Mimiga qaradi va kuniga ikki marta dori olib keldi.', imageKey: 'kitten-doctor:4' },
      { english: 'Three days later Mimi was well again. She won’t forget her scarf now!', uzbek: 'Uch kundan keyin Mimi yana sog‘aydi. Endi u sharfini unutmaydi!', imageKey: 'kitten-doctor:5' },
    ],
    questions: [
      { prompt: 'What did Mimi forget?', choices: ['Her scarf', 'Her ball', 'Her bed'], answer: 'Her scarf' },
      { prompt: 'Who looked after her?', choices: ['The doctor', 'The dog', 'A teacher'], answer: 'The doctor' },
      { prompt: 'When was she well again?', choices: ['Three days later', 'The next day', 'A year later'], answer: 'Three days later' },
    ],
  },
  {
    id: 'town-mouse', title: 'Shahar sichqoni va qishloq sichqoni', coverKey: 'town-mouse:1',
    lines: [
      { english: 'A town mouse visited his cousin in the countryside. They ate wheat in the field.', uzbek: 'Shahar sichqoni qishloqdagi amakivachchasinikiga bordi. Ular dalada bug‘doy yeyishdi.', imageKey: 'town-mouse:1' },
      { english: '“Come and stay with me,” said the town mouse. They travelled to the city.', uzbek: '«Menikiga mehmonga kel», dedi shahar sichqoni. Ular shaharga yo‘l olishdi.', imageKey: 'town-mouse:2' },
      { english: 'In the big house there was an enormous cake. But a cat was watching them!', uzbek: 'Katta uyda bahaybat tort bor edi. Lekin ularni mushuk kuzatib turardi!', imageKey: 'town-mouse:3' },
      { english: 'The cat ran after them, and the mice disappeared into a hole.', uzbek: 'Mushuk ularni quvladi, sichqonlar esa teshikka kirib g‘oyib bo‘lishdi.', imageKey: 'town-mouse:4' },
      { english: '“I prefer my quiet home,” said the country mouse, and he went back.', uzbek: '«Tinch uyimni afzal ko‘raman», dedi qishloq sichqoni va qaytib ketdi.', imageKey: 'town-mouse:5' },
    ],
    questions: [
      { prompt: 'What did the mice eat in the field?', choices: ['Wheat', 'Cake', 'Cheese'], answer: 'Wheat' },
      { prompt: 'Who was watching them in the city?', choices: ['A cat', 'A dog', 'An eagle'], answer: 'A cat' },
      { prompt: 'Why did the country mouse go home?', choices: ['He preferred a quiet place', 'He was ill', 'He was looking for a cake'], answer: 'He preferred a quiet place' },
    ],
  },
  {
    id: 'lost-suitcase', title: 'Yo‘qolgan chamadon', coverKey: 'lost-suitcase:2',
    lines: [
      { english: 'Ben packed his blue suitcase. He was going to visit his uncle.', uzbek: 'Ben ko‘k chamadonini yig‘di. U amakisinikiga bormoqchi edi.', imageKey: 'lost-suitcase:1' },
      { english: 'At the airport he saw two suitcases, a blue one and a green one.', uzbek: 'Aeroportda u ikkita chamadonni ko‘rdi: biri ko‘k, biri yashil.', imageKey: 'lost-suitcase:2' },
      { english: 'Ben opened the green suitcase by mistake. It was full of toys!', uzbek: 'Ben adashib yashil chamadonni ochib yubordi. U o‘yinchoqqa to‘la edi!', imageKey: 'lost-suitcase:3' },
      { english: '“Whose is this?” he asked a woman in a uniform. She pointed to a worried girl.', uzbek: '«Bu kimniki?» deb so‘radi u formadagi ayoldan. Ayol xavotirdagi qizni ko‘rsatdi.', imageKey: 'lost-suitcase:4' },
      { english: 'The girl had Ben’s suitcase. They both laughed and became friends.', uzbek: 'Benning chamadoni o‘sha qizda ekan. Ikkalasi kulib, do‘st bo‘lib qolishdi.', imageKey: 'lost-suitcase:5' },
    ],
    questions: [
      { prompt: 'What colour was Ben’s suitcase?', choices: ['Blue', 'Green', 'Red'], answer: 'Blue' },
      { prompt: 'What was in the green suitcase?', choices: ['Toys', 'Books', 'Shoes'], answer: 'Toys' },
      { prompt: 'Who had Ben’s suitcase?', choices: ['A girl', 'His uncle', 'A pilot'], answer: 'A girl' },
    ],
  },
  {
    id: 'ugly-duckling', title: 'Xunuk o‘rdakcha', coverKey: 'ugly-duckling:2',
    lines: [
      { english: 'Mother Duck was sitting by her nest. One egg was bigger than the others.', uzbek: 'Ona o‘rdak uyasi yonida o‘tirgan edi. Bitta tuxum boshqalaridan kattaroq edi.', imageKey: 'ugly-duckling:1' },
      { english: 'The last duckling was grey. The others were unkind and laughed at him.', uzbek: 'Oxirgi o‘rdakcha kulrang edi. Boshqalari unga yomon muomala qilib, kulishdi.', imageKey: 'ugly-duckling:2' },
      { english: 'He left the farm and spent the cold winter alone.', uzbek: 'U fermadan ketib, sovuq qishni yolg‘iz o‘tkazdi.', imageKey: 'ugly-duckling:3' },
      { english: 'In spring he saw some white swans on the lake. “I wish I were like them,” he thought.', uzbek: 'Bahorda u ko‘lda oq oqqushlarni ko‘rdi. «Qani men ham ulardek bo‘lsam», deb o‘yladi u.', imageKey: 'ugly-duckling:4' },
      { english: 'Then he looked into the water. He was a beautiful swan too!', uzbek: 'So‘ng u suvga qaradi. U ham chiroyli oqqush edi!', imageKey: 'ugly-duckling:5' },
    ],
    questions: [
      { prompt: 'What colour was the last duckling?', choices: ['Grey', 'Yellow', 'White'], answer: 'Grey' },
      { prompt: 'Where did he see the swans?', choices: ['On the lake', 'In the forest', 'On the farm'], answer: 'On the lake' },
      { prompt: 'What was he in the end?', choices: ['A swan', 'A duck', 'An eagle'], answer: 'A swan' },
    ],
  },
  {
    id: 'fox-grapes', title: 'Tulki va uzum', coverKey: 'fox-grapes:2',
    lines: [
      { english: 'One hot day a fox was walking along a path. He was thirsty.', uzbek: 'Issiq kunlarning birida tulki so‘qmoqdan ketayotgan edi. U chanqagan edi.', imageKey: 'fox-grapes:1' },
      { english: 'He saw some lovely grapes high above his head.', uzbek: 'U boshi uzra baland joyda ajoyib uzumlarni ko‘rdi.', imageKey: 'fox-grapes:2' },
      { english: 'He jumped several times, but he couldn’t touch them.', uzbek: 'U bir necha marta sakradi, lekin ularga yeta olmadi.', imageKey: 'fox-grapes:3' },
      { english: 'After half an hour he was so tired that he sat down on the grass.', uzbek: 'Yarim soatdan keyin u shunchalik charchadiki, o‘tga o‘tirib qoldi.', imageKey: 'fox-grapes:4' },
      { english: '“Those grapes are horrible,” he said, and he walked away.', uzbek: '«U uzumlar rasvo ekan», dedi u va ketib qoldi.', imageKey: 'fox-grapes:5' },
    ],
    questions: [
      { prompt: 'What did the fox want?', choices: ['The grapes', 'A carrot', 'A nest'], answer: 'The grapes' },
      { prompt: 'Why couldn’t he get them?', choices: ['They were too high', 'They were too heavy', 'They were asleep'], answer: 'They were too high' },
      { prompt: 'Were the grapes really horrible?', choices: ['No, he only said that', 'Yes, he ate one', 'Yes, a bird told him'], answer: 'No, he only said that' },
    ],
  },
  {
    id: 'three-pigs', title: 'Uchta cho‘chqacha', coverKey: 'three-pigs:1',
    lines: [
      { english: 'Three little pigs built houses. One was made of straw, one of wood and one of brick.', uzbek: 'Uchta cho‘chqacha uy qurdi. Biri somondan, biri yog‘ochdan, biri g‘ishtdan edi.', imageKey: 'three-pigs:1' },
      { english: 'A wolf came and blew. The house of straw disappeared!', uzbek: 'Bo‘ri kelib pufladi. Somon uy g‘oyib bo‘ldi!', imageKey: 'three-pigs:2' },
      { english: 'He pushed the house of wood, and it fell over. The pigs ran to their brother.', uzbek: 'U yog‘och uyni itardi, uy qulab tushdi. Cho‘chqachalar akasinikiga yugurishdi.', imageKey: 'three-pigs:3' },
      { english: 'The wolf tried again and again, but the brick house was too strong.', uzbek: 'Bo‘ri qayta-qayta urindi, lekin g‘isht uy juda mustahkam edi.', imageKey: 'three-pigs:4' },
      { english: 'The wolf went away, and the three pigs were safe together.', uzbek: 'Bo‘ri ketib qoldi, uchala cho‘chqacha esa birga, xavfsiz edi.', imageKey: 'three-pigs:5' },
    ],
    questions: [
      { prompt: 'How many houses were there?', choices: ['Three', 'Two', 'Five'], answer: 'Three' },
      { prompt: 'Which house was the strongest?', choices: ['The brick house', 'The house of wood', 'The house of straw'], answer: 'The brick house' },
      { prompt: 'What did the wolf do in the end?', choices: ['He went away', 'He built a house', 'He fell asleep'], answer: 'He went away' },
    ],
  },
];
