import { createContext, useContext } from 'react';
import { interpolateColors } from 'remotion';
import { MOODS, type MoodColors, type MoodKey } from '../theme';
import type { Scene, Story } from '../types';

export type FramedScene = Scene & { startFrame: number; endFrame: number };

export const frameScenes = (story: Story): FramedScene[] => {
  const { fps, duration } = story.meta;
  const total = Math.ceil(duration * fps);
  return story.scenes.map((s, i, arr) => ({
    ...s,
    startFrame: Math.round(s.start * fps),
    endFrame: i === arr.length - 1 ? total : Math.round(s.end * fps),
  }));
};

const KEYS = ['bgTop', 'bgBottom', 'figure', 'text', 'accent', 'heroInk'] as const;

const blend = (from: MoodKey, to: MoodKey, p: number): MoodColors => {
  const out = {} as MoodColors;
  for (const k of KEYS) out[k] = interpolateColors(p, [0, 1], [MOODS[from][k], MOODS[to][k]]);
  return out;
};

/** warna mood pada frame tertentu, dengan crossfade saat pindah scene */
export const moodAt = (scenes: FramedScene[], frame: number): MoodColors => {
  let i = scenes.findIndex((s) => frame >= s.startFrame && frame < s.endFrame);
  if (i < 0) i = scenes.length - 1;
  const cur = scenes[i];
  const prev = scenes[i - 1];
  if (!prev || prev.mood === cur.mood) return { ...MOODS[cur.mood] };
  // pelan: 20 frame, hard shift (gigi cepat): 6 frame
  const len = cur.gear === 'fast' ? 6 : 20;
  const p = Math.min(1, Math.max(0, (frame - cur.startFrame) / len));
  return blend(prev.mood, cur.mood, p);
};

export const MoodContext = createContext<MoodColors>({ ...MOODS.hangat });
export const useMood = () => useContext(MoodContext);

/** target ducking musik per frame: 1 = ada ucapan, 0 = hening (dihaluskan) */
export const speechEnvelope = (story: Story): Float32Array => {
  const { fps, duration } = story.meta;
  const total = Math.ceil(duration * fps);
  const raw = new Float32Array(total);
  for (const sc of story.scenes)
    for (const w of sc.words) {
      const a = Math.max(0, Math.round((w.s - 0.1) * fps));
      const b = Math.min(total, Math.round((w.e + 0.2) * fps));
      for (let f = a; f < b; f++) raw[f] = 1;
    }
  const out = new Float32Array(total);
  const r = 8;
  for (let f = 0; f < total; f++) {
    let sum = 0;
    let n = 0;
    for (let k = -r; k <= r; k++) {
      const j = f + k;
      if (j >= 0 && j < total) {
        sum += raw[j];
        n++;
      }
    }
    out[f] = sum / n;
  }
  return out;
};
