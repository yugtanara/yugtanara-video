import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { ease } from '../lib/motion';
import { useMood } from '../lib/timeline';
import type { PropId } from '../types';

// Semua prop memakai koordinat lokal: titik (0,0) = tanah di tengah-bawah objek, objek tumbuh ke atas (y negatif).

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

const ClockSpin: React.FC = () => {
  const frame = useCurrentFrame();
  const { accent, figure } = useMood();
  const minute = frame * 9; // jam berputar cepat = waktu terbuang
  const hour = minute / 12;
  return (
    <g transform="translate(0 -130)">
      <circle r={98} fill={figure} opacity={0.08} />
      <circle r={96} fill="none" stroke={accent} strokeWidth={12} />
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={i} x1={0} y1={-82} x2={0} y2={-72} stroke={figure} strokeWidth={5} strokeLinecap="round" transform={`rotate(${i * 30})`} opacity={0.7} />
      ))}
      <line x1={0} y1={0} x2={0} y2={-44} stroke={figure} strokeWidth={9} strokeLinecap="round" transform={`rotate(${hour})`} />
      <line x1={0} y1={0} x2={0} y2={-70} stroke={accent} strokeWidth={6} strokeLinecap="round" transform={`rotate(${minute})`} />
      <circle r={9} fill={accent} />
    </g>
  );
};

const TRACKS: { x: number; w: number }[][] = [
  [{ x: 0, w: 120 }, { x: 140, w: 70 }, { x: 230, w: 130 }],
  [{ x: 30, w: 90 }, { x: 130, w: 150 }, { x: 300, w: 60 }],
  [{ x: 0, w: 60 }, { x: 80, w: 110 }, { x: 210, w: 40 }, { x: 270, w: 90 }],
  [{ x: 50, w: 140 }, { x: 210, w: 150 }],
];
const TIDY: { x: number; w: number }[][] = [
  [{ x: 0, w: 170 }, { x: 180, w: 180 }],
  [{ x: 0, w: 110 }, { x: 120, w: 240 }],
  [{ x: 0, w: 250 }, { x: 260, w: 100 }],
];

const Timeline: React.FC<{ tidy?: boolean }> = ({ tidy }) => {
  const frame = useCurrentFrame();
  const { accent, figure } = useMood();
  const rows = tidy ? TIDY : TRACKS;
  return (
    <g transform="translate(-180 -210)">
      <rect x={-14} y={-14} width={388} height={rows.length * 46 + 14} rx={14} fill={figure} opacity={0.1} />
      {rows.map((row, i) =>
        row.map((b, j) => {
          const p = ease(clamp01((frame - i * 6 - j * 4) / 18));
          return (
            <rect
              key={`${i}-${j}`}
              x={b.x}
              y={i * 46}
              width={b.w * p}
              height={30}
              rx={8}
              fill={(i + j) % 2 === 0 ? accent : figure}
              opacity={(i + j) % 2 === 0 ? 0.95 : 0.7}
            />
          );
        }),
      )}
      {!tidy && <line x1={170 + Math.sin(frame / 9) * 6} y1={-24} x2={170 + Math.sin(frame / 9) * 6} y2={rows.length * 46 + 10} stroke={accent} strokeWidth={4} />}
    </g>
  );
};

const Lamp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { accent, figure } = useMood();
  const pulse = 1 + Math.sin((frame / fps) * Math.PI * 2 * 0.4) * 0.12;
  return (
    <g>
      <polygon points="22,-164 98,-164 200,0 -80,0" fill={accent} opacity={0.1 * pulse} />
      <circle cx={60} cy={-150} r={190 * pulse} fill={accent} opacity={0.07} />
      <circle cx={60} cy={-150} r={130 * pulse} fill={accent} opacity={0.1} />
      <circle cx={60} cy={-150} r={80 * pulse} fill={accent} opacity={0.16} />
      <ellipse cx={0} cy={-4} rx={52} ry={8} fill={figure} />
      <line x1={0} y1={-4} x2={-10} y2={-176} stroke={figure} strokeWidth={9} strokeLinecap="round" />
      <line x1={-10} y1={-176} x2={56} y2={-206} stroke={figure} strokeWidth={9} strokeLinecap="round" />
      <polygon points="40,-216 76,-216 102,-164 14,-164" fill={figure} />
      <ellipse cx={58} cy={-162} rx={32} ry={6} fill={accent} />
    </g>
  );
};

const Window: React.FC = () => {
  const { accent, figure } = useMood();
  return (
    <g>
      <polygon points="-110,-110 110,-110 330,0 -30,0" fill={accent} opacity={0.12} />
      <rect x={-118} y={-448} width={236} height={346} rx={10} fill={figure} opacity={0.9} />
      {[0, 1].map((i) =>
        [0, 1].map((j) => (
          <rect key={`${i}${j}`} x={-102 + i * 106} y={-432 + j * 162} width={98} height={150} rx={4} fill={accent} opacity={0.3} />
        )),
      )}
      <rect x={-130} y={-104} width={260} height={12} rx={6} fill={figure} />
    </g>
  );
};

const CameraTripod: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { accent, figure } = useMood();
  const rec = Math.floor((frame / fps) * 1.5) % 2 === 0;
  return (
    <g>
      <line x1={0} y1={-150} x2={-62} y2={0} stroke={figure} strokeWidth={9} strokeLinecap="round" />
      <line x1={0} y1={-150} x2={0} y2={0} stroke={figure} strokeWidth={9} strokeLinecap="round" />
      <line x1={0} y1={-150} x2={62} y2={0} stroke={figure} strokeWidth={9} strokeLinecap="round" />
      <rect x={-52} y={-222} width={104} height={74} rx={14} fill={figure} />
      <circle cx={0} cy={-185} r={26} fill={accent} opacity={0.9} />
      <circle cx={0} cy={-185} r={12} fill={figure} />
      <circle cx={36} cy={-208} r={6} fill={accent} opacity={rec ? 1 : 0.2} />
    </g>
  );
};

const EmptyRoom: React.FC = () => {
  const { accent, figure } = useMood();
  return (
    <g>
      <polygon points="-420,-2 -120,-2 120,60 -300,60" fill={accent} opacity={0.1} />
      <line x1={-540} y1={0} x2={540} y2={0} stroke={figure} strokeWidth={4} opacity={0.25} />
    </g>
  );
};

const Calendar: React.FC = () => {
  const frame = useCurrentFrame();
  const { accent, figure } = useMood();
  const cells = Array.from({ length: 20 }, (_, k) => k);
  return (
    <g>
      <rect x={-118} y={-312} width={236} height={276} rx={16} fill={figure} opacity={0.1} stroke={figure} strokeWidth={7} />
      <rect x={-118} y={-312} width={236} height={58} rx={16} fill={accent} />
      {cells.map((k) => {
        const cx = -84 + (k % 5) * 42;
        const cy = -214 + Math.floor(k / 5) * 46;
        const p = ease(clamp01((frame - k * 4) / 8));
        return (
          <g key={k}>
            <circle cx={cx} cy={cy} r={4} fill={figure} opacity={0.5} />
            {k < 14 && (
              <g opacity={p} transform={`translate(${cx} ${cy})`}>
                <line x1={-12} y1={-12} x2={12} y2={12} stroke={accent} strokeWidth={6} strokeLinecap="round" />
                <line x1={12} y1={-12} x2={-12} y2={12} stroke={accent} strokeWidth={6} strokeLinecap="round" />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

const TANGLE_PATHS = [
  'M-170 -30 C-90 -250 30 20 100 -210 S 170 -70 180 -230',
  'M-180 -200 C-60 -40 20 -260 90 -60 S 150 -190 176 -20',
  'M-150 -120 C-30 -280 40 -10 120 -150 S 160 -250 170 -100',
  'M-176 -250 C-110 -10 0 -200 60 -30 S 150 -130 178 -260',
];

const Tangle: React.FC = () => {
  const frame = useCurrentFrame();
  const { accent, figure } = useMood();
  return (
    <g>
      {TANGLE_PATHS.map((d, i) => (
        <path
          key={i}
          d={d}
          pathLength={1}
          fill="none"
          stroke={i % 2 === 0 ? accent : figure}
          strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray={1}
          strokeDashoffset={1 - ease(clamp01((frame - i * 8) / 34))}
          opacity={i % 2 === 0 ? 0.95 : 0.6}
        />
      ))}
    </g>
  );
};

const GeoHelper: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { accent, figure } = useMood();
  const t = frame / fps;
  const y = Math.sin(t * Math.PI * 2 * 0.5) * 10;
  return (
    <g transform={`translate(0 ${y})`}>
      <ellipse cx={0} cy={-8 - y} rx={56} ry={7} fill={figure} opacity={0.15} />
      <circle cx={0} cy={-196} r={34} fill={accent} />
      <rect x={-48} y={-156} width={96} height={96} rx={28} fill={accent} opacity={0.92} />
      {[0, 1, 2].map((i) => {
        const a = t * 1.6 + (i * Math.PI * 2) / 3;
        return <circle key={i} cx={Math.cos(a) * 84} cy={-120 + Math.sin(a) * 30} r={7} fill={figure} opacity={0.7} />;
      })}
    </g>
  );
};

const Soundwave: React.FC = () => {
  const frame = useCurrentFrame();
  const { accent } = useMood();
  const bars = 11;
  return (
    <g transform="translate(0 -120)">
      {Array.from({ length: bars }).map((_, i) => {
        const h = 26 + Math.abs(Math.sin(frame / 5 + i * 0.7)) * 92 * (1 - Math.abs(i - 5) / 8);
        return <rect key={i} x={-130 + i * 24} y={-h / 2} width={13} height={h} rx={6.5} fill={accent} opacity={0.95} />;
      })}
    </g>
  );
};

const Notebook: React.FC = () => {
  const frame = useCurrentFrame();
  const { accent, figure } = useMood();
  return (
    <g>
      <rect x={-104} y={-292} width={208} height={272} rx={14} fill={figure} opacity={0.1} stroke={figure} strokeWidth={7} />
      <rect x={58} y={-292} width={26} height={62} rx={4} fill={accent} />
      {[0, 1, 2, 3, 4].map((i) => {
        const p = ease(clamp01((frame - i * 10) / 12));
        return (
          <g key={i} transform={`translate(0 ${-236 + i * 44})`}>
            <rect x={-62} y={-4} width={130} height={8} rx={4} fill={figure} opacity={0.45} />
            <path d="M-84 0 L-76 8 L-64 -8" fill="none" stroke={accent} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1} strokeDashoffset={1 - p} pathLength={1} />
          </g>
        );
      })}
    </g>
  );
};

const PathHills: React.FC = () => {
  const { figure, text } = useMood();
  return (
    <g>
      <path d="M-560 0 L-560 -330 Q-340 -470 -120 -340 T 300 -380 T 560 -320 L560 0 Z" fill={figure} opacity={0.1} />
      <path d="M-560 0 L-560 -200 Q-300 -330 -60 -200 T 340 -240 T 560 -190 L560 0 Z" fill={figure} opacity={0.17} />
      <path d="M-560 0 L-560 -90 Q-260 -190 20 -90 T 560 -110 L560 0 Z" fill={figure} opacity={0.26} />
      <path d="M0 0 C 90 -50 -90 -100 0 -150 S 40 -215 16 -240" fill="none" stroke={text} strokeWidth={34} strokeLinecap="round" opacity={0.22} />
    </g>
  );
};

const Horizon: React.FC = () => {
  const frame = useCurrentFrame();
  const { accent, figure } = useMood();
  const rise = interpolate(frame, [0, 70], [90, 0], { extrapolateRight: 'clamp', easing: ease });
  return (
    <g>
      <circle cx={0} cy={-250 + rise} r={250} fill={accent} opacity={0.12} />
      <circle cx={0} cy={-250 + rise} r={190} fill={accent} opacity={0.18} />
      <circle cx={0} cy={-250 + rise} r={140} fill={accent} />
      <path d="M-560 0 L-560 -100 Q-320 -190 -110 -110 T 280 -130 T 560 -90 L560 0 Z" fill={figure} opacity={0.35} />
      <path d="M-560 0 L-560 -50 Q-280 -110 40 -50 T 560 -60 L560 0 Z" fill={figure} opacity={0.6} />
    </g>
  );
};

export const PROPS: Record<PropId, React.FC> = {
  clock_spin: ClockSpin,
  timeline_stack: () => <Timeline />,
  timeline_tidy: () => <Timeline tidy />,
  lamp: Lamp,
  window: Window,
  camera_tripod: CameraTripod,
  empty_room: EmptyRoom,
  calendar: Calendar,
  tangle: Tangle,
  geo_helper: GeoHelper,
  soundwave: Soundwave,
  notebook: Notebook,
  path_hills: PathHills,
  horizon: Horizon,
};
