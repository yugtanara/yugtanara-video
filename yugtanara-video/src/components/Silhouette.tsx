import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { useMood } from '../lib/timeline';
import type { PoseId } from '../types';

type Pt = [number, number];
type Pose = {
  head: Pt;
  shoulder: Pt;
  hip: Pt;
  armL: [Pt, Pt];
  armR: [Pt, Pt];
  legL: [Pt, Pt];
  legR: [Pt, Pt];
};

// viewBox 300x300, tanah di y=280, titik tengah x=150.
const STAND: Pose = {
  head: [150, 62],
  shoulder: [150, 104],
  hip: [150, 184],
  armL: [[128, 146], [124, 190]],
  armR: [[172, 146], [176, 190]],
  legL: [[141, 232], [138, 280]],
  legR: [[159, 232], [162, 280]],
};
const LOOK_UP: Pose = { ...STAND, head: [154, 58] };
const ARMS_UP: Pose = {
  ...STAND,
  head: [150, 60],
  armL: [[116, 84], [106, 42]],
  armR: [[184, 84], [194, 42]],
};
const WALK_A: Pose = {
  ...STAND,
  armL: [[136, 142], [124, 180]],
  armR: [[166, 140], [184, 172]],
  legL: [[134, 230], [114, 280]],
  legR: [[170, 226], [188, 278]],
};
const WALK_B: Pose = {
  ...STAND,
  armL: [[168, 140], [182, 176]],
  armR: [[134, 142], [122, 176]],
  legL: [[168, 226], [186, 278]],
  legR: [[134, 230], [116, 280]],
};
const SIT: Pose = {
  head: [150, 82],
  shoulder: [136, 122],
  hip: [112, 198],
  armL: [[164, 160], [214, 170]],
  armR: [[168, 164], [218, 172]],
  legL: [[182, 204], [188, 280]],
  legR: [[176, 210], [198, 280]],
};
const HEAD_DOWN: Pose = {
  head: [170, 106],
  shoulder: [148, 128],
  hip: [114, 198],
  armL: [[172, 166], [216, 172]],
  armR: [[176, 168], [220, 174]],
  legL: [[182, 204], [188, 280]],
  legR: [[176, 210], [198, 280]],
};

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lerpPt = (a: Pt, b: Pt, k: number): Pt => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const lerpPose = (a: Pose, b: Pose, k: number): Pose => ({
  head: lerpPt(a.head, b.head, k),
  shoulder: lerpPt(a.shoulder, b.shoulder, k),
  hip: lerpPt(a.hip, b.hip, k),
  armL: [lerpPt(a.armL[0], b.armL[0], k), lerpPt(a.armL[1], b.armL[1], k)],
  armR: [lerpPt(a.armR[0], b.armR[0], k), lerpPt(a.armR[1], b.armR[1], k)],
  legL: [lerpPt(a.legL[0], b.legL[0], k), lerpPt(a.legL[1], b.legL[1], k)],
  legR: [lerpPt(a.legR[0], b.legR[0], k), lerpPt(a.legR[1], b.legR[1], k)],
});

const POSES: Record<Exclude<PoseId, 'walk'>, Pose> = {
  stand_look: STAND,
  look_up: LOOK_UP,
  arms_up: ARMS_UP,
  sit_desk: SIT,
  head_down: HEAD_DOWN,
};

const limb = (a: Pt, b: Pt, c: Pt) => `M${a[0]} ${a[1]} L${b[0]} ${b[1]} L${c[0]} ${c[1]}`;

export const SEATED: PoseId[] = ['sit_desk', 'head_down'];

/**
 * Siluet tanpa wajah. Satu warna datar (token `figure` dari mood).
 * Titik tanah = (150, 280) dalam koordinat lokal; skala dan posisi diatur <g> pemanggil.
 */
export const Silhouette: React.FC<{ pose: PoseId }> = ({ pose }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { figure, accent } = useMood();
  const t = frame / fps;

  let p: Pose;
  if (pose === 'walk') p = lerpPose(WALK_A, WALK_B, 0.5 + 0.5 * Math.sin(t * Math.PI * 2 * 0.9));
  else p = POSES[pose];

  // napas halus
  const breathe = Math.sin(t * Math.PI * 2 * 0.25) * 2;
  const seated = SEATED.includes(pose);

  return (
    <g>
      {/* bayangan lantai */}
      <ellipse cx={seated ? 170 : 150} cy={282} rx={seated ? 110 : 62} ry={7} fill={figure} opacity={0.15} />

      {seated && (
        <g>
          {/* kursi */}
          <rect x={84} y={204} width={74} height={12} rx={6} fill={figure} />
          <line x1={121} y1={216} x2={121} y2={272} stroke={figure} strokeWidth={8} strokeLinecap="round" />
          <line x1={92} y1={277} x2={150} y2={277} stroke={figure} strokeWidth={8} strokeLinecap="round" />
          {/* meja */}
          <rect x={196} y={178} width={104} height={9} rx={4} fill={figure} opacity={0.75} />
          <rect x={286} y={186} width={8} height={92} rx={3} fill={figure} opacity={0.75} />
          {/* monitor */}
          <rect x={240} y={118} width={58} height={44} rx={5} fill={figure} opacity={0.9} />
          <rect x={245} y={123} width={48} height={34} rx={3} fill={accent} opacity={0.85} />
          <rect x={264} y={162} width={10} height={16} fill={figure} opacity={0.9} />
        </g>
      )}

      <g transform={`translate(0 ${breathe * 0.5})`}>
        {/* kaki */}
        <path d={limb(p.hip, p.legR[0], p.legR[1])} stroke={figure} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.9} />
        <path d={limb(p.hip, p.legL[0], p.legL[1])} stroke={figure} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        {/* badan */}
        <line x1={p.shoulder[0]} y1={p.shoulder[1]} x2={p.hip[0]} y2={p.hip[1]} stroke={figure} strokeWidth={44} strokeLinecap="round" />
        {/* leher + kepala (tanpa wajah) */}
        <line x1={p.head[0]} y1={p.head[1] + 10} x2={p.shoulder[0]} y2={p.shoulder[1]} stroke={figure} strokeWidth={13} strokeLinecap="round" />
        <circle cx={p.head[0]} cy={p.head[1] + breathe * 0.3} r={19} fill={figure} />
        {/* lengan */}
        <path d={limb(p.shoulder, p.armR[0], p.armR[1])} stroke={figure} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.9} />
        <path d={limb(p.shoulder, p.armL[0], p.armL[1])} stroke={figure} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </g>
  );
};
