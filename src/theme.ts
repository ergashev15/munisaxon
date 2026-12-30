/** Colours taken from adras, the Uzbek ikat cloth: marigold, bottle green, raspberry on a pistachio ground. */
export const theme = {
  ground: '#EDF5D9', card: '#FFFFFF', ink: '#17352A', muted: '#4F6A5D', line: '#D3E0BF', wash: '#F6FAEB',
  brand: '#1B5E43', brandSoft: '#D8EBDD',
  action: '#FFC21A', actionEdge: '#D08F00', actionSoft: '#FFF1C4',
  success: '#23773A', successEdge: '#175527', successSoft: '#D9F2D3',
  error: '#BF2A2A', errorEdge: '#8C1A1A', errorSoft: '#FFE1DC',
  flame: '#F26B1D', berry: '#C4265E',
};

/** Shared interface rhythm; lesson content keeps its own reading sizes. */
export const ui = {
  space: { item: 8, group: 12, card: 14, section: 16 },
  type: {
    title: { fontSize: 26, lineHeight: 33 },
    section: { fontSize: 20, lineHeight: 27 },
    card: { fontSize: 18, lineHeight: 24 },
    body: { fontSize: 16, lineHeight: 23 },
    label: { fontSize: 14, lineHeight: 20 },
    metric: { fontSize: 20, lineHeight: 26 },
  },
} as const;

/** One colour per unit on the learning path. White text is readable on every `face`. */
export const tones = [
  { face: '#1B5E43', soft: '#D8EBDD' },
  { face: '#C4265E', soft: '#FBDDE7' },
  { face: '#BD4700', soft: '#FFE3CC' },
  { face: '#1F5FA8', soft: '#D9E8F7' },
  { face: '#646300', soft: '#EFEDB9' },
];

export const easeOut = [0.23, 1, 0.32, 1] as const;
