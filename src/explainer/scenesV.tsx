// Portrait (1080x1920) versions of the explainer scenes. Safe area: x 60..1000, y 200..1500.
import React from 'react';
import {
  A, Bc, C, D, T_B0, wt, ease, backOut, clamp,
  Title, Txt, Emoji, Chip, WHITE, YEL, RED, GREEN, CYAN, ORANGE, DARK, PURPLE,
} from './lib';
import {BigTooth} from './scenes';

type SP = {t: number; a: number; b: number};
const CXV = 540;
const Abs: React.FC<{children: React.ReactNode}> = ({children}) => <div style={{position: 'absolute', inset: 0}}>{children}</div>;
const rgba = (rgb: string, al: number) => rgb.replace('rgb(', 'rgba(').replace(')', `,${al})`);

// ---------- hook ----------
export const VHook: React.FC<SP> = ({t, a}) => {
  const k = ease((t - a) / 0.4);
  const gx = 790, gy = 1060, R = 175;
  const cols = ['rgb(61,220,132)', 'rgb(180,230,80)', 'rgb(255,210,50)', 'rgb(255,159,28)', 'rgb(240,70,90)'];
  const u2 = t - wt(A, 2), s = ease(u2 / 0.3);
  const angDeg = 180 + 12 + 4 * Math.sin(u2 * 9) + (t >= wt(A, 4) ? 60 * (1 - ease((t - wt(A, 4)) / 0.4)) : 60 * s);
  const ang = (angDeg * Math.PI) / 180;
  const arc = (a0: number, a1: number) => {
    const r = R - 18, p = (d: number) => [gx + r * Math.cos((d * Math.PI) / 180), gy + r * Math.sin((d * Math.PI) / 180)];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return `M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`;
  };
  return (
    <Abs>
      <Title x={CXV} y={230} txt="PLOMBA" size={110} col={WHITE} u={t - a + 0.3} anchor="ma" />
      <Title x={CXV} y={360} txt="TUSHDI!" size={150} col={YEL} u={t - a + 0.2} anchor="ma" depth={10} />
      <BigTooth src="tooth_hook.mp4" from={0} x={70 - 400 * (1 - k)} y={600} w={430} alpha={k} />
      {t >= wt(A, 2) && (
        <>
          <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: s}}>
            {cols.map((c, j) => <path key={j} d={arc(180 + j * 36 + 1, 180 + j * 36 + 35)} stroke={c} strokeWidth={42} fill="none" />)}
            <line x1={gx} y1={gy} x2={gx + (R - 26) * Math.cos(ang)} y2={gy + (R - 26) * Math.sin(ang)} stroke="#fff" strokeWidth={9} strokeLinecap="round" />
            <circle cx={gx} cy={gy} r={15} fill="#fff" />
          </svg>
          <Txt x={gx} y={gy - R - 50} txt="OG'RIQ" size={42} col={WHITE} op={s} />
          {t >= wt(A, 4) && <Title x={gx} y={gy + 20} txt="YO'Q" size={74} col={GREEN} u={t - wt(A, 4)} anchor="ma" />}
          {t >= wt(A, 4) && <Emoji e="😌" x={gx + 165} y={gy - 250} size={110} u={t - wt(A, 4) - 0.1} />}
        </>
      )}
    </Abs>
  );
};

// ---------- people ----------
const PCOLS = ['rgb(255,77,109)', 'rgb(46,196,241)', 'rgb(255,210,50)', 'rgb(61,220,132)', 'rgb(180,120,255)', 'rgb(255,159,28)', 'rgb(46,196,241)'];
export const VPeople: React.FC<SP> = ({t, a}) => {
  const t0 = wt(A, 7), tb = wt(A, 9) - 0.1;
  const ub = t - tb, sb = backOut(ub / 0.3);
  const full = '“Hech narsa\nbo\'lmadi...”';
  const n = Math.floor(full.length * clamp((t - wt(A, 9)) / 0.9));
  const bx = 110, by = 420, bw = 860, bh = 250;
  return (
    <Abs>
      <Chip x={CXV} y={260} txt="KO'PCHILIK O'YLAYDI" col={ORANGE} size={40} u={t - a} center />
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {t >= tb && (
          <g opacity={clamp(ub / 0.1) * 0.98} fill="#fff">
            <rect x={bx} y={by} width={bw * sb} height={bh * sb} rx={44} />
            <circle cx={bx + 110} cy={by + bh + 30} r={20} />
            <circle cx={bx + 75} cy={by + bh + 70} r={12} />
          </g>
        )}
        {PCOLS.map((c, j) => {
          const u = t - (t0 + 0.09 * j);
          const s = u > 0 ? 1.6 * backOut(u / 0.3) : 0;
          if (s < 0.02) return null;
          const row = j < 4 ? 0 : 1, col = j < 4 ? j : j - 4;
          const cx = row === 0 ? 210 + col * 220 : 320 + col * 220;
          const cy = (row === 0 ? 1000 : 1240) - 12 * Math.sin(t * 3 + j);
          return (
            <g key={j} fill={c}>
              <circle cx={cx} cy={cy - 66 * s} r={26 * s} />
              <rect x={cx - 44 * s} y={cy - 32 * s} width={88 * s} height={82 * s} rx={30 * s} />
            </g>
          );
        })}
      </svg>
      {t >= tb && sb > 0.9 && <Txt x={bx + bw / 2} y={by + bh / 2} txt={full.slice(0, Math.max(n, 0))} size={64} col={DARK} />}
      {t >= wt(A, 11) && <Emoji e="🤷" x={bx + bw - 40} y={by - 20} size={130} u={t - wt(A, 11)} />}
    </Abs>
  );
};

// ---------- delay ----------
export const VDelay: React.FC<SP> = ({t, a}) => {
  const cw = 520, chh = 500, x0 = CXV - cw / 2, y0 = 440;
  const s = backOut((t - a) / 0.35);
  const opts = ['BUGUN', 'ERTAGA', 'KEYINGI\nHAFTA', 'KEYINROQ...'];
  const ts = [a, a + 0.35, a + 0.7, wt(A, 15)];
  let k = 0;
  ts.forEach((v, j) => { if (t >= v) k = j; });
  const sy = k === 0 ? 1 : clamp((t - ts[k]) / 0.15);
  const us = t - wt(A, 15), p = ease(us / 0.16), sc = 2.2 - 1.2 * p;
  return (
    <Abs>
      <Title x={CXV} y={250} txt="DAVOLASHNI..." size={96} col={WHITE} u={t - a} anchor="ma" />
      {s > 0.05 && (
        <div style={{position: 'absolute', left: x0, top: y0, width: cw, height: chh, transform: `scale(${s})`}}>
          <div style={{position: 'absolute', inset: 0, top: 20, borderRadius: 44, background: 'rgba(0,0,0,.35)'}} />
          <div style={{position: 'absolute', inset: 0, borderRadius: 44, background: '#fff', overflow: 'hidden'}}>
            <div style={{height: 120, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'MBlack', fontSize: 44, color: WHITE}}>TAQVIM</div>
          </div>
          {[130, cw - 130].map((rx) => <div key={rx} style={{position: 'absolute', left: rx - 13, top: -32, width: 26, height: 76, borderRadius: 10, background: 'rgb(60,50,70)'}} />)}
          <div style={{position: 'absolute', left: 0, right: 0, top: 310, transform: `translateY(-50%) scaleY(${Math.max(sy, 0.05)})`, textAlign: 'center',
            fontFamily: 'MBlack', fontSize: k === 2 ? 62 : 66, lineHeight: 1.1, color: DARK, whiteSpace: 'pre'}}>{opts[k]}</div>
          <Emoji e="⏳" x={cw + 40} y={10} size={130} u={t - a - 0.2} />
        </div>
      )}
      {t >= wt(A, 15) && (
        <div style={{position: 'absolute', left: CXV, top: 1110, transform: `translate(-50%,-50%) rotate(-8deg) scale(${sc})`, opacity: clamp(us / 0.06),
          border: `12px solid ${RED}`, borderRadius: 24, width: 760, height: 170, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'MBlack', fontSize: 78, color: RED, boxSizing: 'border-box', background: 'rgba(20,8,30,.55)'}}>KECHIKTIRILDI!</div>
      )}
    </Abs>
  );
};

// ---------- tooth ----------
const STEPS: [number, string, string, string][] = [
  [wt(Bc, 3), '1', "Bo'shliq hosil bo'ladi", YEL],
  [wt(Bc, 7), '2', 'Ovqat qoldiqlari kiradi', ORANGE],
  [wt(Bc, 10), '3', "Bakteriyalar ko'payadi", CYAN],
  [wt(Bc, 15), '4', 'Tish chiriydi!', RED],
];
export const VTooth: React.FC<SP> = ({t, a}) => {
  const decay = t >= STEPS[3][0];
  const glow = decay ? `rgba(255,40,60,${(140 + 100 * Math.sin(t * 9)) / 255})` : undefined;
  const shake = decay ? 8 * Math.sin(t * 80) * Math.max(0, 1 - (t - STEPS[3][0]) / 0.5) : 0;
  const k = ease((t - a) / 0.4);
  const tw = 420, tx = CXV - tw / 2, ty = 310;
  const cavX = tx + ((598 - 230) * tw) / 620, cavY = ty + ((690 - 300) * tw) / 620;
  const SX = 110, SW = 860;
  return (
    <Abs>
      <Title x={CXV} y={200} txt="ASLIDA..." size={84} col={WHITE} u={t - a} anchor="ma" />
      <BigTooth src="tooth_b.mp4" from={T_B0} x={tx + shake} y={ty - 300 * (1 - k)} w={tw} alpha={k} glow={glow} />
      {t < STEPS[0][0] && <Emoji e="🔍" x={tx + tw + 90} y={ty + 230} size={150} u={t - wt(Bc, 1)} />}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {STEPS.map(([ts, , , col], j) => {
          if (t < ts || j === 3 || t >= STEPS[j + 1][0]) return null;
          const yy = 985 + j * 102, pr = clamp((t - ts) / 0.35);
          const x1 = SX + SW - 40, y1 = yy;
          return (
            <g key={j}>
              <line x1={x1} y1={y1} x2={x1 + (cavX + 30 - x1) * pr} y2={y1 + (cavY - y1) * pr} stroke={col} strokeOpacity={0.9} strokeWidth={6} />
              {pr >= 1 && <circle cx={cavX + 30} cy={cavY} r={12} fill={col} />}
            </g>
          );
        })}
      </svg>
      {STEPS.map(([ts, n, txt, col], j) => {
        if (t < ts) return null;
        const u = t - ts, s = ease(u / 0.3), yy = 985 + j * 102;
        const active = j === 3 || t < STEPS[j + 1][0];
        return (
          <div key={j} style={{position: 'absolute', left: SX + 60 * (1 - s), top: yy, width: SW, height: 92, borderRadius: 30, boxSizing: 'border-box',
            background: active ? rgba(col, 0.24 * s) : 'transparent', border: active ? `3px solid ${rgba(col, 0.8 * s)}` : '3px solid transparent', opacity: s * (active ? 1 : 0.55)}}>
            <div style={{position: 'absolute', left: 14, top: 9, width: 70, height: 70, borderRadius: 35, background: col, display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontFamily: 'MBlack', fontSize: 42, color: DARK}}>{n}</div>
            <div style={{position: 'absolute', left: 104, top: 46, transform: 'translateY(-50%)', fontFamily: active ? 'MBlack' : 'MXBold', fontSize: 44, color: WHITE, whiteSpace: 'nowrap'}}>{txt}</div>
          </div>
        );
      })}
      {decay && <Emoji e="⚠️" x={SX + SW - 70} y={985 + 3 * 102 + 46} size={100} u={t - STEPS[3][0]} />}
      {t >= STEPS[2][0] && [[-60, 120], [tw + 60, 90], [tw + 70, 470]].map(([ox, oy], j) => (
        <Emoji key={j} e="🦠" x={tx + ox} y={ty + oy} size={90} u={t - STEPS[2][0] - 0.15 * j} phase={j * 2} />
      ))}
    </Abs>
  );
};

// ---------- fast ----------
export const VFast: React.FC<SP> = ({t, a}) => {
  const s = backOut((t - a) / 0.4);
  const R = 220 * s, cx = CXV, cy = 650, prog = ((t - a) * 0.35) % 1;
  const ang = ((-90 + 360 * prog) * Math.PI) / 180, r2 = Math.max(R - 36, 1);
  const pie = `M${cx} ${cy} L${cx} ${cy - r2} A${r2} ${r2} 0 ${prog > 0.5 ? 1 : 0} 1 ${cx + r2 * Math.cos(ang)} ${cy + r2 * Math.sin(ang)} Z`;
  const u = t - wt(C, 5) - 0.25, s2 = backOut(u / 0.3);
  return (
    <Abs>
      <Chip x={CXV} y={240} txt="NIMA QILISH KERAK?" col={CYAN} size={40} u={t - a} center />
      {s > 0.05 && (
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <rect x={cx - 30} y={cy - R - 60} width={60} height={50} rx={12} fill="#fff" />
          <circle cx={cx} cy={cy} r={R} fill="#fff" />
          <circle cx={cx} cy={cy} r={Math.max(R - 22, 1)} fill="rgb(30,22,48)" />
          <path d={pie} fill={CYAN} />
          <line x1={cx} y1={cy} x2={cx + (R - 50) * Math.cos(ang)} y2={cy + (R - 50) * Math.sin(ang)} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
          <circle cx={cx} cy={cy} r={14} fill="#fff" />
        </svg>
      )}
      <Title x={CXV} y={920} txt="TEZROQ" size={140} col={YEL} u={t >= wt(C, 4) ? t - wt(C, 4) : -1} anchor="ma" depth={10} />
      {t >= wt(C, 5) && <Title x={CXV} y={1080} txt="tekshirtiring!" size={84} col={WHITE} u={t - wt(C, 5)} anchor="ma" />}
      {u >= 0 && (
        <>
          <div style={{position: 'absolute', left: CXV - 290, top: 1210, width: 580 * s2, height: 110, borderRadius: 55, background: rgba(GREEN, 0.95)}} />
          {s2 > 0.8 && <Txt x={CXV - 30} y={1265} txt="Ko'rikka yoziling" size={46} col={DARK} />}
          <Emoji e="✅" x={CXV + 240} y={1265} size={90} u={u - 0.1} />
        </>
      )}
    </Abs>
  );
};

// ---------- food ----------
export const VFood: React.FC<SP> = ({t, a}) => (
  <Abs>
    <Title x={CXV} y={250} txt="KO'RIKKACHA:" size={96} col={WHITE} u={t - a} anchor="ma" />
    {([[wt(C, 7), '🥜', 'QATTIQ'], [wt(C, 9), '🍬', 'YOPISHQOQ']] as [number, string, string][]).map(([ts, em, lab], j) => {
      if (t < ts) return null;
      const u = t - ts, s = backOut(u / 0.32), cx = 290 + j * 500, cy = 760, r = 150;
      const p = ease((t - wt(C, 11) - 0.08 * j) / 0.22), p2 = ease((t - wt(C, 11) - 0.08 * j - 0.12) / 0.22);
      return (
        <React.Fragment key={j}>
          <div style={{position: 'absolute', left: cx - 220, top: cy - 230, width: 440, height: 460, transform: `scale(${s})`}}>
            <div style={{position: 'absolute', inset: 0, top: 14, borderRadius: 44, background: 'rgba(0,0,0,.35)'}} />
            <div style={{position: 'absolute', inset: 0, borderRadius: 44, background: 'rgba(255,255,255,.98)'}} />
          </div>
          {s > 0.7 && <Emoji e={em} x={cx} y={cy - 50} size={200} u={u} />}
          {s > 0.7 && <Txt x={cx} y={cy + 150} txt={lab} size={46} col={DARK} />}
          {t >= wt(C, 11) && (
            <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
              {p > 0 && <line x1={cx - r} y1={cy - r} x2={cx - r + 2 * r * p} y2={cy - r + 2 * r * p} stroke={RED} strokeWidth={30} strokeLinecap="round" />}
              {p2 > 0 && <line x1={cx + r} y1={cy - r} x2={cx + r - 2 * r * p2} y2={cy - r + 2 * r * p2} stroke={RED} strokeWidth={30} strokeLinecap="round" />}
            </svg>
          )}
        </React.Fragment>
      );
    })}
    {t >= wt(C, 11) + 0.3 && <Title x={CXV} y={1110} txt="YEMANG!" size={140} col={RED} u={t - wt(C, 11) - 0.3} anchor="ma" depth={10} />}
  </Abs>
);

// ---------- question ----------
export const VQuestion: React.FC<SP> = ({t, a}) => (
  <Abs>
    <Emoji e="🤔" x={CXV} y={330} size={190} u={t - a - 0.1} />
    <Title x={CXV} y={500} txt="SIZDA HAM" size={120} col={WHITE} u={t - a} anchor="ma" depth={9} />
    {t >= wt(D, 2) && <Title x={CXV} y={650} txt="SHUNDAYMI?" size={118} col={YEL} u={t - wt(D, 2)} anchor="ma" depth={10} />}
    {['🦷', '😬', '💬'].map((em, j) => <Emoji key={j} e={em} x={CXV - 280 + j * 280} y={1000} size={150} u={t - wt(D, 3) - 0.12 * j} phase={j} />)}
  </Abs>
);

// ---------- CTA ----------
export const VCta: React.FC<SP> = ({t, a}) => {
  const u = t - a, s = backOut(u / 0.35);
  const s2 = ease((u - 0.3) / 0.3);
  const cT = a + 0.45, u3 = t - cT, s3 = backOut(u3 / 0.3);
  const full = "Ha, menda ham bo'lgan!";
  const n = Math.floor(full.length * clamp(Math.max(0, u3 - 0.3) / 0.6));
  return (
    <Abs>
      <div style={{position: 'absolute', left: CXV, top: 340, transform: `translate(-50%,-50%) scale(${s})`}}>
        <div style={{height: 160, borderRadius: 80, background: PURPLE, boxShadow: '0 14px 0 rgba(40,10,60,.8)', display: 'flex', alignItems: 'center',
          padding: '0 64px 0 48px', gap: 24}}>
          <span style={{fontFamily: 'NEmoji', fontSize: 70}}>📌</span>
          <span style={{fontFamily: 'MBlack', fontSize: 70, color: WHITE, whiteSpace: 'nowrap'}}>SAQLAB QO'YING</span>
        </div>
      </div>
      {u > 0.3 && (
        <>
          <Txt x={CXV} y={540 + 30 * (1 - s2)} txt={"Bepul ko'rikka\nyozilish uchun"} size={54} col={WHITE} anchor="ma" font="MXBold" op={s2} />
          <Title x={CXV} y={700} txt="DIREKTGA" size={130} col={YEL} u={u - 0.4} anchor="ma" depth={9} />
          <Title x={CXV} y={845} txt="YOZING" size={130} col={YEL} u={u - 0.5} anchor="ma" depth={9} />
        </>
      )}
      {t >= cT && (
        <div style={{position: 'absolute', left: 90, top: 1060, width: 900 * s3, height: 120, borderRadius: 60, background: 'rgba(255,255,255,.96)', overflow: 'hidden'}}>
          {s3 > 0.9 && (
            <>
              <span style={{position: 'absolute', left: 36, top: 60, transform: 'translateY(-50%)', fontFamily: 'NEmoji', fontSize: 54}}>💬</span>
              <span style={{position: 'absolute', left: 120, top: 60, transform: 'translateY(-50%)', fontFamily: 'MXBold', fontSize: 40, color: DARK, whiteSpace: 'pre'}}>
                {full.slice(0, n) + (Math.floor(t * 3) % 2 ? '|' : '')}
              </span>
              <div style={{position: 'absolute', left: 810, top: 20, width: 80, height: 80, borderRadius: 40, background: PURPLE}}>
                <svg width={80} height={80}><polygon points="25,18 65,40 25,62" fill="#fff" /></svg>
              </div>
            </>
          )}
        </div>
      )}
    </Abs>
  );
};
