import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONTS, SAFE } from '../theme';
import { springIn } from '../lib/motion';
import { useMood, type FramedScene } from '../lib/timeline';
import type { Word } from '../types';

const LEAD = 3 / 30; // kata muncul 3 frame sebelum timestamp-nya
const clean = (w: string) => w.replace(/[.,;:!]+$/, '');
const endsPhrase = (w: string) => /[.,?!]$/.test(w);

const useT = (scene: FramedScene) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return { frame, fps, t: (scene.startFrame + frame) / fps };
};

const activeIndex = (words: Word[], t: number) => {
  let idx = -1;
  for (let i = 0; i < words.length; i++) if (words[i].s - LEAD <= t) idx = i;
  return idx;
};

const phrasesOf = (words: Word[], maxWords: number) => {
  const out: number[][] = [];
  let cur: number[] = [];
  words.forEach((w, i) => {
    cur.push(i);
    if (endsPhrase(w.w) || cur.length >= maxWords) {
      out.push(cur);
      cur = [];
    }
  });
  if (cur.length) out.push(cur);
  return out;
};

const box = (yPct: number): React.CSSProperties => ({
  position: 'absolute',
  left: SAFE.side,
  right: SAFE.side,
  top: `${yPct}%`,
  transform: 'translateY(-50%)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  textAlign: 'center',
});

/** A. satu kata di tengah */
const WordStack: React.FC<{ scene: FramedScene; size?: number; yPct?: number; at?: { x: number; y: number } }> = ({ scene, size = 112, yPct = 28, at }) => {
  const { frame, fps, t } = useT(scene);
  const { text, accent } = useMood();
  const i = activeIndex(scene.words, t);
  if (i < 0) return null;
  const w = scene.words[i];
  if (!w.w || t > w.e + 0.35) return null;
  const startF = Math.round((w.s - LEAD) * fps) - scene.startFrame;
  const k = springIn(frame, fps, startF, false);
  const style: React.CSSProperties = at
    ? { position: 'absolute', left: at.x, top: at.y, transform: 'translate(-50%,-50%)', whiteSpace: 'nowrap' }
    : box(yPct);
  return (
    <div style={style}>
      <span
        style={{
          fontFamily: FONTS.display,
          fontWeight: 600,
          fontSize: size,
          lineHeight: 1.1,
          color: text,
          opacity: interpolate(k, [0, 1], [0, 1]),
          transform: `scale(${interpolate(k, [0, 1], [0.88, 1])})`,
          padding: '0 0.1em',
          backgroundImage: at ? `linear-gradient(transparent 70%, ${accent} 70% 92%, transparent 92%)` : undefined,
        }}
      >
        {clean(w.w)}
      </span>
    </div>
  );
};

/** B. 2-4 kata menumpuk, kata aktif diberi marker aksen */
const PhraseBuild: React.FC<{ scene: FramedScene; yPct?: number }> = ({ scene, yPct = 28 }) => {
  const { t } = useT(scene);
  const { text, accent } = useMood();
  const idx = activeIndex(scene.words, t);
  if (idx < 0) return null;
  const phrases = phrasesOf(scene.words, 4);
  const ph = phrases.find((p) => p.includes(idx));
  if (!ph) return null;
  const last = scene.words[ph[ph.length - 1]];
  if (t > last.e + 0.45) return null;
  const visible = ph.filter((j) => j <= idx && scene.words[j].w);
  return (
    <div style={{ ...box(yPct), flexWrap: 'wrap', gap: '10px 26px' }}>
      {visible.map((j) => {
        const active = j === idx;
        return (
          <span
            key={j}
            style={{
              fontFamily: FONTS.display,
              fontWeight: 600,
              fontSize: 92,
              lineHeight: 1.15,
              color: text,
              opacity: active ? 1 : 0.5,
              backgroundImage: active ? `linear-gradient(transparent 62%, ${accent} 62% 92%, transparent 92%)` : undefined,
              padding: '0 0.08em',
            }}
          >
            {clean(scene.words[j].w)}
          </span>
        );
      })}
    </div>
  );
};

/** C. kata kunci raksasa, blok aksen di belakang; kata lain tampil sebagai stack kecil */
const KeywordHero: React.FC<{ scene: FramedScene; yPct?: number }> = ({ scene, yPct = 32 }) => {
  const { frame, fps, t } = useT(scene);
  const { accent, heroInk } = useMood();
  // kelompokkan kata hero yang berurutan
  const groups: { s: number; e: number; label: string }[] = [];
  scene.words.forEach((w, i) => {
    if (!w.hero) return;
    const prev = scene.words[i - 1];
    if (prev?.hero && groups.length) {
      const g = groups[groups.length - 1];
      g.e = w.e;
      g.label += ' ' + clean(w.w);
    } else groups.push({ s: w.s, e: w.e, label: clean(w.w) });
  });
  const g = groups.find((x) => t >= x.s - LEAD && t < x.e + 0.9);
  if (!g) return <WordStack scene={scene} size={84} yPct={yPct - 6} />;
  const startF = Math.round((g.s - LEAD) * fps) - scene.startFrame;
  const k = springIn(frame, fps, startF, true);
  // perkiraan lebar = (jumlah huruf + padding) * 0.58 * ukuran font, harus muat di 880px
  const size = Math.min(210, Math.floor(880 / ((g.label.length + 1) * 0.58)));
  return (
    <div style={box(yPct)}>
      <span
        style={{
          fontFamily: FONTS.display,
          fontWeight: 800,
          fontSize: size,
          lineHeight: 1,
          color: heroInk,
          background: accent,
          padding: '0.1em 0.28em 0.16em',
          borderRadius: 24,
          transform: `scale(${interpolate(k, [0, 1], [0.55, 1])}) rotate(${interpolate(k, [0, 1], [-3, -1.5])}deg)`,
          opacity: Math.min(1, k * 3),
          whiteSpace: 'nowrap',
        }}
      >
        {g.label}
      </span>
    </div>
  );
};

/** E. italic reflektif, kata muncul pelan */
const ReflectItalic: React.FC<{ scene: FramedScene; yPct?: number }> = ({ scene, yPct = 26 }) => {
  const { frame, fps, t } = useT(scene);
  const { text } = useMood();
  const idx = activeIndex(scene.words, t);
  if (idx < 0) return null;
  const phrases = phrasesOf(scene.words, 6);
  const ph = phrases.find((p) => p.includes(idx));
  if (!ph) return null;
  const lastW = scene.words[ph[ph.length - 1]];
  const fadeOut = interpolate(t, [lastW.e + 0.5, lastW.e + 0.9], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  if (fadeOut <= 0) return null;
  return (
    <div style={{ ...box(yPct), flexWrap: 'wrap', gap: '10px 24px', opacity: fadeOut }}>
      {ph
        .filter((j) => j <= idx && scene.words[j].w)
        .map((j) => {
          const sf = Math.round((scene.words[j].s - LEAD) * fps) - scene.startFrame;
          return (
            <span
              key={j}
              style={{
                fontFamily: FONTS.display,
                fontStyle: 'italic',
                fontWeight: 500,
                fontSize: 88,
                lineHeight: 1.2,
                color: text,
                opacity: interpolate(frame - sf, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
              }}
            >
              {clean(scene.words[j].w)}
            </span>
          );
        })}
    </div>
  );
};

export const TextLayer: React.FC<{ scene: FramedScene }> = ({ scene }) => {
  switch (scene.textMode) {
    case 'word_stack':
      return <WordStack scene={scene} yPct={scene.textY} />;
    case 'phrase_build':
      return <PhraseBuild scene={scene} yPct={scene.textY} />;
    case 'keyword_hero':
      return <KeywordHero scene={scene} yPct={scene.textY} />;
    case 'anchored_label':
      return <WordStack scene={scene} size={78} at={scene.labelAt ?? { x: 540, y: 700 }} />;
    case 'reflect_italic':
      return <ReflectItalic scene={scene} yPct={scene.textY} />;
  }
};
