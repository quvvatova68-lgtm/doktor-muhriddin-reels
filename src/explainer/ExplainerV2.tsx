import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {END, FPS, CX, CY, ease, popf, clamp, Text3D, YEL, WHITE} from './lib';
import {ScHook, ScPeople, ScDelay, ScTooth, ScFast, ScFood, ScQuestion, ScCta, SCX} from './scenes';
import {Background, Hud, Captions} from './Explainer';

const W = 1920, H = 1080;
type SP = {t: number; a: number; b: number; alt?: boolean};
// alternating timeline: doctor full screen  <->  full-screen explainer graphic
type Seg = {s: number; e: number; kind: 'doc'; zoom: number} | {s: number; e: number; kind: 'gfx'; Sc: React.FC<SP>; a?: number};
const TOOTH_A = 9.45;
export const SEGS: Seg[] = [
  {s: 0, e: 1.6, kind: 'doc', zoom: 1.0},
  {s: 1.6, e: 3.25, kind: 'gfx', Sc: ScHook},
  {s: 3.25, e: 5.0, kind: 'gfx', Sc: ScPeople},
  {s: 5.0, e: 5.75, kind: 'doc', zoom: 1.3},
  {s: 5.75, e: 7.95, kind: 'gfx', Sc: ScDelay},
  {s: 7.95, e: 9.45, kind: 'doc', zoom: 1.0},
  {s: 9.45, e: 10.3, kind: 'gfx', Sc: ScTooth, a: TOOTH_A},
  {s: 10.3, e: 11.55, kind: 'doc', zoom: 1.3},
  {s: 11.55, e: 14.4, kind: 'gfx', Sc: ScTooth, a: TOOTH_A},
  {s: 14.4, e: 15.85, kind: 'doc', zoom: 1.0},
  {s: 15.85, e: 17.6, kind: 'gfx', Sc: ScTooth, a: TOOTH_A},
  {s: 17.6, e: 19.5, kind: 'doc', zoom: 1.3},
  {s: 19.5, e: 21.0, kind: 'gfx', Sc: ScFast},
  {s: 21.0, e: 21.6, kind: 'doc', zoom: 1.0},
  {s: 21.6, e: 24.95, kind: 'gfx', Sc: ScFood},
  {s: 24.95, e: 25.75, kind: 'doc', zoom: 1.3},
  {s: 25.75, e: 26.9, kind: 'gfx', Sc: ScQuestion},
  {s: 26.9, e: 27.9, kind: 'doc', zoom: 1.0},
  {s: 27.9, e: END + 1, kind: 'gfx', Sc: ScCta},
];

const DocShot: React.FC<{t: number; i: number; zoom: number; s: number; e: number}> = ({t, i, zoom, s, e}) => {
  const z = zoom * (1 + 0.05 * clamp((t - s) / Math.max(e - s, 0.1)));   // slow push-in
  const fi = Math.min(i, CX.length - 1);
  const chs = 1080 / z, cws = 1920 / z;
  const sx0 = clamp(CX[fi] - 0.5 * cws, 0, 1920 - cws), sy0 = clamp(CY[fi] - 0.36 * chs, 0, 1080 - chs);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
      <OffthreadVideo src={staticFile('doctor.mp4')} muted
        style={{position: 'absolute', left: -sx0 * z, top: -sy0 * z, width: 1920 * z, height: 1080 * z, maxWidth: 'none'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 55%, rgba(10,4,20,.45) 100%)'}} />
    </AbsoluteFill>
  );
};

export const ExplainerV2: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const fade = 1 - ease((t - (END - 0.35)) / 0.35);
  const TR = 0.18;
  // white flash on each switch
  const near = SEGS.slice(1).map((g) => t - g.s).filter((d) => d >= 0 && d < 0.2);
  const flash = near.length ? 0.28 * (1 - near[0] / 0.2) : 0;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: fade}}>
        {SEGS.map((g, j) => {
          if (!(g.s <= t && t < g.e + TR)) return null;
          const u = t - g.s;
          const inK = j === 0 ? 1 : ease(u / TR);
          const st: React.CSSProperties = {opacity: j === 0 ? 1 : clamp(u / 0.1), transform: `scale(${1.08 - 0.08 * inK})`};
          return (
            <AbsoluteFill key={j} style={st}>
              {g.kind === 'doc' ? (
                <DocShot t={t} i={frame} zoom={g.zoom} s={g.s} e={g.e} />
              ) : (
                <>
                  <Background t={t} />
                  <AbsoluteFill style={{transform: `translateX(${W / 2 - SCX}px) scale(1.0)`, transformOrigin: `${SCX}px 520px`}}>
                    <g.Sc t={t} a={g.a ?? g.s} b={99} alt />
                  </AbsoluteFill>
                </>
              )}
            </AbsoluteFill>
          );
        })}
        {t < 1.6 && (
          <AbsoluteFill style={{opacity: 1 - ease((t - 1.45) / 0.15)}}>
            <Text3D x={560} y={400} txt="PLOMBA" size={150} col={WHITE} s={popf(t - 0.12, 0.18)} anchor="mm" depth={10} />
            <Text3D x={560} y={560} txt="TUSHDI!" size={170} col={YEL} s={popf(t - 0.81, 0.18)} anchor="mm" depth={11} />
          </AbsoluteFill>
        )}
        <AbsoluteFill style={{background: '#fff', opacity: flash}} />
        <Hud t={t} />
        <Captions t={t} cx={W / 2} />
      </AbsoluteFill>
      <Audio src={staticFile('audio_v2.m4a')} />
    </AbsoluteFill>
  );
};
