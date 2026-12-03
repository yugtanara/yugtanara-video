import React, { useMemo } from 'react';
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { Grain } from './components/Grain';
import { SceneView } from './components/SceneView';
import { frameScenes, MoodContext, moodAt, speechEnvelope } from './lib/timeline';
import type { Story } from './types';

export const Video: React.FC<{ story: Story }> = ({ story }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const scenes = useMemo(() => frameScenes(story), [story]);
  const env = useMemo(() => speechEnvelope(story), [story]);
  const colors = moodAt(scenes, frame);

  const musicVolume = (f: number) => {
    const duck = env[Math.min(Math.max(f, 0), env.length - 1)] ?? 0;
    const base = interpolate(duck, [0, 1], [0.12, 0.07]);
    const fadeIn = interpolate(f, [0, 30], [0, 1], { extrapolateRight: 'clamp' });
    const fadeOut = interpolate(f, [durationInFrames - 45, durationInFrames], [1, 0], { extrapolateLeft: 'clamp' });
    return base * fadeIn * fadeOut;
  };

  return (
    <MoodContext.Provider value={colors}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${colors.bgTop} 0%, ${colors.bgBottom} 100%)` }}>
        {scenes.map((s, i) => {
          const next = scenes[i + 1];
          const overlap = next && next.gear === 'slow' ? 8 : 0;
          return (
            <Sequence key={s.id} from={s.startFrame} durationInFrames={s.endFrame - s.startFrame + overlap} name={s.id}>
              <SceneView scene={s} fadeIn={s.gear === 'slow' && i > 0 ? 10 : 0} fadeOut={overlap} />
            </Sequence>
          );
        })}
        <Grain />
      </AbsoluteFill>

      <Audio src={staticFile(story.meta.audio)} />
      <Audio src={staticFile(story.meta.music)} volume={musicVolume} />
      {scenes.flatMap((s) =>
        (s.sfx ?? []).map((x, i) => (
          <Sequence key={`${s.id}-sfx-${i}`} from={Math.max(0, s.startFrame + Math.round(x.t * fps) - 2)} durationInFrames={Math.round(2.5 * fps)}>
            <Audio src={staticFile(`audio/sfx/${x.name}.mp3`)} volume={0.35} />
          </Sequence>
        )),
      )}
    </MoodContext.Provider>
  );
};
