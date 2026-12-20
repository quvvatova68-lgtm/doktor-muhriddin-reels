// v17: 9:16 Reels. Same doctor <-> explainer rhythm as v15/v16, new look:
//  - phrase captions that build word by word (script + condensed caps + one big blue key word, blur-in)
//  - hook title placed BEHIND the doctor (alpha matte), warm light-leak transitions, cut-out sticker end card
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {END, FPS, CX, CY, B, COLS, ease, backOut, popf, clamp, rng, words, CLIPS} from './lib';
import {VHook, VPeople, VDelay, VTooth, VFast, VFood, VQuestion} from './scenesV';

const W = 1080, H = 1920;
const BLUE = 'rgb(38,140,255)';
type SP = {t: number; a: number; b: number};
type Seg = {s: number; e: number; kind: 'doc'; zoom: number} | {s: number; e: number; kind: 'gfx'; Sc: React.FC<SP>; a?: number} | {s: number; e: number; kind: 'end'};
const TA = 9.45;
const SEGS: Seg[] = [
  {s: 0, e: 1.6, kind: 'doc', zoom: 1.0},
  {s: 1.6, e: 3.25, kind: 'gfx', Sc: VHook},
  {s: 3.25, e: 5.0, kind: 'gfx', Sc: VPeople},
  {s: 5.0, e: 5.75, kind: 'doc', zoom: 1.15},
  {s: 5.75, e: 7.95, kind: 'gfx', Sc: VDelay},
  {s: 7.95, e: 9.45, kind: 'doc', zoom: 1.0},
  {s: 9.45, e: 10.3, kind: 'gfx', Sc: VTooth, a: TA},
  {s: 10.3, e: 11.55, kind: 'doc', zoom: 1.15},
  {s: 11.55, e: 14.4, kind: 'gfx', Sc: VTooth, a: TA},
  {s: 14.4, e: 15.85, kind: 'doc', zoom: 1.0},
  {s: 15.85, e: 17.6, kind: 'gfx', Sc: VTooth, a: TA},
  {s: 17.6, e: 19.5, kind: 'doc', zoom: 1.15},
  {s: 19.5, e: 21.0, kind: 'gfx', Sc: VFast},
  {s: 21.0, e: 21.6, kind: 'doc', zoom: 1.0},
  {s: 21.6, e: 24.95, kind: 'gfx', Sc: VFood},
  {s: 24.95, e: 25.75, kind: 'doc', zoom: 1.15},
  {s: 25.75, e: 26.9, kind: 'gfx', Sc: VQuestion},
  {s: 26.9, e: 27.9, kind: 'doc', zoom: 1.0},
  {s: 27.9, e: END + 1, kind: 'end'},
];

// ---------------- captions (phrase builds) ----------------
const ALL: [string, number][] = CLIPS.flatMap((c) => words(c));
type St = 's' | 'b' | 'k';
// each phrase: lines of [style, first word index, last word index]
const PH: [St, number, number][][] = [
  [['s', 2, 2], ['k', 3, 3], ['b', 4, 4]],
  [['s', 5, 6], ['b', 7, 8]],
  [['s', 9, 10], ['k', 11, 11], ['s', 12, 13]],
  [['b', 14, 14], ['k', 15, 15], ['s', 16, 16]],
  [['s', 17, 17], ['b', 18, 19]],
  [['k', 20, 20], ['s', 21, 22]],
  [['s', 23, 23], ['b', 24, 25]],
  [['s', 26, 26], ['k', 27, 27]],
  [['s', 28, 29], ['b', 30, 30]],
  [['s', 31, 31], ['k', 32, 32], ['s', 33, 34]],
  [['s', 35, 36], ['b', 37, 38]],
  [['k', 39, 39], ['s', 40, 40]],
  [['s', 41, 41], ['b', 42, 42]],
  [['s', 43, 43], ['k', 44, 44]],
  [['s', 45, 45], ['k', 46, 46]],
  [['s', 47, 48], ['b', 49, 50], ['s', 51, 51]],
  [['s', 52, 52], ['k', 53, 53], ['s', 54, 55]],
];
const SZ: Record<St, number> = {s: 64, b: 100, k: 150};
const LH: Record<St, number> = {s: 76, b: 96, k: 140};
const clean = (w: string, st: St) => {
  const c = st === 's' ? w.replace(/[.,]+$/, '').toLowerCase().replace(/'/g, '\u200A\u2019\u200A') : w.replace(/[.,]+$/, '').toUpperCase();
  return c;
};
const KEYW = new Set([45 + 1]); // "YEMANG" gets the warning colour
const T0 = 1.58;
const PhraseCaptions: React.FC<{t: number; y: number}> = ({t, y}) => {
  const starts = PH.map((p) => Math.max(ALL[p[0][1]][1] - 0.05, T0));
  const pi = starts.findIndex((s, i) => s <= t && t < (starts[i + 1] ?? END + 1));
  if (pi < 0) return null;
  const P = PH[pi];
  const pEnd = starts[pi + 1] ?? END + 1;
  const out = ease((t - (pEnd - 0.1)) / 0.1);
  // lines grow the stack; the stack stays centred on y
  const lines = P.map(([st, i0, i1]) => {
    const ls = Math.max(ALL[i0][1] - 0.05, T0);
    const g = ease((t - ls) / 0.22);
    return {st, i0, i1, ls, g, h: LH[st] * g};
  });
  const tot = lines.reduce((s, l) => s + l.h, 0);
  let yy = y - tot / 2;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: 1 - out, filter: out > 0 ? `blur(${10 * out}px)` : undefined}}>
      {lines.map((L, li) => {
        const cy = yy + L.h / 2;
        yy += L.h;
        if (t < L.ls) return null;
        const idx = Array.from({length: L.i1 - L.i0 + 1}, (_, k) => L.i0 + k);
        return (
          <div key={li} style={{position: 'absolute', left: 0, right: 0, top: cy, transform: 'translateY(-50%)', display: 'flex', justifyContent: 'center',
            gap: L.st === 's' ? 16 : 22, alignItems: 'baseline'}}>
            {idx.map((wi) => {
              const [w, tw] = ALL[wi];
              const u = t - Math.max(tw - 0.06, T0);
              if (u < 0) return <span key={wi} style={{opacity: 0, fontFamily: L.st === 's' ? 'Script' : 'Bebas', fontSize: SZ[L.st]}}>{clean(w, L.st)}</span>;
              const k = ease(u / 0.22);
              const col = L.st === 'k' ? (KEYW.has(wi) ? 'rgb(255,70,90)' : BLUE) : '#fff';
              return (
                <span key={wi} style={{fontFamily: L.st === 's' ? 'Script' : 'Bebas', fontKerning: 'none', fontSize: SZ[L.st], lineHeight: 1, color: col, whiteSpace: 'nowrap',
                  opacity: clamp(u / 0.12), filter: `blur(${14 * (1 - k)}px)`, transform: `scale(${1.18 - 0.18 * k})`, display: 'inline-block',
                  letterSpacing: L.st === 's' ? 0 : 1,
                  textShadow: L.st === 'k' ? '0 6px 22px rgba(0,0,0,.55), 0 0 2px rgba(0,0,0,.4)' : '0 3px 14px rgba(0,0,0,.75), 0 0 3px rgba(0,0,0,.5)'}}>
                  {clean(w, L.st)}
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

// ---------------- backgrounds ----------------
const r = rng(11);
const DUST = Array.from({length: 26}, () => ({x: r() * W, y: r() * H, rad: 2 + r() * 4, sp: 8 + r() * 20}));
const BgDark: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse 900px 1200px at 540px 800px, rgb(38,36,44) 0%, rgb(14,13,17) 70%, rgb(6,6,8) 100%)'}}>
    {DUST.map((d, i) => (
      <div key={i} style={{position: 'absolute', left: d.x, top: (d.y - t * d.sp + H) % H, width: d.rad, height: d.rad, borderRadius: '50%',
        background: 'rgba(255,230,200,.18)', filter: 'blur(1px)'}} />
    ))}
  </AbsoluteFill>
);

// ---------------- doctor ----------------
const docBox = (t: number, i: number, zoom: number, s: number, e: number) => {
  const z = zoom * (1 + 0.05 * clamp((t - s) / Math.max(e - s, 0.1)));
  const fi = Math.min(i, CX.length - 1);
  const chs = 1080 / z, cws = (chs * 9) / 16, sc = H / chs;
  const sx0 = clamp(CX[fi] - 0.5 * cws, 0, 1920 - cws), sy0 = clamp(CY[fi] - 0.33 * chs, 0, 1080 - chs);
  return {position: 'absolute' as const, left: -sx0 * sc, top: -sy0 * sc, width: 1920 * sc, height: 1080 * sc, maxWidth: 'none'};
};
const DocV: React.FC<{t: number; i: number; zoom: number; s: number; e: number}> = (p) => (
  <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
    <OffthreadVideo src={staticFile('doctor.mp4')} muted style={docBox(p.t, p.i, p.zoom, p.s, p.e)} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,.25) 0%, transparent 22%, transparent 55%, rgba(0,0,0,.6) 100%)'}} />
  </AbsoluteFill>
);

// hook: title sits between the room and the doctor
const Hook: React.FC<{t: number; i: number}> = ({t, i}) => {
  const k = ease(t / 0.35);
  const out = ease((t - 1.45) / 0.15);
  const u2 = t - 0.55;
  return (
    <AbsoluteFill style={{overflow: 'hidden', opacity: 1 - out, background: '#000'}}>
      <OffthreadVideo src={staticFile('doctor.mp4')} muted style={docBox(t, i, 1.0, 0, 1.6)} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(255,255,255,.28) 0%, rgba(255,255,255,.12) 35%, transparent 50%, rgba(0,0,0,.25) 100%)'}} />
      <div style={{position: 'absolute', inset: 0, transform: `scale(${1.04 - 0.04 * k})`, transformOrigin: '540px 640px'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 95, textAlign: 'center', fontFamily: 'Bebas', fontSize: 230, lineHeight: 1,
          color: 'rgb(18,18,24)', letterSpacing: 6, textShadow: '0 0 24px rgba(255,255,255,.95), 0 0 50px rgba(255,255,255,.7)'}}>PLOMBA</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 290, textAlign: 'center', fontFamily: 'Bebas', fontSize: 300, lineHeight: 1,
          letterSpacing: 6, color: BLUE, transform: `translateY(${-18 * (1 - k)}px)`, textShadow: '0 14px 30px rgba(20,60,140,.35)'}}>TUSHDI</div>
      </div>
      {/* the doctor again, matte only: covers the title */}
      <OffthreadVideo src={staticFile('doctor_alpha.webm')} transparent muted style={docBox(t, i, 1.0, 0, 1.6)} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1190, textAlign: 'center', fontFamily: 'Bebas', fontSize: 170, lineHeight: 1, color: '#fff',
        letterSpacing: 2, textShadow: '0 8px 30px rgba(0,0,0,.75)', transform: `scale(${1.06 - 0.06 * k})`}}>
        OG'RIQ <span style={{fontFamily: 'Script', fontSize: 140, letterSpacing: 0, fontKerning: 'none'}}>yo{'\u200A\u2019\u200A'}q</span>?
      </div>
      <div style={{position: 'absolute', left: W / 2, top: 1640, transform: `translate(-50%,-50%) scale(${popf(u2, 0.2)})`,
        background: 'rgba(255,255,255,.95)', borderRadius: 50, padding: '16px 34px', display: 'flex', gap: 14, alignItems: 'center',
        boxShadow: '0 10px 30px rgba(0,0,0,.4)'}}>
        <span style={{fontFamily: 'NEmoji', fontSize: 44}}>⚠️</span>
        <span style={{fontFamily: 'Bebas', fontSize: 58, color: 'rgb(20,20,24)', letterSpacing: 1, whiteSpace: 'nowrap'}}>OXIRIGACHA KO'RING</span>
      </div>
    </AbsoluteFill>
  );
};

// end card: paper background, cut-out sticker of the doctor, handwritten label + arrow
const EndCard: React.FC<{t: number; a: number}> = ({t, a}) => {
  const u = t - a;
  const s = backOut(u / 0.4);
  const tl = ease((u - 0.15) / 0.3);
  const arrow = ease((u - 0.35) / 0.35);
  const pill = popf(u - 0.5, 0.22);
  const full = "Bepul ko'rik — Direct'ga yozing";
  const n = Math.floor(full.length * clamp((u - 0.6) / 0.55));
  const wob = Math.sin(u * 2.2) * 1.2;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 900px 1300px at 540px 700px, rgb(246,196,82) 0%, rgb(226,160,50) 75%, rgb(196,128,36) 100%)'}}>
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(120,70,10,.10) 1.2px, transparent 1.6px)', backgroundSize: '9px 9px', opacity: 0.7}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 500px 300px at 300px 1500px, rgba(255,255,255,.12), transparent)'}} />
      <div style={{position: 'absolute', left: 80, top: 170, fontFamily: 'Hand', fontSize: 150, lineHeight: 0.9, color: '#fff', opacity: tl,
        transform: `translateY(${30 * (1 - tl)}px) rotate(-4deg)`, WebkitTextStroke: '12px rgb(150,88,12)', paintOrder: 'stroke fill', textShadow: '0 8px 0 rgba(120,70,8,.35)'}}>
        Doktor<br />Muhriddin
      </div>
      <div style={{position: 'absolute', left: 640, top: 210, width: 400, fontFamily: 'Hand', fontSize: 50, lineHeight: 1.05, color: 'rgb(80,44,4)', fontWeight: 700, opacity: tl,
        transform: 'rotate(-4deg)'}}>
        stomatolog,<br />Buxoro 🦷
      </div>
      <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
        <path d="M 130 450 C 40 700, 60 1000, 330 1090" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round"
          strokeDasharray={820} strokeDashoffset={820 * (1 - arrow)} />
        {arrow > 0.95 && <path d="M 274 1100 L 332 1092 L 300 1044" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      </svg>
      <Img src={staticFile('doc_sticker2.png')} style={{position: 'absolute', left: W / 2 + 30, top: H, width: 820,
        transform: `translate(-50%,-100%) translateY(${(1 - s) * 500}px) rotate(${wob}deg)`, transformOrigin: '50% 100%',
        filter: 'drop-shadow(7px 0 0 #fff) drop-shadow(-7px 0 0 #fff) drop-shadow(0 7px 0 #fff) drop-shadow(0 -7px 0 #fff) drop-shadow(0 18px 26px rgba(90,50,0,.45))'}} />
      {u > 0.5 && (
        <div style={{position: 'absolute', left: 200, top: 878, transform: `scale(${pill}) rotate(-2deg)`, transformOrigin: 'left center', background: '#fff', borderRadius: 26,
          padding: '16px 30px 18px', boxShadow: '0 12px 30px rgba(0,0,0,.35)'}}>
          <div style={{fontFamily: 'MXBold', fontSize: 24, color: 'rgb(140,140,150)'}}>doktor_muhriddin</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, minHeight: 50}}>
            <span style={{fontFamily: 'NEmoji', fontSize: 38}}>📩</span>
            <span style={{fontFamily: 'MXBold', fontSize: 38, color: 'rgb(20,20,24)', whiteSpace: 'pre'}}>{full.slice(0, n) + (Math.floor(t * 3) % 2 ? '|' : ' ')}</span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// mid-video save reminder
const SaveSticker: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a || t > b) return null;
  const s = popf(t - a, 0.22) * (1 - ease((t - b + 0.2) / 0.2));
  return (
    <div style={{position: 'absolute', left: W / 2, top: 290, transform: `translate(-50%,-50%) scale(${s}) rotate(-3deg)`, background: '#fff',
      borderRadius: 20, padding: '14px 34px', display: 'flex', gap: 16, alignItems: 'center', boxShadow: '0 10px 30px rgba(0,0,0,.45)'}}>
      <span style={{fontFamily: 'NEmoji', fontSize: 50}}>📌</span>
      <span style={{fontFamily: 'Bebas', fontSize: 70, color: 'rgb(20,20,24)', letterSpacing: 1, whiteSpace: 'nowrap'}}>SAQLAB QO'YING</span>
    </div>
  );
};

// warm light-leak sweep over each cut
const LightLeak: React.FC<{u: number; dir: number}> = ({u, dir}) => {
  if (u < 0 || u > 0.45) return null;
  const p = u / 0.45;
  const x = dir > 0 ? -500 + 2100 * p : 1580 - 2100 * p;
  const al = Math.sin(Math.PI * p);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: x - 450, top: -200, width: 900, height: H + 400, transform: 'rotate(12deg)',
        background: 'linear-gradient(90deg, transparent, rgba(255,214,160,.55) 35%, rgba(255,250,240,.95) 50%, rgba(255,200,140,.55) 65%, transparent)',
        opacity: al, mixBlendMode: 'screen', filter: 'blur(30px)'}} />
      <AbsoluteFill style={{background: 'rgba(255,236,210,1)', opacity: 0.35 * al, mixBlendMode: 'screen'}} />
    </AbsoluteFill>
  );
};

export const ReelV3: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const fade = 1 - ease((t - (END - 0.35)) / 0.35);
  const TR = 0.2;
  const cuts = SEGS.slice(1).map((g) => g.s);
  const tot = W - 3 * 6;
  let x = 0;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: fade}}>
        {SEGS.map((g, j) => {
          if (!(g.s <= t && t < g.e + TR)) return null;
          const u = t - g.s, inK = j === 0 ? 1 : ease(u / TR);
          return (
            <AbsoluteFill key={j} style={{opacity: j === 0 ? 1 : clamp(u / 0.12), transform: `scale(${1.06 - 0.06 * inK})`}}>
              {g.kind === 'doc' ? (
                j === 0 ? <Hook t={t} i={frame} /> : <DocV t={t} i={frame} zoom={g.zoom} s={g.s} e={g.e} />
              ) : g.kind === 'end' ? (
                <EndCard t={t} a={g.s} />
              ) : (
                <>
                  <BgDark t={t} />
                  <div style={{position: 'absolute', inset: 0, transform: 'scale(0.84)', transformOrigin: '540px 170px'}}>
                    <g.Sc t={t} a={g.a ?? g.s} b={99} />
                  </div>
                </>
              )}
            </AbsoluteFill>
          );
        })}
        {/* the hook's first segment: doctor plate underneath the title */}
        <SaveSticker t={t} a={14.5} b={15.8} />
        {cuts.map((c, k) => <LightLeak key={k} u={t - c + 0.12} dir={k % 2 ? -1 : 1} />)}
        {[0, 1, 2, 3].map((k) => {
          const a = B[k], b = B[k + 1], w = (tot * (b - a)) / END, f = clamp((t - a) / (b - a));
          const el = (
            <div key={k} style={{position: 'absolute', left: x, top: 0, width: w, height: 9, background: 'rgba(255,255,255,.22)'}}>
              <div style={{width: w * f, height: 9, background: COLS[k]}} />
            </div>
          );
          x += w + 6;
          return el;
        })}
        <PhraseCaptions t={t} y={1390 - 680 * ease((t - 27.9) / 0.3)} />
      </AbsoluteFill>
      <Audio src={staticFile('audio_v5.m4a')} />
    </AbsoluteFill>
  );
};
