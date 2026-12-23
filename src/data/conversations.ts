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
      { english: 'This is a red ball.', uzbek: 'Bu qizil to‘p.' },
      { english: 'I have a book.', uzbek: 'Menda kitob bor.' },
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
      { english: 'The bus is big.', uzbek: 'Avtobus katta.' },
      { english: 'It is rainy today.', uzbek: 'Bugun yomg‘ir yog‘moqda.' },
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
      { english: 'This is my brother.', uzbek: 'Bu mening akam yoki ukam.' },
      { english: 'This is my friend.', uzbek: 'Bu mening do‘stim.' },
    ], answer: 'This is my mother.',
  },
];

export type Story = {
  id: string;
  title: string;
  coverKey: string;
  lines: { english: string; uzbek: string; imageKey: string }[];
  questions: { prompt: string; choices: string[]; answer: string }[];
};

export const stories: Story[] = [
  {
    id: 'market', title: 'Bozordagi mevalar', coverKey: 'places:Market',
    lines: [
      { english: 'Mimi goes to the market.', uzbek: 'Mimi bozorga boradi.', imageKey: 'places:Market' },
      { english: 'She sees a red apple and a yellow banana.', uzbek: 'U qizil olma va sariq bananni ko‘radi.', imageKey: 'things:Apple' },
      { english: 'Mimi takes the red apple.', uzbek: 'Mimi qizil olmani oladi.', imageKey: 'animals:Cat' },
    ],
    questions: [
      { prompt: 'Mimi qayerga bordi?', choices: ['Bozorga', 'Maktabga', 'Uyga'], answer: 'Bozorga' },
      { prompt: 'Mimi qaysi mevani oldi?', choices: ['Qizil olma', 'Sariq banan', 'Yashil nok'], answer: 'Qizil olma' },
    ],
  },
  {
    id: 'park', title: 'Bog‘dagi do‘st', coverKey: 'places:Park',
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
    id: 'school-day', title: 'Maktab kuni', coverKey: 'school:Bag',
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
];
