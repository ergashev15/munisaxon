import type { CareId } from './cat-home';

export type RoomId = 'living' | 'kitchen' | 'bedroom' | 'bathroom' | 'study' | 'garden';
/** What the kitten does when a thing is touched. */
export type Act = 'look' | 'sleep' | 'eat' | 'wash' | 'play' | 'read' | 'listen' | 'love' | 'enjoy' | 'light' | 'cook' | 'dine' | 'brush';

/**
 * One thing in one room. All numbers are parts of the room, never pixels: `x`, `w` and the horizontal part of `at` of its width,
 * `y` and the vertical part of `at` of its height, both from the top left. `y` is the foot of a thing that stands on the floor
 * and the middle of one that hangs on the wall. `ratio` is the width of the picture divided by its height; every picture is cut
 * to its edges and has a transparent ground, so the picture is also the area that can be touched.
 */
export type Piece = {
  key: string; image: number;
  /** What the kitten says about it, only with words the learner has met by then; every line has a recording. */
  say: string; uz: string;
  /** A richer line, once this lesson is done. */
  later?: { after: string; say: string; uz: string; /** What the kitten does from then on. */ act?: Act };
  ratio: number; x: number; y: number; w: number;
  layer: 'wall' | 'rug' | 'floor';
  /** A thing that stands on another one: `y` is then the part of that one's height, from its top. Without it, the thing stands on the floor. */
  on?: string;
  /** The same word, bought once, also furnishes this room with another picture. */
  also?: true;
  /** Comes only with a passed exam, never for stars. Its word is not taught, so it has a name in the learner's own language only. */
  prize?: true; own?: string;
  /** Belongs to the kitten and is never sold: the place of this care. */
  care?: CareId;
  /** How it looks until this day's care is done. */
  empty?: { image: number; say: string; uz: string };
  /** The film of the kitten shows this thing itself, so it is hidden meanwhile. */
  inFilm?: true;
  /** A touch opens, lights or fills it, with `say` above; the next one turns it back, with the `say` here. `box` is the picture of the second state in parts of the first one: left, top, width, height. */
  turn?: { image?: number; box?: [number, number, number, number]; say: string; uz: string };
  /** The kitten jumps onto it; `at` is then the place on top. */
  up?: true;
  act: Act;
  /** Where the kitten goes. For things on the wall it stays where it is and looks up. */
  at?: [number, number];
};
export type Room = { id: RoomId; english: string; own: string; image: number; night: number; /** The care that happens here. */ care?: CareId; /** The lesson that teaches the name of the room; until then, or without one, it is shown only in the learner's own language. */ named?: string; pieces: Piece[] };

/** The foot of the kitten when it has nothing to do. */
export const HOME: [number, number] = [0.5, 0.9];
const FLOOR = 0.56;
/** Things further back are smaller. */
export const depth = (y: number) => Math.min(1, 0.78 + Math.max(0, y - FLOOR) * 0.75);
/** The order of drawing: the wall, the rug, then everything on the floor from back to front. */
export const zOf = (layer: Piece['layer'], y: number) => (layer === 'wall' ? 1 : layer === 'rug' ? 2 : Math.round(y * 1000));
/** Where a thing is in a room of this size, among the things that stand there. */
export function boxOf(piece: Piece, here: Piece[], width: number, height: number): { left: number; top: number; width: number; height: number; zIndex: number } {
  const w = piece.w * width;
  const h = w / piece.ratio;
  const left = piece.x * width - w / 2;
  const base = here.find((item) => item.key === piece.on);
  if (base) {
    const under = boxOf(base, here, width, height);
    return { left, top: under.top + under.height * piece.y - h, width: w, height: h, zIndex: under.zIndex + 1 };
  }
  const y = piece.on ? 0.8 : piece.y;
  return { left, top: y * height - (piece.layer === 'wall' ? h / 2 : h), width: w, height: h, zIndex: zOf(piece.layer, y) };
}

/** What is said when the learner changes the time of day in the house. */
export const greetings = { day: { say: 'Good morning!', uz: 'Xayrli tong!' }, night: { say: 'Good night!', uz: 'Xayrli tun!' } };

export const rooms: Room[] = [
  { id: 'living', english: 'Living room', own: 'Mehmonxona', named: 'rooms', image: require('../../assets/images/house/room_living.jpg') as number, night: require('../../assets/images/house/room_living_night.jpg') as number, care: 'play', pieces: [
    { key: 'furniture:Curtains', image: require('../../assets/images/house/curtains.png') as number, say: 'What nice curtains!', uz: 'Qanday chiroyli pardalar!', ratio: 1.111, x: 0.5, y: 0.315, w: 0.66, layer: 'wall', act: 'look' },
    { key: 'furniture:Picture', image: require('../../assets/images/house/picture.png') as number, say: 'I like this picture.', uz: 'Menga bu rasm yoqadi.', ratio: 1.05, x: 0.905, y: 0.215, w: 0.15, layer: 'wall', act: 'look' },
    { key: 'things:Clock', image: require('../../assets/images/house/clock.png') as number, say: 'This is my clock.', uz: 'Bu mening soatim.', later: { after: 'g-time', say: 'What time is it?', uz: 'Soat necha bo‘ldi?' }, ratio: 0.986, x: 0.905, y: 0.345, w: 0.13, layer: 'wall', act: 'look' },
    { key: 'home:Sofa', image: require('../../assets/images/house/sofa.png') as number, say: 'My sofa is soft.', uz: 'Divanim yumshoq.', ratio: 1.736, x: 0.28, y: 0.605, w: 0.5, layer: 'floor', up: true, act: 'sleep', at: [0.29, 0.57] },
    { key: 'home:Lamp', image: require('../../assets/images/house/lamp.png') as number, say: 'Hello, lamp!', uz: 'Salom, chiroq!', ratio: 0.485, x: 0.62, y: 0.6, w: 0.19, layer: 'floor', turn: { image: require('../../assets/images/house/lamp_on.png') as number, say: 'Good night, lamp!', uz: 'Xayrli tun, chiroq!' }, act: 'light', at: [0.5, 0.74] },
    { key: 'music:Piano', image: require('../../assets/images/house/piano.png') as number, say: 'My piano is big.', uz: 'Pianinom katta.', later: { after: 'say-music', say: 'Listen to the piano!', uz: 'Pianinoni tingla!' }, ratio: 1.128, x: 0.84, y: 0.655, w: 0.31, layer: 'floor', act: 'listen', at: [0.66, 0.75] },
    { key: 'furniture:Rug', image: require('../../assets/images/house/rug.png') as number, say: 'My rug is soft.', uz: 'Gilamim yumshoq.', later: { after: 'g-my-your', say: 'I love this rug!', uz: 'Bu gilamni yaxshi ko‘raman!' }, ratio: 2.93, x: 0.5, y: 0.925, w: 0.8, layer: 'rug', act: 'enjoy', at: [0.5, 0.88] },
    { key: 'furniture:Armchair', image: require('../../assets/images/house/armchair.png') as number, say: 'My armchair is big.', uz: 'Kreslom katta.', ratio: 1.077, x: 0.17, y: 0.8, w: 0.31, layer: 'floor', up: true, act: 'read', at: [0.17, 0.77] },
    { key: 'music:Guitar', image: require('../../assets/images/house/guitar.png') as number, say: 'This is my guitar.', uz: 'Bu mening gitaram.', later: { after: 'say-music', say: 'Listen to the guitar!', uz: 'Gitarani tingla!' }, ratio: 0.953, x: 0.88, y: 0.83, w: 0.23, layer: 'floor', act: 'listen', at: [0.62, 0.85] },
    { key: 'prize:1', prize: true, own: 'Tirnoq ustuni', image: require('../../assets/images/house/prize_1.png') as number, say: 'I am happy, thanks!', uz: 'Men xursandman, rahmat!', ratio: 0.645, x: 0.6, y: 0.78, w: 0.2, layer: 'floor', act: 'play', at: [0.42, 0.82] },
    { key: 'prize:5', prize: true, own: 'Oltin kubok', image: require('../../assets/images/house/prize_5.png') as number, say: 'We are very happy today.', uz: 'Bugun biz juda xursandmiz.', ratio: 1.017, x: 0.4, y: 0.74, w: 0.17, layer: 'floor', act: 'love', at: [0.56, 0.8] },
    { key: 'devices:Television', image: require('../../assets/images/house/television.png') as number, say: 'Hello, television!', uz: 'Salom, televizor!', ratio: 0.817, x: 0.86, y: 0.97, w: 0.21, layer: 'floor', turn: { image: require('../../assets/images/house/television_on.png') as number, say: 'Goodbye, television!', uz: 'Xayr, televizor!' }, act: 'look', at: [0.62, 0.9] },
    { key: 'devices:Radio', image: require('../../assets/images/house/radio.png') as number, say: 'This is my radio.', uz: 'Bu mening radiom.', later: { after: 'lesson-verbs', say: 'Listen to the radio!', uz: 'Radioni tingla!' }, ratio: 0.94, x: 0.13, y: 0.95, w: 0.17, layer: 'floor', act: 'listen', at: [0.36, 0.9] },
  ] },
  { id: 'kitchen', english: 'Kitchen', own: 'Oshxona', image: require('../../assets/images/house/room_kitchen.jpg') as number, night: require('../../assets/images/house/room_kitchen_night.jpg') as number, care: 'food', named: 'home', pieces: [
    { key: 'things:Clock', image: require('../../assets/images/house/clock.png') as number, say: 'This is my clock.', uz: 'Bu mening soatim.', later: { after: 'g-time', say: 'What time is it?', uz: 'Soat necha bo‘ldi?' }, ratio: 0.986, x: 0.88, y: 0.225, w: 0.15, layer: 'wall', act: 'look' },
    { key: 'furniture:Fridge', image: require('../../assets/images/house/fridge.png') as number, say: 'Open the fridge.', uz: 'Muzlatkichni och.', ratio: 0.472, x: 0.86, y: 0.6, w: 0.27, layer: 'floor', turn: { image: require('../../assets/images/house/fridge_open.png') as number, box: [-0.477, -0.023, 1.484, 1.023], say: 'Close the fridge.', uz: 'Muzlatkichni yop.' }, act: 'cook', at: [0.8, 0.7] },
    { key: 'school:Chair', image: require('../../assets/images/house/chair.png') as number, say: 'This is my chair.', uz: 'Bu mening stulim.', ratio: 0.65, x: 0.57, y: 0.74, w: 0.23, layer: 'floor', up: true, act: 'enjoy', at: [0.545, 0.69] },
    { key: 'home:Table', image: require('../../assets/images/house/table.png') as number, say: 'The table is big.', uz: 'Stol katta.', later: { after: 'say-actions', say: 'Dinner is on the table!', uz: 'Kechki ovqat stolda!', act: 'dine' }, ratio: 1.192, x: 0.28, y: 0.82, w: 0.48, layer: 'floor', act: 'eat', at: [0.52, 0.89] },
    { key: 'food:Cake', image: require('../../assets/images/house/cake.png') as number, say: 'I like cake.', uz: 'Men tortni yaxshi ko‘raman.', ratio: 0.947, x: 0.2, y: 0.22, w: 0.15, layer: 'floor', on: 'home:Table', act: 'eat', at: [0.52, 0.89] },
    { key: 'things:Apple', image: require('../../assets/images/house/apple.png') as number, say: 'I like this apple.', uz: 'Menga bu olma yoqadi.', ratio: 0.897, x: 0.38, y: 0.2, w: 0.1, layer: 'floor', on: 'home:Table', act: 'eat', at: [0.52, 0.89] },
    { key: 'care:food', image: require('../../assets/images/house/feeding.png') as number, say: 'I am happy, thanks!', uz: 'Men xursandman, rahmat!', ratio: 2.13, x: 0.83, y: 0.81, w: 0.31, layer: 'floor', care: 'food', inFilm: true, empty: { image: require('../../assets/images/house/feeding_empty.png') as number, say: 'Apple, please!', uz: 'Olma ber, iltimos!' }, act: 'eat', at: [0.79, 0.82] },
    { key: 'devices:Mat', image: require('../../assets/images/house/mat.png') as number, say: 'My mat is green.', uz: 'To‘shamam yashil.', ratio: 1.607, x: 0.5, y: 0.94, w: 0.4, layer: 'rug', act: 'enjoy', at: [0.5, 0.92] },
    { key: 'cafe:Bowl', image: require('../../assets/images/house/bowl.png') as number, say: 'This is my bowl.', uz: 'Bu mening kosam.', ratio: 1.433, x: 0.13, y: 0.95, w: 0.18, layer: 'floor', act: 'eat', at: [0.34, 0.92] },
  ] },
  { id: 'bedroom', english: 'Bedroom', own: 'Yotoqxona', named: 'rooms', image: require('../../assets/images/house/room_bedroom.jpg') as number, night: require('../../assets/images/house/room_bedroom_night.jpg') as number, care: 'sleep', pieces: [
    { key: 'home:Bed', image: require('../../assets/images/house/bed.png') as number, say: 'My bed is big.', uz: 'Karavotim katta.', later: { after: 'g-my-your', say: 'I love my bed.', uz: 'Karavotimni yaxshi ko‘raman.' }, ratio: 1.274, x: 0.26, y: 0.65, w: 0.5, layer: 'floor', up: true, act: 'sleep', at: [0.26, 0.595] },
    { key: 'furniture:Cupboard', image: require('../../assets/images/house/cupboard.png') as number, say: 'Open the cupboard.', uz: 'Shkafni och.', ratio: 0.587, x: 0.81, y: 0.6, w: 0.26, layer: 'floor', turn: { image: require('../../assets/images/house/cupboard_open.png') as number, box: [-0.22, 0, 1.44, 1], say: 'Close the cupboard.', uz: 'Shkafni yop.' }, act: 'look', at: [0.8, 0.72] },
    { key: 'tidy:Teddy bear', image: require('../../assets/images/house/teddy.png') as number, say: 'I love my teddy bear.', uz: 'O‘yinchoq ayig‘imni yaxshi ko‘raman.', ratio: 0.766, x: 0.12, y: 0.8, w: 0.18, layer: 'floor', act: 'love', at: [0.36, 0.82] },
    { key: 'tidy:Doll', image: require('../../assets/images/house/doll.png') as number, say: 'This doll is my friend.', uz: 'Bu qo‘g‘irchoq mening do‘stim.', ratio: 0.73, x: 0.89, y: 0.86, w: 0.17, layer: 'floor', act: 'love', at: [0.66, 0.87] },
    { key: 'animals:Rabbit', image: require('../../assets/images/house/rabbit.png') as number, say: 'Hello, little rabbit!', uz: 'Salom, quyoncha!', ratio: 1.103, x: 0.24, y: 0.94, w: 0.18, layer: 'floor', act: 'love', at: [0.46, 0.92] },
    { key: 'home:Lamp', image: require('../../assets/images/house/night_lamp.png') as number, say: 'Hello, lamp!', uz: 'Salom, chiroq!', ratio: 0.483, x: 0.585, y: 0.575, w: 0.14, layer: 'floor', also: true, turn: { say: 'Good night, lamp!', uz: 'Xayrli tun, chiroq!' }, act: 'light', at: [0.58, 0.665] },
    { key: 'care:sleep', image: require('../../assets/images/house/pet_bed.png') as number, say: 'I am sleepy.', uz: 'Uyqum keldi.', ratio: 1.581, x: 0.6, y: 0.77, w: 0.3, layer: 'floor', care: 'sleep', up: true, act: 'sleep', at: [0.6, 0.745] },
    { key: 'prize:3', prize: true, own: 'Mushukcha minorasi', image: require('../../assets/images/house/prize_3.png') as number, say: 'I can jump.', uz: 'Men sakray olaman.', ratio: 0.727, x: 0.45, y: 0.6, w: 0.27, layer: 'floor', act: 'enjoy', at: [0.45, 0.72] },
    { key: 'prize:4', prize: true, own: 'Raketa karavot', image: require('../../assets/images/house/prize_4.png') as number, say: 'I am sleepy.', uz: 'Uyqum keldi.', ratio: 0.736, x: 0.35, y: 0.75, w: 0.24, layer: 'floor', act: 'sleep', at: [0.5, 0.84] },
    { key: 'warm-clothes:Blanket', image: require('../../assets/images/house/blanket.png') as number, say: 'My blanket is soft and warm.', uz: 'Adyolim yumshoq va iliq.', ratio: 1.463, x: 0.72, y: 0.965, w: 0.22, layer: 'floor', act: 'sleep', at: [0.52, 0.92] },
  ] },
  { id: 'bathroom', english: 'Bathroom', own: 'Vannaxona', image: require('../../assets/images/house/room_bathroom.jpg') as number, night: require('../../assets/images/house/room_bathroom_night.jpg') as number, care: 'wash', named: 'bathroom', pieces: [
    { key: 'bathroom:Bath', image: require('../../assets/images/house/bath.png') as number, say: 'Hello, water!', uz: 'Salom, suv!', ratio: 1.433, x: 0.3, y: 0.665, w: 0.54, layer: 'floor', turn: { image: require('../../assets/images/house/bath_full.png') as number, say: 'Goodbye, water!', uz: 'Xayr, suv!' }, inFilm: true, act: 'wash', at: [0.3, 0.68] },
    { key: 'bathroom:Sink', image: require('../../assets/images/house/sink.png') as number, say: 'The sink is clean.', uz: 'Rakovina toza.', later: { after: 'say-routine', say: 'I brush my teeth every day.', uz: 'Har kuni tishimni yuvaman.', act: 'brush' }, ratio: 0.691, x: 0.8, y: 0.66, w: 0.24, layer: 'floor', act: 'wash', at: [0.62, 0.75] },
    { key: 'tidy:Soap', image: require('../../assets/images/house/soap.png') as number, say: 'Soap makes me clean.', uz: 'Sovun meni toza qiladi.', ratio: 1.347, x: 0.735, y: 0.19, w: 0.075, layer: 'floor', on: 'bathroom:Sink', act: 'wash', at: [0.62, 0.75] },
    { key: 'bathroom:Shampoo', image: require('../../assets/images/house/shampoo.png') as number, say: 'This is my shampoo.', uz: 'Bu mening shampunim.', ratio: 0.65, x: 0.875, y: 0.19, w: 0.055, layer: 'floor', on: 'bathroom:Sink', act: 'wash', at: [0.62, 0.75] },
    { key: 'bathroom:Towel', image: require('../../assets/images/house/towel.png') as number, say: 'My towel is soft and warm.', uz: 'Sochig‘im yumshoq va iliq.', ratio: 1.357, x: 0.85, y: 0.83, w: 0.22, layer: 'floor', act: 'enjoy', at: [0.58, 0.84] },
    { key: 'farm:Duck', image: require('../../assets/images/house/duck.png') as number, say: 'My duck is yellow.', uz: 'O‘rdagim sariq.', later: { after: 'say-nature', say: 'My duck can swim!', uz: 'O‘rdagim suza oladi!' }, ratio: 1.045, x: 0.16, y: 0.88, w: 0.19, layer: 'floor', act: 'play', at: [0.42, 0.88] },
    { key: 'furniture:Rug', image: require('../../assets/images/house/bath_rug.png') as number, say: 'My rug is soft.', uz: 'Gilamim yumshoq.', later: { after: 'g-my-your', say: 'I love this rug!', uz: 'Bu gilamni yaxshi ko‘raman!' }, ratio: 3.932, x: 0.5, y: 0.77, w: 0.44, layer: 'rug', also: true, act: 'enjoy', at: [0.5, 0.76] },
    { key: 'sky:Plant', image: require('../../assets/images/house/plant.png') as number, say: 'My plant is green.', uz: 'O‘simligim yashil.', ratio: 0.936, x: 0.87, y: 0.97, w: 0.17, layer: 'floor', act: 'look', at: [0.64, 0.9] },
  ] },
  { id: 'study', english: 'Study', own: 'O‘qish xonasi', named: 'g-kitten-home', image: require('../../assets/images/house/room_study.jpg') as number, night: require('../../assets/images/house/room_study_night.jpg') as number, pieces: [
    { key: 'furniture:Bookshelf', image: require('../../assets/images/house/bookshelf.png') as number, say: 'My books are on the bookshelf.', uz: 'Kitoblarim javonda.', ratio: 0.55, x: 0.17, y: 0.64, w: 0.31, layer: 'floor', act: 'read', at: [0.36, 0.75] },
    { key: 'furniture:Desk', image: require('../../assets/images/house/desk.png') as number, say: 'This is my desk.', uz: 'Bu mening yozuv stolim.', ratio: 1.631, x: 0.62, y: 0.635, w: 0.5, layer: 'floor', act: 'read', at: [0.6, 0.76] },
    { key: 'school:Pencil', image: require('../../assets/images/house/pencil.png') as number, say: 'This is my pencil.', uz: 'Bu mening qalamim.', ratio: 0.93, x: 0.74, y: 0.1, w: 0.09, layer: 'floor', on: 'furniture:Desk', act: 'read', at: [0.6, 0.76] },
    { key: 'toys:Toy box', image: require('../../assets/images/house/toy_box.png') as number, say: 'This is my toy box.', uz: 'Bu mening o‘yinchoq qutim.', ratio: 1.257, x: 0.85, y: 0.79, w: 0.26, layer: 'floor', act: 'play', at: [0.6, 0.82] },
    { key: 'space:Telescope', image: require('../../assets/images/house/telescope.png') as number, say: 'I see stars in my telescope.', uz: 'Teleskopimda yulduzlarni ko‘ryapman.', ratio: 0.943, x: 0.13, y: 0.82, w: 0.25, layer: 'floor', act: 'look', at: [0.36, 0.85] },
    { key: 'tidy:Robot', image: require('../../assets/images/house/robot.png') as number, say: 'My robot can walk!', uz: 'Robotim yura oladi!', ratio: 0.734, x: 0.13, y: 0.96, w: 0.16, layer: 'floor', act: 'play', at: [0.38, 0.91] },
    { key: 'transport:Train', image: require('../../assets/images/house/train.png') as number, say: 'My train is fast!', uz: 'Poyezdim tez yuradi!', ratio: 1.163, x: 0.82, y: 0.94, w: 0.2, layer: 'floor', act: 'play', at: [0.54, 0.92] },
    { key: 'school:Chair', image: require('../../assets/images/house/chair.png') as number, say: 'This is my chair.', uz: 'Bu mening stulim.', ratio: 0.65, x: 0.44, y: 0.7, w: 0.19, layer: 'floor', also: true, act: 'enjoy', at: [0.44, 0.65] },
    { key: 'prize:2', prize: true, own: 'Baliqli akvarium', image: require('../../assets/images/house/prize_2.png') as number, say: 'The fish is orange.', uz: 'Baliq to‘q sariq.', ratio: 1.097, x: 0.64, y: 0.77, w: 0.2, layer: 'floor', act: 'look', at: [0.42, 0.82] },
    { key: 'classroom:Poster', image: require('../../assets/images/house/poster.png') as number, say: 'I like this poster.', uz: 'Menga bu plakat yoqadi.', ratio: 0.812, x: 0.15, y: 0.235, w: 0.17, layer: 'wall', act: 'look' },
    { key: 'devices:Computer', image: require('../../assets/images/house/computer.png') as number, say: 'This is my computer.', uz: 'Bu mening kompyuterim.', ratio: 0.974, x: 0.56, y: 0.12, w: 0.17, layer: 'floor', on: 'furniture:Desk', turn: { image: require('../../assets/images/house/computer_on.png') as number, say: 'Goodbye, computer!', uz: 'Xayr, kompyuter!' }, act: 'look', at: [0.6, 0.76] },
  ] },
  { id: 'garden', english: 'Garden', own: 'Bog‘', image: require('../../assets/images/house/room_garden.jpg') as number, night: require('../../assets/images/house/room_garden_night.jpg') as number, named: 'say2-family', pieces: [
    { key: 'nature:Tree', image: require('../../assets/images/house/tree.png') as number, say: 'I am sleeping under the tree.', uz: 'Daraxt tagida uxlayapman.', ratio: 0.99, x: 0.8, y: 0.6, w: 0.4, layer: 'floor', act: 'sleep', at: [0.6, 0.66] },
    { key: 'toys:Kite', image: require('../../assets/images/house/kite.png') as number, say: 'My kite is in the sky!', uz: 'Varragim osmonda!', ratio: 1.056, x: 0.62, y: 0.27, w: 0.22, layer: 'wall', act: 'look' },
    { key: 'tidy:Balloon', image: require('../../assets/images/house/balloon.png') as number, say: 'My balloon is red.', uz: 'Sharim qizil.', ratio: 0.551, x: 0.9, y: 0.76, w: 0.14, layer: 'floor', act: 'play', at: [0.68, 0.78] },
    { key: 'nature:Flower', image: require('../../assets/images/house/flower.png') as number, say: 'My flower is pink.', uz: 'Gulim pushti.', ratio: 0.857, x: 0.14, y: 0.68, w: 0.15, layer: 'floor', act: 'enjoy', at: [0.36, 0.72] },
    { key: 'things:Ball', image: require('../../assets/images/house/ball.png') as number, say: 'This is my ball.', uz: 'Bu mening to‘pim.', later: { after: 'g-present-simple', say: 'Play ball with me!', uz: 'Men bilan to‘p o‘yna!' }, ratio: 0.987, x: 0.24, y: 0.87, w: 0.19, layer: 'floor', act: 'play', at: [0.48, 0.88] },
    { key: 'zoo:Cage', image: require('../../assets/images/house/cage.png') as number, say: 'The bird is in the cage.', uz: 'Qush qafasda.', ratio: 0.797, x: 0.4, y: 0.63, w: 0.17, layer: 'floor', act: 'listen', at: [0.42, 0.72] },
    { key: 'warm-clothes:Helmet', image: require('../../assets/images/house/helmet.png') as number, say: 'This is my helmet.', uz: 'Bu mening shlemim.', ratio: 1.002, x: 0.64, y: 0.75, w: 0.16, layer: 'floor', act: 'look', at: [0.44, 0.8] },
  ] },
];
/** The name of a thing in one room, for the list of what was put away: the lamp can stay in the bedroom only. */
export const placeOf = (room: Room, key: string) => `${room.id}/${key}`;
/** The things that stand in a room now: bought and not put away. */
export const placedIn = (room: Room, home: { owned: string[]; away?: string[] }) => room.pieces.filter((piece) => piece.care || (home.owned.includes(piece.key) && !home.away?.includes(placeOf(room, piece.key))));

type Spots = Record<string, [number, number]> | undefined;
const within = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));
/** The nearest place where a thing of this kind can be: on the wall, or on the floor. */
export const fit = (layer: Piece['layer'], x: number, y: number): [number, number] => [within(x, 0.07, 0.93), layer === 'wall' ? within(y, 0.14, 0.48) : within(y, FLOOR + 0.04, 0.97)];
export const KITTEN_KEY = 'kitten';
/** Where the kitten rests in this room. */
export const restOf = (room: Room, spots: Spots): [number, number] => spots?.[placeOf(room, KITTEN_KEY)] ?? HOME;
/** The things of a room where the learner has put them. What stands on a table goes with it, and the kitten's own place moves with every thing. */
export function settle(room: Room, pieces: Piece[], spots: Spots): Piece[] {
  if (!spots) return pieces;
  const shift = (piece: Piece): Piece => {
    const spot = spots[placeOf(room, piece.key)];
    if (spot) {
      const [x, y] = spot;
      const grown = piece.layer === 'floor' && !piece.on ? depth(y) / depth(piece.y) : 1;
      const from = piece.on ? undefined : piece.at;
      const at = piece.at && ([within(from ? from[0] + x - piece.x : x + (x > 0.5 ? -0.24 : 0.24), 0.08, 0.92), within(from ? from[1] + y - piece.y : y + 0.03, FLOOR - 0.02, 0.95)] as [number, number]);
      return { ...piece, x, y, w: piece.w * grown, at, on: undefined };
    }
    const base = piece.on && pieces.find((item) => item.key === piece.on);
    const moved = base && spots[placeOf(room, base.key)];
    if (!moved) return piece;
    // On a table that became smaller or larger the things stay on the same part of it.
    const table = shift(base);
    return { ...piece, x: table.x + (piece.x - base.x) * (table.w / base.w), at: table.at };
  };
  return pieces.map(shift);
}
export const roomOf = (id?: string) => rooms.find((room) => room.id === id);

/** What the exam of a stage brings, by its number, from 1. */
export const prizeOf = (exam: string) => rooms.flatMap((room) => room.pieces.map((piece) => ({ room, piece }))).find(({ piece }) => piece.key === exam.replace('exam-', 'prize:') && piece.prize);

/** What the things cost in stars. */
export const prices: Record<string, number> = {
  'tidy:Soap': 20,
  'school:Pencil': 20,
  'things:Ball': 20,
  'things:Apple': 25,
  'farm:Duck': 25,
  'school:Chair': 30,
  'bathroom:Shampoo': 30,
  'bathroom:Towel': 35,
  'tidy:Balloon': 35,
  'home:Lamp': 40,
  'toys:Kite': 40,
  'food:Cake': 45,
  'things:Clock': 50,
  'nature:Flower': 50,
  'furniture:Picture': 60,
  'home:Table': 60,
  'animals:Rabbit': 70,
  'toys:Toy box': 70,
  'tidy:Doll': 80,
  'transport:Train': 80,
  'furniture:Curtains': 90,
  'furniture:Rug': 90,
  'furniture:Cupboard': 100,
  'tidy:Teddy bear': 100,
  'bathroom:Sink': 110,
  'tidy:Robot': 110,
  'home:Sofa': 120,
  'furniture:Desk': 120,
  'furniture:Armchair': 130,
  'furniture:Bookshelf': 140,
  'furniture:Fridge': 150,
  'home:Bed': 150,
  'bathroom:Bath': 160,
  'music:Guitar': 180,
  'nature:Tree': 200,
  'music:Piano': 300,
  'space:Telescope': 350,
  'devices:Television': 160,
  'devices:Radio': 90,
  'devices:Mat': 50,
  'cafe:Bowl': 40,
  'warm-clothes:Blanket': 90,
  'sky:Plant': 60,
  'classroom:Poster': 50,
  'devices:Computer': 170,
  'zoo:Cage': 120,
  'warm-clothes:Helmet': 70,
};
