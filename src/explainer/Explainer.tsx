import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {
  A, Bc, C, D, CLIPS, B, END, FPS, CX, CY, words, ease, backOut, popf, lerp, clamp, rng,
  Text3D, WHITE, YEL, COLS, DARK, PURPLE,
} from './lib';
import {SCENES, SCX} from './scenes';

const W = 1920, H = 1080;
const PIP = [1405, 250, 1875, 900];

// ---------- background ----------
const r = rng(4);
const BOKEH = Array.from({length: 26}, (_, i) => ({
  x: r() * (W + 200), y: r() * (H + 200), rad: 20 + r() * 70,
  c: ['rgba(200,160,255,.10)', 'rgba(255,120,200,.10)', 'rgba(120,220,255,.10)'][i % 3],
}));
export const Background: React.FC<{t: number}> = ({t}) => {
  const ox = 100 + 60 * Math.sin(t * 0.21), oy = 100 + 40 * Math.cos(t * 0.17);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(125deg, rgb(26,16,46) 0%, rgb(62,30,110) 100%)'}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 700px 480px at 700px 520px, rgba(70,40,90,.55), transparent)'}} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,.07) 1.6px, transparent 1.8px)', backgroundSize: '48px 48px'}} />
      {BOKEH.map((b, i) => (
        <div key={i} style={{position: 'absolute', left: b.x - ox - b.rad, top: b.y - oy - b.rad, width: b.rad * 2, height: b.rad * 2,
          borderRadius: '50%', background: b.c, filter: 'blur(18px)'}} />
      ))}
    </AbsoluteFill>
  );
};

// ---------- doctor: full screen -> window ----------
const doctorRect = (t: number) => {
  const k = ease((t - 0.62) / 0.55);
  return {x0: lerp(0, PIP[0], k), y0: lerp(0, PIP[1], k), x1: lerp(W, PIP[2], k), y1: lerp(H, PIP[3], k), k};
};
const Doctor: React.FC<{t: number; i: number}> = ({t, i}) => {
  const {x0, y0, x1, y1, k} = doctorRect(t);
  const rw = x1 - x0, rh = y1 - y0;
  const chs = lerp(1080 / 1.08, 700, k), cws = (chs * rw) / rh;
  const fi = Math.min(i, CX.length - 1);
  const sx0 = clamp(CX[fi] - lerp(0.6, 0.5, k) * cws, 0, 1920 - cws);
  const sy0 = clamp(CY[fi] - lerp(0.3, 0.26, k) * chs, 0, 1080 - chs);
  const sc = rh / chs, rad = lerp(0, 44, k);
  return (
    <div style={{position: 'absolute', left: x0, top: y0, width: rw, height: rh, borderRadius: rad, overflow: 'hidden',
      boxShadow: k > 0.05 ? `0 0 0 7px rgba(200,150,235,${k}), 10px 24px 44px rgba(0,0,0,${0.55 * k})` : undefined}}>
      <OffthreadVideo src={staticFile('doctor.mp4')} muted
        style={{position: 'absolute', left: -sx0 * sc, top: -sy0 * sc, width: 1920 * sc, height: 1080 * sc, maxWidth: 'none'}} />
    </div>
  );
};
const DoctorLabel: React.FC<{t: number}> = ({t}) => {
  const {x0, y0, x1, y1, k} = doctorRect(t);
  if (k < 0.95) return null;
  const s = ease((t - 1.2) / 0.3), cxm = (x0 + x1) / 2;
  return (
    <>
      <div style={{position: 'absolute', left: cxm, top: y1 + 2, transform: 'translate(-50%,-50%)', background: PURPLE, opacity: s,
        borderRadius: 28, padding: '14px 30px', fontFamily: 'MBlack', fontSize: 28, color: WHITE, lineHeight: 1}}>STOMATOLOG</div>
      {Array.from({length: 5}, (_, j) => {
        const hh = 8 + 18 * Math.abs(Math.sin(t * 7 + j * 1.3));
        return <div key={j} style={{position: 'absolute', left: x0 + 34 + j * 14, top: y0 + 34 - hh / 2, width: 8, height: hh, borderRadius: 4,
          background: `rgba(255,255,255,${0.86 * s})`}} />;
      })}
    </>
  );
};

// ---------- top bar, badge, block chips ----------
const NAMES = ['1 · MUAMMO', '2 · SABAB', '3 · NIMA QILISH KERAK', '4 · SIZNING FIKRINGIZ'];
export const Hud: React.FC<{t: number}> = ({t}) => {
  const gap = 6, tot = W - gap * 3;
  let x = 0;
  const bars = [0, 1, 2, 3].map((k) => {
    const a = B[k], b = B[k + 1], w = (tot * (b - a)) / END, f = clamp((t - a) / (b - a));
    const el = (
      <div key={k} style={{position: 'absolute', left: x, top: 0, width: w, height: 8, background: 'rgba(255,255,255,.24)'}}>
        <div style={{width: w * f, height: 8, background: COLS[k]}} />
      </div>
    );
    x += w + gap;
    return el;
  });
  const s = ease((t - 0.62) / 0.4);
  const kk = [0, 1, 2, 3].find((k) => B[k] <= t && t < B[k + 1]);
  const s2 = kk === undefined ? 0 : popf(t - Math.max(B[kk], 0.9), 0.2);
  return (
    <>
      {bars}
      {t >= 0.62 && (
        <div style={{position: 'absolute', left: W - 40 - 430, top: 34, width: 430, height: 58, borderRadius: 29, boxSizing: 'border-box', opacity: s,
          background: 'rgba(12,8,20,.67)', border: '2px solid rgba(255,255,255,.24)', display: 'flex', alignItems: 'center', paddingLeft: 22, gap: 16}}>
          <div style={{width: 18, height: 18, borderRadius: 9, background: 'rgb(255,70,90)'}} />
          <div style={{fontSize: 26, whiteSpace: 'nowrap'}}>
            <span style={{fontFamily: 'MBlack', color: YEL}}>STOMATOLOG </span>
            <span style={{fontFamily: 'MXBold', color: WHITE}}>MASLAHATI</span>
          </div>
        </div>
      )}
      {t >= 0.62 && kk !== undefined && s2 > 0.05 && (
        <div style={{position: 'absolute', left: 60, top: 40, transform: `scale(${s2})`, transformOrigin: 'left top', background: COLS[kk],
          borderRadius: 14, padding: '10px 18px', fontFamily: 'MBlack', fontSize: 24, color: WHITE, lineHeight: 1, whiteSpace: 'nowrap'}}>{NAMES[kk]}</div>
      )}
    </>
  );
};

// ---------- word-by-word captions ----------
const KEY = new Set(["plomba", "tushdi", "og'riq", "ko'p", "insonlar", "hech", "narsa", "bo'lmadi", "kechiktirib", "bo'shliq", "ovqat", "qoldiqlari",
  "bakteriyalar", "chirishiga", "tezroq", "tekshirtiring", "qattiq", "yopishqoq", "yemang", "shunday", "kommentariyada", "yozib", "qoldiring"]);
const BOXC = ['rgb(255,210,50)', 'rgb(255,77,109)', 'rgb(46,196,241)', 'rgb(61,220,132)'];
type Grp = {a: number; b: number; g: [string, number][]};
const GROUPS: Grp[] = (() => {
  const raw: [string, [string, number][]][] = [];
  for (const f of CLIPS) {
    const ws = words(f);
    let i = 0;
    while (i < ws.length) {
      const g = [ws[i]];
      while (i + g.length < ws.length && g.length < 3 && !/[.?,!]$/.test(g[g.length - 1][0]) &&
        g.reduce((s, w) => s + w[0].length, 0) + ws[i + g.length][0].length <= 20) g.push(ws[i + g.length]);
      i += g.length;
      raw.push([f, g]);
    }
  }
  return raw.map(([f, g], k) => {
    const nxt = raw[k + 1];
    const end = nxt && nxt[0] === f ? nxt[1][0][1] : (words(f + '_end') as unknown as number) + 0.35;
    return {a: g[0][1], b: Math.min(end, B[CLIPS.indexOf(f) + 1]), g};
  });
})();
const strip = (w: string) => w.replace(/^[.,?!“”"]+|[.,?!“”"]+$/g, '');
export const Captions: React.FC<{t: number; cx?: number; y?: number; fs?: number}> = ({t, cx = SCX, y = 990, fs = 62}) => {
  if (t < 0.9) return null;
  const gi = GROUPS.findIndex((G) => G.a <= t && t < G.b);
  if (gi < 0) return null;
  const {a, b, g} = GROUPS[gi];
  const out = b - a > 0.3 ? ease((t - b + 0.07) / 0.07) : 0;
  const FS = fs;
  return (
    <div style={{position: 'absolute', left: cx, top: y - 30 * out, transform: 'translate(-50%,-50%)', display: 'flex', gap: 18, alignItems: 'center'}}>
      {g.map(([w, tw], wi) => {
        const clean = w.replace(/[.,?!]+$/, '');
        const key = KEY.has(strip(w.toLowerCase()));
        const ci = gi + wi;
        const variant = ([...clean].reduce((s, ch) => s + ch.charCodeAt(0), 0) + gi) % 3;
        const u = t - tw + 0.04;
        const nxt = Math.min(...g.map((x) => x[1]).filter((x) => x > tw), b);
        const active = tw <= t && t < nxt;
        let scl = 1, rot = 0, dy = 0, al = 0;
        if (u >= 0) {
          if (key) { const p = ease(u / 0.16); scl = 1.7 - 0.7 * p; rot = -8 * (1 - p); al = Math.min(1, u / 0.06); }
          else if (variant === 0) { const p = backOut(u / 0.22); dy = 60 * (1 - p); al = Math.min(1, u / 0.1); }
          else if (variant === 1) { scl = Math.max(backOut(u / 0.2), 0.05); al = Math.min(1, u / 0.08); }
          else { const p = backOut(u / 0.24); rot = 12 * (1 - p); dy = -70 * (1 - p); al = Math.min(1, u / 0.1); }
        }
        if (active && !key) scl *= 1.08;
        al *= 1 - out;
        const bc = BOXC[ci % 4], dark = ci % 4 === 0 || ci % 4 === 3;
        return (
          <div key={wi} style={{position: 'relative', opacity: al, transform: `translateY(${dy}px) scale(${scl}) rotate(${-rot}deg)`,
            fontFamily: 'MBlack', fontSize: FS, lineHeight: 1, whiteSpace: 'nowrap',
            ...(key
              ? {background: bc, color: dark ? DARK : WHITE, padding: '10px 12px', borderRadius: 15, boxShadow: '5px 7px 8px rgba(0,0,0,.55)'}
              : {color: WHITE, WebkitTextStroke: '7px rgb(20,12,28)', paintOrder: 'stroke fill', textShadow: '3px 5px 8px rgba(0,0,0,.8)', padding: '10px 0'})}}>
            {clean}
            {active && !key && <div style={{position: 'absolute', left: '9%', right: '9%', bottom: -2, height: 7, borderRadius: 4, background: YEL}} />}
          </div>
        );
      })}
    </div>
  );
};

// ---------- main ----------
export const Explainer: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const fade = 1 - ease((t - (END - 0.35)) / 0.35);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: fade}}>
        <Background t={t} />
        <Doctor t={t} i={frame} />
        {SCENES.map(([a, b, Sc], j) => {
          if (!(a - 0.01 <= t && t < b + 0.25)) return null;
          const al = t >= a ? Math.min(ease((t - a) / 0.3), ease((b + 0.25 - t) / 0.25)) : 0;
          if (al <= 0.01) return null;
          const dy = 30 * (1 - ease((t - a) / 0.3)) - (t > b ? 40 * (1 - ease((b + 0.25 - t) / 0.25)) : 0);
          return (
            <AbsoluteFill key={j} style={{opacity: al, transform: `translateY(${dy}px)`}}>
              <Sc t={t} a={a} b={b} />
            </AbsoluteFill>
          );
        })}
        <Hud t={t} />
        <DoctorLabel t={t} />
        {t < 0.75 && (
          <AbsoluteFill style={{opacity: 1 - ease((t - 0.55) / 0.2)}}>
            <Text3D x={W * 0.3} y={430} txt="PLOMBA" size={150} col={YEL} s={popf(t - 0.12, 0.18)} anchor="mm" depth={10} />
          </AbsoluteFill>
        )}
        <Captions t={t} />
      </AbsoluteFill>
      <Audio src={staticFile('audio.m4a')} />
    </AbsoluteFill>
  );
};
export {A, Bc, C, D};
