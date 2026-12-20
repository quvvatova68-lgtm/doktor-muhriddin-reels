import React from 'react';
import {continueRender, delayRender, staticFile} from 'remotion';
import data from '../data.json';

// ---------- fonts ----------
const fonts: [string, string, string][] = [
  ['MBlack', 'Montserrat-Black.ttf', '900'],
  ['MXBold', 'Montserrat-ExtraBold.ttf', '800'],
  ['NEmoji', 'NotoColorEmoji.ttf', '400'],
  ['Bebas', 'BebasNeue-Regular.ttf', '400'],
  ['Script', 'MarckScript-Regular.ttf', '400'],
  ['Hand', 'Caveat.ttf', '700'],
];
if (typeof document !== 'undefined') {
  const h = delayRender('fonts');
  Promise.all(fonts.map(([n, f]) => new FontFace(n, `url(${staticFile(f)})`).load().then((ff) => document.fonts.add(ff))))
    .then(() => continueRender(h));
}

// ---------- timing data ----------
export const FPS = 30;
export const END = 29.4;
export const CTA_T = 26.3;
type W = [string, number];
const WD = data.words as unknown as Record<string, W[] | number>;
export const A = 'aac548b2', Bc = 'fe09c8ee', C = 'f864ca1e', D = '29a28d50';
export const CLIPS = [A, Bc, C, D];
export const words = (f: string) => WD[f] as W[];
export const wt = (f: string, i: number) => words(f)[i][1];
export const B = [...data.segs.map((s) => s[3] as number), END];
export const T_B0 = data.T_B0 as number;
export const CX = data.cx as number[];
export const CY = data.cy as number[];

// ---------- colours ----------
export const WHITE = '#fff';
export const YEL = 'rgb(255,210,50)';
export const RED = 'rgb(240,70,90)';
export const GREEN = 'rgb(61,220,132)';
export const CYAN = 'rgb(46,196,241)';
export const ORANGE = 'rgb(255,159,28)';
export const DARK = 'rgb(24,14,34)';
export const PURPLE = 'rgb(150,60,220)';
export const COLS = ['rgb(255,77,109)', 'rgb(255,159,28)', 'rgb(46,196,241)', 'rgb(61,220,132)'];
export const SIDE = 'rgb(28,18,40)';

// ---------- easing ----------
export const clamp = (x: number, a = 0, b = 1) => Math.min(Math.max(x, a), b);
export const ease = (x: number) => 1 - (1 - clamp(x)) ** 3;
export const backOut = (x: number) => {
  x = clamp(x);
  const c1 = 2.2;
  return 1 + (c1 + 1) * (x - 1) ** 3 + c1 * (x - 1) ** 2;
};
export const popf = (u: number, dur = 0.22) => {
  if (u < 0) return 0;
  if (u < dur) return ease(u / dur);
  return 1 + 0.12 * Math.exp(-(u - dur) * 9) * Math.cos((u - dur) * 22);
};
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// ---------- primitives ----------
const shadow3d = (depth: number) =>
  Array.from({length: depth}, (_, i) => `${i + 1}px ${i + 1}px 0 ${SIDE}`).join(',');

type Anchor = 'la' | 'ma' | 'mm';
const anchorTf = (an: Anchor) => (an === 'la' ? 'translate(0,0)' : an === 'ma' ? 'translate(-50%,0)' : 'translate(-50%,-50%)');
const anchorOrigin = (an: Anchor) => (an === 'la' ? 'left top' : an === 'ma' ? 'center top' : 'center center');

export const Text3D: React.FC<{x: number; y: number; txt: string; size: number; col: string; s?: number; anchor?: Anchor; depth?: number}> = ({
  x, y, txt, size, col, s = 1, anchor = 'la', depth = 7,
}) => {
  if (s <= 0.05) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `${anchorTf(anchor)} scale(${s})`, transformOrigin: anchorOrigin(anchor),
      fontFamily: 'MBlack', fontSize: size, lineHeight: 1, color: col, whiteSpace: 'nowrap',
      WebkitTextStroke: `6px ${SIDE}`, paintOrder: 'stroke fill', textShadow: shadow3d(depth)}}>{txt}</div>
  );
};
// title(): pops in with an overshoot at time u
export const Title: React.FC<{x: number; y: number; txt: string; size: number; col: string; u: number; anchor?: Anchor; depth?: number}> = (p) => (
  <Text3D {...p} s={popf(p.u, 0.22)} />
);

export const Txt: React.FC<{x: number; y: number; txt: string; size: number; col: string; anchor?: Anchor; font?: string; op?: number}> = ({
  x, y, txt, size, col, anchor = 'mm', font = 'MBlack', op = 1,
}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: anchorTf(anchor), fontFamily: font, fontSize: size, lineHeight: 1.1,
    color: col, whiteSpace: 'pre', textAlign: 'center', opacity: op}}>{txt}</div>
);

export const Emoji: React.FC<{e: string; x: number; y: number; size: number; u: number; phase?: number}> = ({e, x, y, size, u, phase = 0}) => {
  const s = popf(u, 0.2);
  if (s <= 0.03) return null;
  const rot = -7 * Math.sin(u * 2.6 + phase);
  const dy = 10 * Math.sin(u * 2.2 + phase);
  return (
    <div style={{position: 'absolute', left: x, top: y + dy, transform: `translate(-50%,-50%) scale(${s}) rotate(${rot}deg)`,
      fontFamily: 'NEmoji', fontSize: size * 0.86, lineHeight: 1, filter: 'drop-shadow(6px 10px 6px rgba(0,0,0,.45))'}}>{e}</div>
  );
};

export const Chip: React.FC<{x: number; y: number; txt: string; col: string; size?: number; u: number; center?: boolean}> = ({
  x, y, txt, col, size = 30, u, center,
}) => {
  const s = clamp(ease(u / 0.25));
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: center ? 'translate(-50%,0)' : undefined}}>
      <div style={{background: col, borderRadius: 999, padding: `13px 22px`, fontFamily: 'MBlack', fontSize: size, lineHeight: 1,
        color: s > 0.6 ? WHITE : 'transparent', whiteSpace: 'nowrap', clipPath: `inset(0 ${(1 - s) * 100}% 0 0 round 999px)`}}>{txt}</div>
    </div>
  );
};

// seeded rng for deterministic decoration
export const rng = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};
