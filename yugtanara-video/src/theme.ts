import { loadFont as loadFraunces } from '@remotion/google-fonts/Fraunces';
import { loadFont as loadLora } from '@remotion/google-fonts/Lora';

/**
 * SATU-SATUNYA sumber warna & font. Jangan menambah warna di luar file ini.
 * (lihat SKILL.md bagian 5)
 */
export const PALETTE = {
  cream: '#F5EBDD',
  sand: '#E8D5B5',
  terracotta: '#C65D3B',
  mustard: '#E1A730',
  sage: '#8DA580',
  navy: '#24324D',
  deepNavy: '#151F36',
} as const;

export const MOODS = {
  hangat: { bgTop: '#F5EBDD', bgBottom: '#E8D5B5', figure: '#24324D', text: '#24324D', accent: '#C65D3B', heroInk: '#F5EBDD' },
  tekanan: { bgTop: '#24324D', bgBottom: '#151F36', figure: '#E8D5B5', text: '#F5EBDD', accent: '#E4694A', heroInk: '#151F36' },
  sepi: { bgTop: '#3B4A66', bgBottom: '#2A3752', figure: '#CFC3AE', text: '#F5EBDD', accent: '#8DA580', heroInk: '#151F36' },
  harapan: { bgTop: '#F2C25B', bgBottom: '#E1A730', figure: '#24324D', text: '#24324D', accent: '#C65D3B', heroInk: '#F5EBDD' },
  tenang: { bgTop: '#A9BC9C', bgBottom: '#8DA580', figure: '#24324D', text: '#1B2640', accent: '#F5EBDD', heroInk: '#1B2640' },
  semangat: { bgTop: '#B54E2F', bgBottom: '#8F3A22', figure: '#F5EBDD', text: '#F5EBDD', accent: '#E1A730', heroInk: '#151F36' },
} as const;

export type MoodKey = keyof typeof MOODS;
export type MoodColors = { -readonly [K in keyof (typeof MOODS)['hangat']]: string };

const fr = loadFraunces('normal', { weights: ['600', '800'], subsets: ['latin'] });
loadFraunces('italic', { weights: ['500'], subsets: ['latin'] });
const lo = loadLora('normal', { weights: ['500'], subsets: ['latin'] });

export const FONTS = {
  display: fr.fontFamily, // Fraunces: judul, kata kunci, teks utama
  body: lo.fontFamily, // Lora: kalimat kecil / sekunder
} as const;

/** area aman (px) pada 1080x1920 */
export const SAFE = { top: 220, bottom: 380, side: 64 } as const;
