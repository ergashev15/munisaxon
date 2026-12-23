import type { AgeGroup } from './ages';

/** Listening game: hear the instruction, then pick the picture that belongs in the place. */
export const pictureRounds: Record<AgeGroup, { say: string; uz: string; lessonId: string; answer: string }[]> = {
  '6-8': [
    { say: 'Put the ball in the box.', uz: 'To‘pni qutiga sol.', lessonId: 'things', answer: 'Ball' },
    { say: 'Put the banana in the basket.', uz: 'Bananni savatga sol.', lessonId: 'fruits', answer: 'Banana' },
    { say: 'Put the cat on the mat.', uz: 'Mushukni gilamga qo‘y.', lessonId: 'animals', answer: 'Cat' },
    { say: 'Give me the bread, please.', uz: 'Iltimos, menga nonni ber.', lessonId: 'food', answer: 'Bread' },
    { say: 'Put the hat on your head.', uz: 'Shlyapani boshingga kiy.', lessonId: 'clothes', answer: 'Hat' },
  ],
  '9-11': [
    { say: 'Cut the paper with these.', uz: 'Qog‘ozni shular bilan qirq.', lessonId: 'school', answer: 'Scissors' },
    { say: 'It flies in the sky and carries people.', uz: 'U osmonda uchadi va odam tashiydi.', lessonId: 'transport', answer: 'Plane' },
    { say: 'You can read many books in this place.', uz: 'Bu joyda ko‘p kitob o‘qish mumkin.', lessonId: 'places', answer: 'Library' },
    { say: 'This animal has eight arms.', uz: 'Bu jonivorning sakkizta oyog‘i bor.', lessonId: 'sea', answer: 'Octopus' },
    { say: 'He cooks food in a restaurant.', uz: 'U restoranda ovqat pishiradi.', lessonId: 'jobs', answer: 'Chef' },
  ],
  '12-15': [
    { say: 'You use it to look at stars and planets.', uz: 'Yulduz va sayyoralarni kuzatish uchun ishlatiladi.', lessonId: 'space', answer: 'Telescope' },
    { say: 'Somebody who puts out fires and saves people.', uz: 'Yong‘inni o‘chirib, odamlarni qutqaradigan kishi.', lessonId: 'jobs', answer: 'Firefighter' },
    { say: 'You wear them to listen to music alone.', uz: 'Musiqani yolg‘iz tinglash uchun taqiladi.', lessonId: 'music', answer: 'Headphones' },
    { say: 'Growing flowers and vegetables outside.', uz: 'Hovlida gul va sabzavot o‘stirish.', lessonId: 'hobbies', answer: 'Gardening' },
    { say: 'People who travel in space.', uz: 'Koinotda sayohat qiladigan kishilar.', lessonId: 'space', answer: 'Astronaut' },
  ],
};

export const chats: Record<AgeGroup, { say: string; uz: string; answer: string; wrong: string[] }[]> = {
  '6-8': [
    { say: 'What is your name?', uz: 'Isming nima?', answer: 'My name is Mimi.', wrong: ['It is a ball.', 'I am seven.'] },
    { say: 'Do you like apples?', uz: 'Olmalarni yoqtirasanmi?', answer: 'Yes, I like apples.', wrong: ['This is my book.', 'It is sunny.'] },
    { say: 'How are you?', uz: 'Ahvoling qanday?', answer: 'I am happy, thanks!', wrong: ['I have a cat.', 'The sky is blue.'] },
    { say: 'How old are you?', uz: 'Yoshing nechada?', answer: 'I am seven.', wrong: ['I like milk.', 'It is red.'] },
  ],
  '9-11': [
    { say: 'What do you do after school?', uz: 'Maktabdan keyin nima qilasan?', answer: 'I play football with my friends.', wrong: ['It is on the table.', 'She is ten years old.'] },
    { say: 'Can you help me, please?', uz: 'Menga yordam bera olasanmi?', answer: 'Of course I can!', wrong: ['It is Tuesday.', 'I am a pencil.'] },
    { say: 'Where is your bag?', uz: 'Sumkang qayerda?', answer: 'It is under the chair.', wrong: ['At nine o’clock.', 'Yes, I do.'] },
    { say: 'What time is it?', uz: 'Soat necha bo‘ldi?', answer: 'It is half past three.', wrong: ['It is in the park.', 'It is very big.'] },
  ],
  '12-15': [
    { say: 'How long have you studied English?', uz: 'Ingliz tilini qancha vaqtdan beri o‘rganasan?', answer: 'For about three years.', wrong: ['Three years ago I go.', 'At three o’clock.', 'In English class.'] },
    { say: 'What do you think about this song?', uz: 'Bu qo‘shiq haqida nima deb o‘ylaysan?', answer: 'I think the words are really good.', wrong: ['I am thinking to the shop.', 'It is next to the door.', 'Yes, I have.'] },
    { say: 'Would you like to join our team?', uz: 'Jamoamizga qo‘shilishni xohlaysanmi?', answer: 'I would love to, thank you!', wrong: ['I liked it last year.', 'The team is blue.', 'No, she wouldn’t.'] },
    { say: 'Why were you late today?', uz: 'Bugun nega kechikding?', answer: 'Because I missed the bus.', wrong: ['Because I will miss it.', 'At eight in the morning.', 'It is too late.'] },
  ],
};
