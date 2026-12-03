import { Easing, interpolate, spring } from 'remotion';

/** Gigi 1 (narasi): halus, tanpa pantulan */
export const SLOW = { damping: 200 };
/** Gigi 2 (momentum): cepat, sedikit pantulan */
export const FAST = { damping: 18, stiffness: 220, mass: 0.7 };

export const ease = Easing.bezier(0.4, 0, 0.2, 1);

export const drift = (frame: number, dur: number, px = 18) =>
  interpolate(frame, [0, dur], [0, px], { extrapolateRight: 'clamp', easing: ease });

export const pushIn = (frame: number, dur: number, to = 1.06) =>
  interpolate(frame, [0, dur], [1, to], { extrapolateRight: 'clamp', easing: ease });

/** pop singkat: naik lalu turun kembali ke 0 */
export const bump = (frame: number, at: number, amount = 0.1, dur = 12) =>
  interpolate(frame - at, [0, dur], [amount, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

export const springIn = (frame: number, fps: number, at: number, fast = false) =>
  spring({ frame: frame - at, fps, config: fast ? FAST : SLOW, durationInFrames: fast ? 14 : 24 });

export const toFrames = (seconds: number, fps: number) => Math.round(seconds * fps);
