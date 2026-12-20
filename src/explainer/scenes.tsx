import React from 'react';
import {OffthreadVideo, Sequence, staticFile} from 'remotion';
import {
  A, Bc, C, D, B, CTA_T, END, T_B0, wt, ease, backOut, popf, clamp,
  Title, Txt, Emoji, Chip, WHITE, YEL, RED, GREEN, CYAN, ORANGE, DARK, PURPLE,
} from './lib';

export const SX0 = 60, SX1 = 1350, SCX = (SX0 + SX1) / 2;
type SP = {t: number; a: number; b: number; alt?: boolean};
const Abs: React.FC<{children: React.ReactNode}> = ({children}) => <div style={{position: 'absolute', inset: 0}}>{children}</div>;

// ---------- animated tooth card (video of the cross-section) ----------
export const BigTooth: React.FC<{src: string; from: number; x: number; y: number; w: number; alpha: number; glow?: string}> = ({src, from, x, y, w, alpha, glow}) => {
  const h = Math.round((w * 940) / 620);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: alpha, borderRadius: 40,
      boxShadow: `0 14px 40px rgba(0,0,0,.65)${glow ? `, 0 0 50px 20px ${glow}` : ''}`, outline: '5px solid rgba(255,255,255,.86)', outlineOffset: 0, overflow: 'hidden'}}>
      <Sequence from={Math.round(from * 30)} layout="none">
        <OffthreadVideo src={staticFile(src)} muted style={{width: w, height: h, display: 'block'}} />
      </Sequence>
    </div>
  );
};

// ---------- 1. hook: "Plomba tushdi, lekin og'riq yo'q" ----------
export const ScHook: React.FC<SP> = ({t, a}) => {
  const k = ease((t - a) / 0.4);
  const gx = 900, gy = 760, R = 190;
  const cols = ['rgb(61,220,132)', 'rgb(180,230,80)', 'rgb(255,210,50)', 'rgb(255,159,28)', 'rgb(240,70,90)'];
  const showG = t >= wt(A, 2);
  const u2 = t - wt(A, 2), s = ease(u2 / 0.3);
  const angDeg = 180 + 12 + 4 * Math.sin(u2 * 9) + (t >= wt(A, 4) ? 60 * (1 - ease((t - wt(A, 4)) / 0.4)) : 60 * s);
  const ang = (angDeg * Math.PI) / 180;
  const arc = (a0: number, a1: number) => {
    const r = R - 22, p = (d: number) => [gx + r * Math.cos((d * Math.PI) / 180), gy + r * Math.sin((d * Math.PI) / 180)];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return `M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`;
  };
  return (
    <Abs>
      <BigTooth src="tooth_hook.mp4" from={0} x={110 - 500 * (1 - k)} y={190} w={470} alpha={k} />
      <Title x={640} y={200} txt="PLOMBA" size={96} col={WHITE} u={t - 0.15} />
      {t >= wt(A, 1) && <Title x={640} y={310} txt="TUSHDI!" size={120} col={YEL} u={t - wt(A, 1)} depth={9} />}
      {showG && (
        <>
          <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: s}}>
            {cols.map((c, j) => <path key={j} d={arc(180 + j * 36 + 1, 180 + j * 36 + 35)} stroke={c} strokeWidth={44} fill="none" />)}
            <line x1={gx} y1={gy} x2={gx + (R - 30) * Math.cos(ang)} y2={gy + (R - 30) * Math.sin(ang)} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
            <circle cx={gx} cy={gy} r={18} fill="#fff" />
          </svg>
          <Txt x={gx} y={gy - R - 70} txt="OG'RIQ" size={44} col={WHITE} op={s} />
          {t >= wt(A, 4) && <Title x={gx} y={gy + 20} txt="YO'Q" size={70} col={GREEN} u={t - wt(A, 4)} anchor="ma" />}
          {t >= wt(A, 4) && <Emoji e="😌" x={gx + 250} y={gy - 60} size={120} u={t - wt(A, 4) - 0.1} />}
        </>
      )}
    </Abs>
  );
};

// ---------- 2. people: "ko'p insonlar hech narsa bo'lmadi deb o'ylab" ----------
const PCOLS = ['rgb(255,77,109)', 'rgb(46,196,241)', 'rgb(255,210,50)', 'rgb(61,220,132)', 'rgb(180,120,255)', 'rgb(255,159,28)', 'rgb(46,196,241)'];
export const ScPeople: React.FC<SP> = ({t, a}) => {
  const t0 = wt(A, 7);
  const tb = wt(A, 9) - 0.1;
  const ub = t - tb, sb = backOut(ub / 0.3);
  const full = '“Hech narsa bo\'lmadi...”';
  const n = Math.floor(full.length * clamp((t - wt(A, 9)) / 0.9));
  const bx = SCX - 420, by = 330;
  return (
    <Abs>
      <Chip x={SCX} y={170} txt="KO'PCHILIK O'YLAYDI" col={ORANGE} size={34} u={t - a} center />
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {PCOLS.map((c, j) => {
          const u = t - (t0 + 0.09 * j);
          const s = u > 0 ? 1.25 * backOut(u / 0.3) : 0;
          if (s < 0.02) return null;
          const cx = 230 + j * 150, cy = 760 - 12 * Math.sin(t * 3 + j);
          return (
            <g key={j} fill={c}>
              <circle cx={cx} cy={cy - 66 * s} r={26 * s} />
              <rect x={cx - 44 * s} y={cy - 32 * s} width={88 * s} height={82 * s} rx={30 * s} />
            </g>
          );
        })}
        {t >= tb && (
          <g opacity={clamp(ub / 0.1) * 0.98} fill="#fff">
            <rect x={bx} y={by} width={840 * sb} height={170 * sb} rx={40} />
            <circle cx={bx + 90} cy={by + 170 + 26} r={18} />
            <circle cx={bx + 60} cy={by + 170 + 62} r={11} />
          </g>
        )}
      </svg>
      {t >= tb && sb > 0.9 && <Txt x={bx + 420} y={by + 85} txt={full.slice(0, Math.max(n, 0))} size={58} col={DARK} />}
      {t >= wt(A, 11) && <Emoji e="🤷" x={bx + 860} y={by + 10} size={130} u={t - wt(A, 11)} />}
    </Abs>
  );
};

// ---------- 3. delay: "davolashni kechiktirib qo'yadi" ----------
export const ScDelay: React.FC<SP> = ({t, a, alt}) => {
  const x0 = 150, y0 = 330, cw = 480, chh = 470;
  const s = backOut((t - a) / 0.35);
  const opts = ['BUGUN', 'ERTAGA', 'KEYINGI\nHAFTA', 'KEYINROQ...'];
  const ts = alt ? [a, a + 0.35, a + 0.7, wt(A, 15)] : [a, wt(A, 14), wt(A, 14) + 0.45, wt(A, 15)];
  let k = 0;
  ts.forEach((v, j) => { if (t >= v) k = j; });
  const sy = k === 0 ? 1 : clamp((t - ts[k]) / 0.15);
  const us = t - wt(A, 15), p = ease(us / 0.16), sc = 2.2 - 1.2 * p;
  return (
    <Abs>
      <Title x={SCX} y={165} txt="DAVOLASHNI..." size={86} col={WHITE} u={t - a} anchor="ma" />
      {s > 0.05 && (
        <div style={{position: 'absolute', left: x0, top: y0, width: cw, height: chh, transform: `scale(${s})`, transformOrigin: 'center'}}>
          <div style={{position: 'absolute', inset: 0, top: 20, borderRadius: 40, background: 'rgba(0,0,0,.35)'}} />
          <div style={{position: 'absolute', inset: 0, borderRadius: 40, background: '#fff', overflow: 'hidden'}}>
            <div style={{height: 110, background: RED, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'MBlack', fontSize: 40, color: WHITE}}>TAQVIM</div>
          </div>
          {[120, cw - 120].map((rx) => <div key={rx} style={{position: 'absolute', left: rx - 12, top: -30, width: 24, height: 70, borderRadius: 10, background: 'rgb(60,50,70)'}} />)}
          <div style={{position: 'absolute', left: 0, right: 0, top: 290, transform: `translateY(-50%) scaleY(${Math.max(sy, 0.05)})`, textAlign: 'center',
            fontFamily: 'MBlack', fontSize: k === 2 ? 56 : 62, lineHeight: 1.1, color: DARK, whiteSpace: 'pre'}}>{opts[k]}</div>
          <Emoji e="⏳" x={cw + 60} y={30} size={130} u={t - a - 0.2} />
        </div>
      )}
      {t >= wt(A, 15) && (
        <div style={{position: 'absolute', left: 1010, top: 600, transform: `translate(-50%,-50%) rotate(11deg) scale(${sc})`, opacity: clamp(us / 0.06),
          border: `12px solid ${RED}`, borderRadius: 24, width: 628, height: 158, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'MBlack', fontSize: 66, color: RED, boxSizing: 'border-box'}}>KECHIKTIRILDI!</div>
      )}
    </Abs>
  );
};

// ---------- 4. tooth: "Aslida tishning ichida bo'shliq ... chirishiga olib keladi" ----------
const STEPS: [number, string, string, string][] = [
  [wt(Bc, 3), '1', "Bo'shliq hosil bo'ladi", YEL],
  [wt(Bc, 7), '2', 'Ovqat qoldiqlari kiradi', ORANGE],
  [wt(Bc, 10), '3', "Bakteriyalar ko'payadi", CYAN],
  [wt(Bc, 15), '4', 'Tish chiriydi!', RED],
];
const rgba = (rgb: string, al: number) => rgb.replace('rgb(', 'rgba(').replace(')', `,${al})`);
export const ScTooth: React.FC<SP> = ({t, a}) => {
  const decay = t >= STEPS[3][0];
  const glow = decay ? `rgba(255,40,60,${(140 + 100 * Math.sin(t * 9)) / 255})` : undefined;
  const shake = decay ? 8 * Math.sin(t * 80) * Math.max(0, 1 - (t - STEPS[3][0]) / 0.5) : 0;
  const k = ease((t - a) / 0.4);
  const cxT = 100 + ((598 - 230) * 500) / 620, cyT = 150 + ((690 - 300) * 500) / 620;
  return (
    <Abs>
      <BigTooth src="tooth_b.mp4" from={T_B0} x={100 - 520 * (1 - k) + shake} y={150} w={500} alpha={k} glow={glow} />
      <Title x={690} y={160} txt="ASLIDA..." size={70} col={WHITE} u={t - a} />
      {t < STEPS[0][0] && <Emoji e="🔍" x={1020} y={440} size={170} u={t - wt(Bc, 1)} />}
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        {STEPS.map(([ts, , , col], j) => {
          if (t < ts || j === 3) return null;
          const active = t < STEPS[j + 1][0];
          if (!active) return null;
          const u = t - ts, s = ease(u / 0.3), yy = 290 + j * 140, xx = 690 + 80 * (1 - s);
          const pr = clamp(u / 0.35), ex = xx - 20 + (cxT + 40 - (xx - 20)) * pr, ey = yy + 42 + (cyT - yy - 42) * pr;
          return (
            <g key={j}>
              <line x1={xx - 20} y1={yy + 42} x2={ex} y2={ey} stroke={col} strokeOpacity={0.9} strokeWidth={6} />
              {pr >= 1 && <circle cx={cxT + 40} cy={cyT} r={12} fill={col} />}
            </g>
          );
        })}
      </svg>
      {STEPS.map(([ts, n, txt, col], j) => {
        if (t < ts) return null;
        const u = t - ts, s = ease(u / 0.3), yy = 290 + j * 140, xx = 690 + 80 * (1 - s);
        const active = j === 3 || t < STEPS[j + 1][0];
        const al = s * (active ? 1 : 0.55);
        return (
          <div key={j} style={{position: 'absolute', left: xx - 20, top: yy - 16, width: 660, height: 116, borderRadius: 30, boxSizing: 'border-box',
            background: active ? rgba(col, 0.24 * s) : 'transparent', border: active ? `3px solid ${rgba(col, 0.8 * s)}` : '3px solid transparent', opacity: al}}>
            <div style={{position: 'absolute', left: 17, top: 13, width: 84, height: 84, borderRadius: 42, background: col, display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontFamily: 'MBlack', fontSize: 50, color: DARK}}>{n}</div>
            <div style={{position: 'absolute', left: 130, top: 58, transform: 'translateY(-50%)', fontFamily: active ? 'MBlack' : 'MXBold', fontSize: 44, color: WHITE, whiteSpace: 'nowrap'}}>{txt}</div>
          </div>
        );
      })}
      {decay && <Emoji e="⚠️" x={1250} y={750} size={130} u={t - STEPS[3][0]} />}
      {t >= STEPS[2][0] && [[40, 260], [470, 210], [500, 640]].map(([ox, oy], j) => (
        <Emoji key={j} e="🦠" x={100 + ox} y={150 + oy} size={90} u={t - STEPS[2][0] - 0.15 * j} phase={j * 2} />
      ))}
    </Abs>
  );
};

// ---------- 5. fast: "Iloji boricha tezroq tekshirtiring" ----------
export const ScFast: React.FC<SP> = ({t, a}) => {
  const s = backOut((t - a) / 0.4);
  const R = 230 * s, cx = 420, cy = 560, prog = ((t - a) * 0.35) % 1;
  const ang = ((-90 + 360 * prog) * Math.PI) / 180;
  const r2 = R - 36;
  const large = prog > 0.5 ? 1 : 0;
  const pie = `M${cx} ${cy} L${cx} ${cy - r2} A${r2} ${r2} 0 ${large} 1 ${cx + r2 * Math.cos(ang)} ${cy + r2 * Math.sin(ang)} Z`;
  const u = t - wt(C, 5) - 0.25, s2 = backOut(u / 0.3);
  return (
    <Abs>
      <Chip x={SCX} y={165} txt="NIMA QILISH KERAK?" col={CYAN} size={34} u={t - a} center />
      {s > 0.05 && (
        <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
          <rect x={cx - 30} y={cy - R - 60} width={60} height={50} rx={12} fill="#fff" />
          <circle cx={cx} cy={cy} r={R} fill="#fff" />
          <circle cx={cx} cy={cy} r={Math.max(R - 22, 1)} fill="rgb(30,22,48)" />
          <path d={pie} fill={CYAN} />
          <line x1={cx} y1={cy} x2={cx + (R - 50) * Math.cos(ang)} y2={cy + (R - 50) * Math.sin(ang)} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
          <circle cx={cx} cy={cy} r={14} fill="#fff" />
        </svg>
      )}
      <Title x={760} y={380} txt="TEZROQ" size={120} col={YEL} u={t >= wt(C, 4) ? t - wt(C, 4) : -1} depth={9} />
      {t >= wt(C, 5) && <Title x={760} y={530} txt="tekshirtiring!" size={72} col={WHITE} u={t - wt(C, 5)} />}
      {u >= 0 && (
        <>
          <div style={{position: 'absolute', left: 760, top: 680, width: 470 * s2, height: 100, borderRadius: 50, background: rgba(GREEN, 0.94)}} />
          {s2 > 0.8 && <Txt x={810} y={708} txt="Ko'rikka yoziling" size={40} col={DARK} anchor="la" />}
          <Emoji e="✅" x={1250} y={730} size={100} u={u - 0.1} />
        </>
      )}
    </Abs>
  );
};
// Txt with anchor "la" is top-left; shift the label so it is vertically centred in the pill
// (kept simple: 40px text, centred on y=730)

// ---------- 6. food: "Kelguncha qattiq va yopishqoq ovqat yemang" ----------
export const ScFood: React.FC<SP> = ({t, a}) => (
  <Abs>
    <Title x={SCX} y={160} txt="KO'RIKKACHA:" size={76} col={WHITE} u={t - a} anchor="ma" />
    {([[wt(C, 7), '🥜', 'QATTIQ'], [wt(C, 9), '🍬', 'YOPISHQOQ']] as [number, string, string][]).map(([ts, em, lab], j) => {
      if (t < ts) return null;
      const u = t - ts, s = backOut(u / 0.32), cx = 420 + j * 560, cy = 560, r = 170;
      const p = ease((t - wt(C, 11) - 0.08 * j) / 0.22), p2 = ease((t - wt(C, 11) - 0.08 * j - 0.12) / 0.22);
      return (
        <React.Fragment key={j}>
          <div style={{position: 'absolute', left: cx - 240, top: cy - 230, width: 480, height: 460, transform: `scale(${s})`}}>
            <div style={{position: 'absolute', inset: 0, top: 14, borderRadius: 44, background: 'rgba(0,0,0,.35)'}} />
            <div style={{position: 'absolute', inset: 0, borderRadius: 44, background: 'rgba(255,255,255,.98)'}} />
          </div>
          {s > 0.7 && <Emoji e={em} x={cx} y={cy - 50} size={210} u={u} />}
          {s > 0.7 && <Txt x={cx} y={cy + 150} txt={lab} size={46} col={DARK} />}
          {t >= wt(C, 11) && (
            <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
              {p > 0 && <line x1={cx - r} y1={cy - r} x2={cx - r + 2 * r * p} y2={cy - r + 2 * r * p} stroke={RED} strokeWidth={30} strokeLinecap="round" />}
              {p2 > 0 && <line x1={cx + r} y1={cy - r} x2={cx + r - 2 * r * p2} y2={cy - r + 2 * r * p2} stroke={RED} strokeWidth={30} strokeLinecap="round" />}
            </svg>
          )}
        </React.Fragment>
      );
    })}
    {t >= wt(C, 11) + 0.3 && <Title x={SCX} y={830} txt="YEMANG!" size={92} col={RED} u={t - wt(C, 11) - 0.3} anchor="ma" depth={8} />}
  </Abs>
);

// ---------- 7. question: "Sizda ham shunday holat bo'lganmi?" ----------
export const ScQuestion: React.FC<SP> = ({t, a}) => (
  <Abs>
    <Title x={SCX} y={190} txt="SIZDA HAM" size={110} col={WHITE} u={t - a} anchor="ma" depth={9} />
    {t >= wt(D, 2) && <Title x={SCX} y={330} txt="SHUNDAYMI?" size={130} col={YEL} u={t - wt(D, 2)} anchor="ma" depth={10} />}
    <Emoji e="🤔" x={SCX - 520} y={260} size={150} u={t - a - 0.2} />
    <Emoji e="❓" x={SCX + 520} y={300} size={140} u={t - wt(D, 2)} phase={1} />
    {['🦷', '😬', '💬'].map((em, j) => <Emoji key={j} e={em} x={SCX - 260 + j * 260} y={680} size={150} u={t - wt(D, 3) - 0.12 * j} phase={j} />)}
  </Abs>
);

// ---------- 8. CTA: save + direct + comment ----------
export const ScCta: React.FC<SP> = ({t, a, alt}) => {
  const u = t - a, s = backOut(u / 0.35);
  const s2 = ease((u - 0.35) / 0.3), y1 = 400 + 40 * (1 - s2);
  const cT = alt ? a + 0.45 : wt(D, 5);
  const u3 = t - cT, s3 = backOut(u3 / 0.3);
  const full = "Ha, menda ham shunday bo'lgan!";
  const n = Math.floor(full.length * clamp(Math.max(0, u3 - 0.3) / (alt ? 0.6 : 1.3)));
  const cx0 = SCX - 480, cy0 = 720;
  return (
    <Abs>
      <div style={{position: 'absolute', left: SCX, top: 190 + 75, transform: `translate(-50%,-50%) scale(${s})`}}>
        <div style={{position: 'relative', height: 150, borderRadius: 75, background: PURPLE, boxShadow: '0 14px 0 rgba(40,10,60,.8)',
          display: 'flex', alignItems: 'center', padding: '0 70px 0 50px', gap: 26}}>
          <span style={{fontFamily: 'NEmoji', fontSize: 66}}>📌</span>
          <span style={{fontFamily: 'MBlack', fontSize: 66, color: WHITE, whiteSpace: 'nowrap'}}>SAQLAB QO'YING</span>
        </div>
      </div>
      {u > 0.35 && (
        <>
          <Txt x={SCX} y={y1} txt="Bepul ko'rikka yozilish uchun" size={48} col={WHITE} anchor="ma" font="MXBold" op={s2} />
          <Title x={SCX} y={y1 + 70} txt="DIREKTGA YOZING" size={92} col={YEL} u={u - 0.45} anchor="ma" depth={8} />
        </>
      )}
      {t >= cT && (
        <div style={{position: 'absolute', left: cx0, top: cy0, width: 960 * s3, height: 120, borderRadius: 60, background: 'rgba(255,255,255,.96)', overflow: 'hidden'}}>
          {s3 > 0.9 && (
            <>
              <span style={{position: 'absolute', left: 40, top: 60, transform: 'translateY(-50%)', fontFamily: 'NEmoji', fontSize: 56}}>💬</span>
              <span style={{position: 'absolute', left: 130, top: 60, transform: 'translateY(-50%)', fontFamily: 'MXBold', fontSize: 36, color: DARK, whiteSpace: 'pre'}}>
                {full.slice(0, n) + (Math.floor(t * 3) % 2 ? '|' : '')}
              </span>
              <div style={{position: 'absolute', left: 870, top: 20, width: 80, height: 80, borderRadius: 40, background: PURPLE}}>
                <svg width={80} height={80}><polygon points="25,18 65,40 25,62" fill="#fff" /></svg>
              </div>
            </>
          )}
        </div>
      )}
    </Abs>
  );
};

export const SCENES: [number, number, React.FC<SP>][] = [
  [0.62, wt(A, 5), ScHook],
  [wt(A, 5), wt(A, 14) - 0.05, ScPeople],
  [wt(A, 14) - 0.05, B[1] + 0.05, ScDelay],
  [B[1] + 0.05, B[2], ScTooth],
  [B[2], wt(C, 6) - 0.05, ScFast],
  [wt(C, 6) - 0.05, B[3], ScFood],
  [B[3], CTA_T, ScQuestion],
  [CTA_T, END + 1, ScCta],
];
export {popf};
