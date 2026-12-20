import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, staticFile, delayRender, continueRender} from 'remotion';

const font = new FontFace('MBlack', `url(${staticFile('Montserrat-Black.ttf')})`);
const h = delayRender('font');
font.load().then(f => { document.fonts.add(f); continueRender(h); });

export const Intro: React.FC<{title: string; sub: string}> = ({title, sub}) => {
  const f = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const words = title.split(' ');
  const subOp = interpolate(f, [30, 45], [0, 1], {extrapolateRight: 'clamp'});
  const subY = interpolate(f, [30, 45], [30, 0], {extrapolateRight: 'clamp'});
  const bar = interpolate(f, [0, 90], [0, 100]);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 30% 30%, #1f6feb, #0b1f4a 70%)', fontFamily: 'MBlack, sans-serif', justifyContent: 'center', alignItems: 'center'}}>
      {[...Array(12)].map((_, i) => (
        <div key={i} style={{position: 'absolute', left: (i * 173) % width, top: (i * 311 + f * (1 + i % 3)) % height,
          width: 40 + (i % 4) * 30, height: 40 + (i % 4) * 30, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', filter: 'blur(6px)'}} />
      ))}
      <div style={{display: 'flex', gap: 30, flexWrap: 'wrap', justifyContent: 'center'}}>
        {words.map((w, i) => {
          const s = spring({frame: f - i * 6, fps, config: {damping: 10, stiffness: 160}});
          return <span key={i} style={{fontSize: width > height ? 150 : 120, color: i === 1 ? '#ffd23f' : 'white',
            transform: `scale(${s}) rotate(${(1 - s) * -12}deg)`, display: 'inline-block', textShadow: '0 10px 30px rgba(0,0,0,.4)'}}>{w}</span>;
        })}
      </div>
      <div style={{position: 'absolute', top: '62%', fontSize: 54, color: 'white', opacity: subOp, transform: `translateY(${subY}px)`, textAlign: 'center', padding: '0 60px'}}>{sub}</div>
      <div style={{position: 'absolute', top: 0, left: 0, height: 10, width: `${bar}%`, background: '#ffd23f'}} />
    </AbsoluteFill>
  );
};
