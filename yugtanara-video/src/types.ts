import type { MoodKey } from './theme';

export type Word = {
  /** teks kata persis seperti diucapkan; "" = kata tidak jelas (tidak ditampilkan) */
  w: string;
  /** detik (timeline video, bukan timeline audio asli) */
  s: number;
  e: number;
  /** kata yang jadi "hero" (mode keyword_hero) */
  hero?: boolean;
  /** catatan untuk dicek manual */
  check?: string;
};

export type TextMode =
  | 'word_stack' // A
  | 'phrase_build' // B
  | 'keyword_hero' // C
  | 'anchored_label' // D
  | 'reflect_italic'; // E

export type PoseId = 'stand_look' | 'look_up' | 'arms_up' | 'walk' | 'sit_desk' | 'head_down';

export type PropId =
  | 'clock_spin'
  | 'timeline_stack'
  | 'timeline_tidy'
  | 'lamp'
  | 'window'
  | 'camera_tripod'
  | 'empty_room'
  | 'calendar'
  | 'tangle'
  | 'geo_helper'
  | 'soundwave'
  | 'notebook'
  | 'path_hills'
  | 'horizon';

export type SfxName = 'whoosh_soft' | 'click_soft' | 'ting_soft';

export type Placement = {
  /** px pada kanvas 1080x1920. Untuk figure/props: titik tanah (tengah-bawah) */
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
};

export type Scene = {
  id: string;
  start: number; // detik
  end: number; // detik
  mood: MoodKey;
  /** slow = gigi narasi, fast = gigi momentum (potongan keras + punch-in) */
  gear: 'slow' | 'fast';
  figure?: Placement & { pose: PoseId };
  props: (Placement & { id: PropId })[];
  textMode: TextMode;
  /** posisi vertikal teks dalam persen tinggi layar */
  textY?: number;
  /** untuk anchored_label: posisi label (px) */
  labelAt?: { x: number; y: number };
  words: Word[];
  /** detik (timeline video) tempat punch-in singkat terjadi */
  punches?: number[];
  sfx?: { t: number; name: SfxName }[];
  /** tampilkan nama akun (penutup) */
  brand?: boolean;
  note?: string;
};

export type Story = {
  meta: {
    title: string;
    fps: number;
    width: number;
    height: number;
    duration: number; // detik
    audio: string; // path relatif ke /public
    music: string;
  };
  scenes: Scene[];
};
