import React from 'react';
import { Composition } from 'remotion';
import storyData from './data/story.json';
import { Video } from './Video';
import type { Story } from './types';

const story = storyData as unknown as Story;

export const Root: React.FC = () => (
  <Composition
    id="Main"
    component={Video}
    durationInFrames={Math.ceil(story.meta.duration * story.meta.fps)}
    fps={story.meta.fps}
    width={story.meta.width}
    height={story.meta.height}
    defaultProps={{ story }}
  />
);
