// 9:16 Instagram Reels cut: doctor full screen <-> full-screen explainer, hook-first, save reminders.
import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {END, FPS, CX, CY, B, COLS, ease, popf, clamp, rng, Text3D, WHITE, YEL} from './lib';
import {VHook, VPeople, VDelay, VTooth, VFast, VFood, VQuestion, VCta} from './scenesV';
import {Captions} from './Explainer';

const W = 1080, H = 1920;
type SP = {t: number; a: number; b: number};
type Seg = {s: number; e: number; kind: 'doc'; zoom: number} | {s: number; e: number; kind: 'gfx'; Sc: React.FC<SP>; a?: number};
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
  {s: 27.9, e: END + 1, kind: 'gfx', Sc: VCta},
];

const r = rng(7);
const BOKEH = Array.from({length: 30}, (_, i) => ({
  x: r() * (W + 200), y: r() * (H + 200), rad: 25 + r() * 80,
  c: ['rgba(200,160,255,.10)', 'rgba(255,120,200,.10)', 'rgba(120,220,255,.10)'][i % 3],
}));
const BgV: React.FC<{t: number}> = ({t}) => {
  const ox = 100 + 60 * Math.sin(t * 0.21), oy = 100 + 40 * Math.cos(t * 0.17);
  return (
    <AbsoluteFill style={{background: 'linear-gradient(160deg, rgb(26,16,46) 0%, rgb(62,30,110) 100%)'}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 600px 700px at 540px 760px, rgba(70,40,90,.55), transparent)'}} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,.07) 1.6px, transparent 1.8px)', backgroundSize: '48px 48px'}} />
      {BOKEH.map((b, i) => (
        <div key={i} style={{position: 'absolute', left: b.x - ox - b.rad, top: b.y - oy - b.rad, width: b.rad * 2, height: b.rad * 2,
          borderRadius: '50%', background: b.c, filter: 'blur(18px)'}} />
      ))}
    </AbsoluteFill>
  );
};

// doctor: vertical crop of the 16:9 source, centred on the face
const DocV: React.FC<{t: number; i: number; zoom: number; s: number; e: number}> = ({t, i, zoom, s, e}) => {
  const z = zoom * (1 + 0.05 * clamp((t - s) / Math.max(e - s, 0.1)));
  const fi = Math.min(i, CX.length - 1);
  const chs = 1080 / z, cws = (chs * 9) / 16, sc = H / chs;
  const sx0 = clamp(CX[fi] - 0.5 * cws, 0, 1920 - cws), sy0 = clamp(CY[fi] - 0.33 * chs, 0, 1080 - chs);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
      <OffthreadVideo src={staticFile('doctor.mp4')} muted
        style={{position: 'absolute', left: -sx0 * sc, top: -sy0 * sc, width: 1920 * sc, height: 1080 * sc, maxWidth: 'none'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(10,4,20,.35) 0%, transparent 25%, transparent 60%, rgba(10,4,20,.55) 100%)'}} />
    </AbsoluteFill>
  );
};

// mid-video save reminder (analysis: 0 saves on every reel)
const SaveSticker: React.FC<{t: number; a: number; b: number}> = ({t, a, b}) => {
  if (t < a || t > b) return null;
  const s = popf(t - a, 0.22) * (1 - ease((t - b + 0.2) / 0.2));
  const wob = Math.sin((t - a) * 6) * 2;
  return (
    <div style={{position: 'absolute', left: W / 2, top: 300, transform: `translate(-50%,-50%) scale(${s}) rotate(${wob}deg)`, background: 'rgb(150,60,220)',
      borderRadius: 60, padding: '22px 40px', display: 'flex', gap: 18, alignItems: 'center', boxShadow: '0 10px 30px rgba(0,0,0,.45)', border: '4px solid #fff'}}>
      <span style={{fontFamily: 'NEmoji', fontSize: 54}}>📌</span>
      <span style={{fontFamily: 'MBlack', fontSize: 50, color: WHITE, whiteSpace: 'nowrap'}}>SAQLAB QO'YING</span>
    </div>
  );
};

export const ReelV: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const fade = 1 - ease((t - (END - 0.35)) / 0.35);
  const TR = 0.18;
  const near = SEGS.slice(1).map((g) => t - g.s).filter((d) => d >= 0 && d < 0.2);
  const flash = near.length ? 0.28 * (1 - near[0] / 0.2) : 0;
  // hook text: fully visible on frame 0 (the cover / first impression), slight punch
  const hk = 1.06 - 0.06 * ease(t / 0.2);
  const hookOut = 1 - ease((t - 1.45) / 0.15);
  // top progress bar (4 blocks)
  let x = 0;
  const gap = 6, tot = W - gap * 3;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: fade}}>
        {SEGS.map((g, j) => {
          if (!(g.s <= t && t < g.e + TR)) return null;
          const u = t - g.s, inK = j === 0 ? 1 : ease(u / TR);
          return (
            <AbsoluteFill key={j} style={{opacity: j === 0 ? 1 : clamp(u / 0.1), transform: `scale(${1.08 - 0.08 * inK})`}}>
              {g.kind === 'doc' ? <DocV t={t} i={frame} zoom={g.zoom} s={g.s} e={g.e} /> : (
                <>
                  <BgV t={t} />
                  <g.Sc t={t} a={g.a ?? g.s} b={99} />
                </>
              )}
            </AbsoluteFill>
          );
        })}
        {t < 1.6 && (
          <AbsoluteFill style={{opacity: hookOut}}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 980, height: 520, background: 'linear-gradient(180deg, transparent, rgba(10,4,20,.6) 30%, rgba(10,4,20,.6) 70%, transparent)'}} />
            <div style={{position: 'absolute', inset: 0, transform: `scale(${hk})`, transformOrigin: '540px 1180px'}}>
              <Text3D x={540} y={1080} txt="PLOMBA TUSHDI," size={86} col={WHITE} anchor="mm" depth={8} />
              <Text3D x={540} y={1220} txt="OG'RIQ YO'Q?" size={118} col={YEL} anchor="mm" depth={11} />
            </div>
            <Text3D x={540} y={1370} txt="⚠️ OXIRIGACHA KO'RING" size={50} col={WHITE} s={popf(t - 0.5, 0.2)} anchor="mm" depth={4} />
          </AbsoluteFill>
        )}
        <SaveSticker t={t} a={14.5} b={15.8} />
        <AbsoluteFill style={{background: '#fff', opacity: flash}} />
        {[0, 1, 2, 3].map((k) => {
          const a = B[k], b = B[k + 1], w = (tot * (b - a)) / END, f = clamp((t - a) / (b - a));
          const el = (
            <div key={k} style={{position: 'absolute', left: x, top: 0, width: w, height: 10, background: 'rgba(255,255,255,.24)'}}>
              <div style={{width: w * f, height: 10, background: COLS[k]}} />
            </div>
          );
          x += w + gap;
          return el;
        })}
        {t >= 1.6 && <Captions t={t} cx={W / 2} y={1470} fs={60} />}
      </AbsoluteFill>
      <Audio src={staticFile('audio_v2.m4a')} />
    </AbsoluteFill>
  );
};
