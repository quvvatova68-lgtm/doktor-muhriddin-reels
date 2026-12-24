/* ====== O'YIN: zarbalar faqat hayotdagi bajarilgan ishlardan keladi ======
 Vazifa: minimum = 1 zarba, to'liq = 2. Qurbaqa +1, ideal kun +1. Uyqu, suv, sport… — jon (yurak) beradi.
 Har kun — bitta hudud va bitta maxluq (joni: kun rejasining 85% i). Ozod qilingan hudud qal'adagi hafta maxluqiga 3 zarba beradi.
 Poyga: o'tgan haftadagi o'zingiz (soya) bilan, haftalik reja foizi bo'yicha. Hamma narsa canvas'da chiziladi, internet kerak emas. */
window.Game=(()=>{
'use strict';
const FOES=[
 {n:'Yalqovlik',k:'blob',c:'#7ddc6a',s:'«Ertaga boshlaysan…»'},
 {n:'Ekran ko\'zi',k:'eye',c:'#ff6fb1',s:'«Yana bitta video…»'},
 {n:'Kechiktirish',k:'ghost',c:'#8f7bff',s:'«Hali vaqt bor-ku…»'},
 {n:'Tartibsizlik',k:'golem',c:'#d99a5b',s:'«Bari joyida, tegma…»'},
 {n:'Chalg\'ish',k:'bat',c:'#ff9f43',s:'«Qara, u yerda nima?»'},
 {n:'Bahona',k:'blob',c:'#4fc3f7',s:'«Bugun sharoit yo\'q…»',horn:1},
 {n:'Shubha',k:'ghost',c:'#5ad1c0',s:'«Eplay olmaysan…»',horn:1},
 {n:'Charchoq',k:'golem',c:'#8b93a7',s:'«Yotib olsang-chi…»',horn:1},
 {n:'Isrof',k:'bat',c:'#ffd54a',s:'«Sotib ol, kerak bo\'ladi!»',horn:1},
 {n:'Qo\'rquv',k:'eye',c:'#ff5c5c',s:'«Kulgi bo\'lasan…»',horn:1},
 {n:'Mukammallik',k:'golem',c:'#e7c6ff',s:'«Ideal bo\'lmasa, boshlama!»',crown:1},
 {n:'Eski men',k:'self',c:'#3a3350',s:'«Sen hech qachon o\'zgarmaysan.»',crown:1}];
const ZONES=[
 {n:'Uyg\'onish o\'rmoni',ic:'🌲',sky:['#12233f','#2f6b63','#f6b26b'],far:'#1d4a4e',mid:'#143a35',gr:'#1f5138',top:'#4fae62',d:'tree'},
 {n:'Billur g\'or',ic:'💎',sky:['#150f2e','#3b2673','#a65fd6'],far:'#33246b',mid:'#231850',gr:'#2c2160',top:'#7f63e0',d:'gem'},
 {n:'Otash cho\'li',ic:'🌋',sky:['#2b1020','#8a2f3c','#ffb35c'],far:'#6a2838',mid:'#4a1c2c',gr:'#6d3327',top:'#d9854b',d:'cactus'},
 {n:'Muz cho\'qqisi',ic:'🏔',sky:['#0b1a33','#27568a','#c7ecff'],far:'#2f5f91',mid:'#1f4570',gr:'#5f93b8',top:'#e8f7ff',d:'pine'},
 {n:'Shamol vodiysi',ic:'🌾',sky:['#1d4f8f','#58a6dc','#ffe9b0'],far:'#4f9a7c',mid:'#2f7a58',gr:'#3b7f3f',top:'#a5d65a',d:'mill'},
 {n:'Marjon qirg\'og\'i',ic:'🐚',sky:['#0c3b5c','#1f93a8','#ffc7a3'],far:'#1c6f86',mid:'#14566d',gr:'#c79a62',top:'#f4d79a',d:'palm'},
 {n:'Oltin bog\'',ic:'🌳',sky:['#3b1d4f','#b0567a','#ffd98a'],far:'#8a4560',mid:'#5f2f4c',gr:'#5a5a2c',top:'#e8c14d',d:'tree'}];
const CASTLE={n:'Qora qal\'a',ic:'🏰',sky:['#07060f','#2a1640','#a8324a'],far:'#1d1230',mid:'#130b22',gr:'#1c1626',top:'#5b3f7a',d:'tower'};
const SHOP=[
 {id:'w1',t:'w',n:'Billur qilich',p:80,c:'#7fe3ff'},{id:'w2',t:'w',n:'Otash qilichi',p:220,c:'#ff8a3d'},{id:'w3',t:'w',n:'Quyosh tig\'i',p:500,c:'#ffe066'},
 {id:'c1',t:'c',n:'Zumrad plash',p:60,c:'#2ecc8f'},{id:'c2',t:'c',n:'Tungi plash',p:180,c:'#5b6cff'},{id:'c3',t:'c',n:'Oltin plash',p:420,c:'#ffc53d'},
 {id:'h1',t:'h',n:'Dubulg\'a',p:120,c:'#c3ccd9'},{id:'h2',t:'h',n:'Sehrgar qalpog\'i',p:260,c:'#a77bff'},{id:'h3',t:'h',n:'Toj',p:600,c:'#ffd54a'},
 {id:'p1',t:'p',n:'Olovcha (hamroh)',p:150,c:'#ff9f43'},{id:'p2',t:'p',n:'Qor boyqushi',p:380,c:'#e8f4ff'}];
const TN={w:'Qurollar',c:'Plashlar',h:'Bosh kiyimlar',p:'Hamrohlar'};
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const R=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

/* ---------- holat va hisob ---------- */
function G(){const g=S.G&&typeof S.G==='object'?S.G:(S.G={});g.gold=Math.max(0,Math.round(+g.gold||0));g.own=Array.isArray(g.own)?g.own:[];g.eq=g.eq||{};g.w=g.w||{};g.lost=g.lost||{};return g}
function dayPlan(w,i){const wk=S.W[w];let p=0,d=0;if(wk)for(const g of wk.goals)for(const t of g.ts)if(t.p[i]){p++;d+=Math.min(2,t.d[i])/2}return{p,d}}
function earned(w,i){let n=0,any=false;const wk=S.W[w];if(!wk)return 0;const key=fmt(weekDate(w,i)),fr=(S.D[key]||{}).frog;
  for(const g of wk.goals)for(const t of g.ts){n+=t.d[i];if(t.d[i])any=true;if(fr===t.id&&t.d[i]===2)n++}
  if(any&&dayStatus(key)==='ide')n++;return n}
/* z: 0–6 — kun hududi, 7 — qal'a */
function info(z=dayIdx(todayD()),w=weekIdx(todayD())){const g=G(),r0=g.w[w]=g.w[w]||{},k=cyc(Math.max(0,w)).k,td=dayIdx(todayD());r0.z=r0.z||{};
  if(z===7){const r=r0.b=r0.b||{dmg:0,used:0,win:!!r0.win};let n=0,pd=0,won=0;
    for(let i=0;i<7;i++){const p=w<0?0:dayPlan(w,i).p;if(!p)continue;pd++;if((r0.z[i]||{}).win){won++;n+=3}else if(i<=td&&['min','ide'].includes(dayStatus(fmt(weekDate(w,i)))))n++}
    const hp=Math.ceil(pd*.7)*30,mode=k===12||r.win?'crystal':!pd?'none':'fight';
    return{w,k,z,P:pd,won,hp,left:Math.max(0,hp-r.dmg),avail:Math.max(0,n-r.used),mode,r,foe:FOES[Math.min(k,11)],vi:Math.min(k,11),zone:CASTLE,col:r.win?1:pd?won/pd:.4}}
  const r=r0.z[z]=r0.z[z]||{dmg:0,used:0,win:false},{p,d}=w<0?{p:0,d:0}:dayPlan(w,z),hp=p*17,bi=Math.min(k,11);let vi=(k*7+z)%11;if(vi>=bi)vi++;
  const mode=z>td?'lock':k===12?'crystal':r.win||p&&r.dmg>=hp?'crystal':!p?'rest':'fight';
  return{w,k,z,P:p,hp,left:Math.max(0,hp-r.dmg),avail:Math.max(0,earned(Math.max(0,w),z)-r.used),mode,r,foe:FOES[vi],vi,zone:ZONES[z],col:z>td?0:r.win||!p?1:Math.min(1,d/p)}}
/* poyga: haftalik rejaning qancha qismi bosib o'tildi; soya — o'tgan hafta, bo'lmasa 85% maqsad */
function race(w=weekIdx(todayD())){const sum=x=>{let p=0;const d=[];for(let i=0;i<7;i++){const q=dayPlan(x,i);p+=q.p;d.push(q.d)}return{p,d,t:d.reduce((a,b)=>a+b,0)}},a=sum(w),b=w>0?sum(w-1):{p:0,t:0,d:[]},real=b.p>0&&b.t>0;
  const td=dayIdx(todayD()),n=new Date(),f=clamp((n.getHours()+n.getMinutes()/60-7)/15,0,1),me=a.p?a.t/a.p:0;let gh,end;
  if(real){gh=(b.d.slice(0,td).reduce((x,y)=>x+y,0)+b.d[td]*f)/b.p;end=b.t/b.p}else{end=.85;gh=.85*(td+f)/7}
  const g=G(),r=g.w[w]=g.w[w]||{},won=a.p>0&&me>end+1e-6;return{me,gh,end,real,plan:a.p,lead:(me-gh)*a.p,won,paid:!!r.race,r}}
function raceLine(R){if(!R.plan)return '';const n=Math.round(Math.abs(R.lead)*2)/2,who=R.real?'o\'tgan haftadagi o\'zingizdan':'maqsad soyasidan';
  return R.won?(R.real?'🏁 O\'tgan haftadagi o\'zingizdan o\'zdingiz!':'🏁 Haftalik maqsaddan o\'tdingiz!'):n<.5?`🏃 ${R.real?'O\'tgan haftadagi o\'zingiz':'Maqsad soyasi'} bilan yonma-yonsiz`:R.lead>0?`🏃 ${who[0].toUpperCase()+who.slice(1)} ${n} ish oldindasiz`:`👤 Soyaga yetishga ${n} ish qoldi`}
/* birinchi ochiladigan joy: bugun; bugun tugagan bo'lsa — zarbasi bor qal'a */
function best(){const t=info();if(t.mode==='fight'&&t.avail)return t.z;const c=info(7);if(c.mode==='fight'&&c.avail)return 7;return t.z}
function hearts(){const k=dayKey(0);return clamp(3+Math.floor(votesOn(k)/2)-(G().lost[k]||0),0,5)}
const eqc=(t,d)=>{const x=SHOP.find(z=>z.id===G().eq[t]);return x?x.c:d};

/* ---------- ovoz ---------- */
let ac=null;
/* snd/ dagi yozuvlar: musiqa (jang), maxluq gaplari (v0–v11), qahramon (olga). Yuklanmasa, o'yin ovozsiz emas — sintez effektlar qoladi. */
const buf={},MUS=30.476;let mus=null,vo=null;
function actx(){ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();return ac}
function load(n){return buf[n]=buf[n]||fetch('snd/'+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>actx().decodeAudioData(b)).catch(()=>{delete buf[n];return null})}
function src(b,v){const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;g.gain.value=v;s.connect(g).connect(ac.destination);return{s,g}}
async function voice(n){if(G().mute)return;try{const b=await load(n);if(!b||!ov||G().mute)return;if(vo)try{vo.s.stop()}catch(e){}
  vo=src(b,.95);if(mus){const g=mus.g.gain,t=ac.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(.1,t,.05);g.setTargetAtTime(.3,t+b.duration,.25)}vo.s.start()}catch(e){}}
async function music(){const want=()=>ov&&!G().mute&&!G().noMus&&!document.hidden;if(!want()){if(mus){try{mus.s.stop()}catch(e){}mus=null}return}
  if(mus)return;try{const b=await load('jang');if(!b||mus||!want())return;const off=Math.max(0,Math.min(.06,b.duration-MUS));mus=src(b,.3);mus.s.loop=true;mus.s.loopStart=off;mus.s.loopEnd=Math.min(b.duration,off+MUS);mus.s.start(0,off)}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&vo)try{vo.s.stop()}catch(e){}music()});
const sIcon=()=>G().mute?'🔇':G().noMus?'🔈':'🎵';
/* 🎵 hammasi → 🔈 musiqasiz → 🔇 ovozsiz */
function sNext(){const g=G();if(g.mute){g.mute=false;g.noMus=false}else if(g.noMus){g.mute=true;if(vo)try{vo.s.stop()}catch(e){}}else g.noMus=true;save();toast(g.mute?'🔇 Ovozsiz':g.noMus?'🔈 Musiqasiz':'🎵 Musiqa va ovoz');music();hud()}
function snd(kind){if(G().mute)return;try{actx();
  const t=ac.currentTime,o=(f,f2,d,type='sine',v=.18,at=0)=>{const a=ac.createOscillator(),g=ac.createGain();a.type=type;a.frequency.setValueAtTime(f,t+at);a.frequency.exponentialRampToValueAtTime(Math.max(30,f2),t+at+d);g.gain.setValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.001,t+at+d);a.connect(g).connect(ac.destination);a.start(t+at);a.stop(t+at+d+.02)};
  if(kind==='hit'){o(220,60,.16,'square',.14);o(900,200,.08,'triangle',.12)}
  else if(kind==='crit'){o(320,70,.2,'square',.16);o(1200,1800,.18,'triangle',.14,.03)}
  else if(kind==='super'){o(180,900,.3,'sawtooth',.12);o(120,40,.4,'square',.18,.25)}
  else if(kind==='block'){o(1500,900,.12,'triangle',.18);o(2200,1600,.1,'sine',.1,.02)}
  else if(kind==='hurt')o(260,90,.25,'sawtooth',.12);
  else if(kind==='coin'){o(1050,1050,.07,'square',.06);o(1570,1570,.14,'square',.06,.07)}
  else if(kind==='win')[523,659,784,1047,1319].forEach((f,i)=>o(f,f,.28,'triangle',.16,i*.11));
  else if(kind==='tick')o(700,700,.04,'sine',.08)}catch(e){}}
const buzz=p=>{if(navigator.vibrate)navigator.vibrate(p)};

/* ---------- chizish ---------- */
function ell(c,x,y,rx,ry,f){c.beginPath();c.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),0,0,7);c.fillStyle=f;c.fill()}
function rr(c,x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill()}
function poly(c,p,f){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=f;c.fill()}
function shade(h,k){const n=parseInt(h.slice(1),16),f=v=>clamp(Math.round(k<0?v*(1+k):v+(255-v)*k),0,255);return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`}
function bg(c,W,H,gy,z,t,scroll=0){
  const g=c.createLinearGradient(0,0,0,gy);g.addColorStop(0,z.sky[0]);g.addColorStop(.6,z.sky[1]);g.addColorStop(1,z.sky[2]);c.fillStyle=g;c.fillRect(0,0,W,H);
  for(let i=0;i<34;i++){const x=(i*97.3)%W,y=(i*53.7)%(gy*.5);c.globalAlpha=.25+.35*Math.sin(t*1.5+i*2.1)**2;ell(c,x,y,1.2,1.2,'#fff')}c.globalAlpha=1;
  const sx=W*.76,sy=gy*.34,sg=c.createRadialGradient(sx,sy,4,sx,sy,gy*.42);sg.addColorStop(0,'#fff6dccc');sg.addColorStop(.16,'#ffe9b066');sg.addColorStop(1,'#ffe9b000');c.fillStyle=sg;c.fillRect(0,0,W,gy);ell(c,sx,sy,gy*.055,gy*.055,'#fff4d6');
  const hill=(col,base,amp,f,sp)=>{c.beginPath();c.moveTo(0,H);for(let x=0;x<=W+8;x+=8){const q=(x+scroll*sp)*f;c.lineTo(x,base-amp*(.5+.5*Math.sin(q)+.35*Math.sin(q*2.3+1)+.12*Math.sin(q*6.1)))}c.lineTo(W,H);c.closePath();c.fillStyle=col;c.fill()};
  hill(z.far,gy*.86,gy*.24,.013,.2);
  c.globalAlpha=.16;for(let i=0;i<3;i++)ell(c,((i*W*.5+t*6*(i+1))%(W*1.5))-W*.25,gy*(.72+i*.07),W*.34,gy*.045,'#fff');c.globalAlpha=1;
  hill(z.mid,gy*.98,gy*.15,.027,.5);
  for(const[qx,qk]of[[.05,1],[.2,.62],[.55,.5],[.96,1.08]])deco(c,z,W*qx,gy+2,Math.min(gy/300,W/330)*qk,t);
  const gg=c.createLinearGradient(0,gy,0,H);gg.addColorStop(0,z.gr);gg.addColorStop(1,'#0b0d13');c.fillStyle=gg;c.fillRect(0,gy,W,H-gy);c.fillStyle=z.top;c.fillRect(0,gy-3,W,5);
  c.fillStyle=z.top;for(let x=0;x<W;x+=13){const h=4+((x*7)%6),s=Math.sin(t*1.6+x*.05)*1.6;c.beginPath();c.moveTo(x,gy);c.lineTo(x+3+s,gy-h);c.lineTo(x+6,gy);c.fill()}}
const IMG={};function im(n){if(!IMG[n]){IMG[n]=new Image();IMG[n].src='img/'+n+'.webp'}return IMG[n].complete&&IMG[n].naturalWidth?IMG[n]:null}
const shadow={};function dark(i){if(!shadow.c){const q=document.createElement('canvas');q.width=i.naturalWidth;q.height=i.naturalHeight;const x=q.getContext('2d');x.drawImage(i,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='#1d1238cc';x.fillRect(0,0,q.width,q.height);shadow.c=q}return shadow.c}
function sword(c,wp,big){c.lineJoin='round';c.strokeStyle='#12142e';c.lineWidth=5;c.beginPath();c.moveTo(-4,-6);c.lineTo(-4.5,-46);c.lineTo(0,-56);c.lineTo(4.5,-46);c.lineTo(4,-6);c.closePath();c.stroke();if(big){c.shadowColor=wp;c.shadowBlur=14}c.fillStyle=wp;c.fill();c.shadowBlur=0;poly(c,[[0,-7],[0,-54],[4.5,-46],[4,-7]],'#ffffff55');rr(c,-11.5,-10.5,23,7,3,'#12142e');rr(c,-10,-9,20,4,2,'#ffc53d');rr(c,-2.5,-5,5,12,2,'#7a4a22')}
function hero(c,x,y,u,t,o={}){const pic=im(o.dark?'h0':({c1:'h1',c2:'h2',c3:'h3'})[G().eq.c]||'h0');if(!pic)return hero0(c,x,y,u,t,o);
  c.save();c.translate(x,y);c.scale(u,u);const a0=o.a??1,b=Math.sin(t*3),br=1+b*.012,run=o.run?Math.sin(t*16):0;c.globalAlpha=.3*a0;ell(c,0,1,27,5,'#000');c.globalAlpha=a0;
  if(o.run){c.rotate(.13);c.translate(0,-Math.abs(run)*5)}c.scale(2-br,br);const wp=o.dark?'#8f6bff':eqc('w','#dfe7f2'),h=o.dark?(o.crown?'h3':null):G().eq.h,p=o.dark?null:G().eq.p,H=104,W=H*pic.naturalWidth/pic.naturalHeight;
  if(o.w!==0){c.save();c.translate(31,-56);c.rotate(o.sw??(.5+b*.04));sword(c,wp,o.dark||G().eq.w);c.restore()}
  c.drawImage(o.dark?dark(pic):pic,-63.5,-H+1,W,H);
  if(o.dark){c.shadowColor='#ff3d6e';c.shadowBlur=8;ell(c,15.4,-75.5,3,2.4,'#ff5c8a');c.shadowBlur=0}
  c.save();c.translate(6,-9);c.lineJoin='round';
  if(h==='h1'){c.beginPath();c.arc(1,-79,24,Math.PI,0);c.closePath();c.fillStyle='#c3ccd9';c.fill();c.strokeStyle='#12142e';c.lineWidth=2.6;c.stroke();rr(c,-25,-82,52,8,3,'#8f9bb0');poly(c,[[-2,-102],[6,-102],[-12,-117],[-20,-110]],'#ff6b6b')}
  else if(h==='h2'){const q=[[-22,-84],[25,-84],[-8+Math.sin(t*2)*3,-128]];c.strokeStyle='#12142e';c.lineWidth=3;poly(c,q,'#a77bff');c.stroke();rr(c,-29,-89,61,8,4,'#7d55d6');ell(c,2,-99,3,3,'#ffe066')}
  else if(h==='h3'){c.strokeStyle='#12142e';c.lineWidth=3;poly(c,[[-15,-88],[-19,-107],[-8,-98],[1,-112],[10,-98],[21,-107],[17,-88]],'#ffd54a');c.stroke();ell(c,1,-94,3,3,'#ff5c7a')}
  c.restore();if(p)pet(c,p,-46,-84+Math.sin(t*2.4)*6,t);c.restore()}
function deco(c,z,x,y,k,t){c.save();c.translate(x,y);c.scale(k,k);const A=shade(z.mid,.08),B=shade(z.far,.18),T=z.top,sw=Math.sin(t*1.2+x)*2;
  if(z.d==='tree'){rr(c,-7,-90,14,90,4,'#3a2a26');for(const[a,b,r]of[[-24,-92,26],[22,-96,28],[0,-122,32],[-4,-88,26]])ell(c,a+sw*.6,b,r,r*.88,shade(T,-.45));for(const[a,b,r]of[[-26,-99,17],[17,-106,19],[-4,-132,20]])ell(c,a+sw,b,r,r*.8,shade(T,-.2))}
  else if(z.d==='gem')for(const[a,w,h,f]of[[-22,11,70,A],[20,12,86,B],[0,15,128,'#7f63e0']]){poly(c,[[a-w,0],[a-w,-h*.75],[a,-h],[a+w,-h*.75],[a+w,0]],f);poly(c,[[a-w,0],[a-w,-h*.75],[a,-h],[a,0]],'#ffffff22')}
  else if(z.d==='cactus'){rr(c,-11,-96,22,96,11,'#3f7a4e');rr(c,-36,-66,14,34,7,'#3f7a4e');rr(c,-36,-42,30,13,6,'#3f7a4e');rr(c,22,-80,14,36,7,'#356a43');rr(c,6,-56,30,13,6,'#356a43');rr(c,-6,-90,5,84,2,'#ffffff22')}
  else if(z.d==='pine'){rr(c,-6,-20,12,20,2,'#3a2a26');for(let i=0;i<4;i++){const h=-14-i*27,w=42-i*9;poly(c,[[-w,h],[w,h],[sw*.3*i,h-44]],'#1f5570');poly(c,[[-w*.55,h-19],[w*.55,h-19],[sw*.3*i,h-44]],'#eaf8ff')}}
  else if(z.d==='mill'){poly(c,[[-17,0],[17,0],[11,-92],[-11,-92]],'#f0e2c4');poly(c,[[-15,-90],[15,-90],[0,-114]],'#c9553d');rr(c,-6,-24,12,24,5,'#7a4a22');c.translate(0,-88);c.rotate(t*.6);for(let i=0;i<4;i++){c.rotate(Math.PI/2);rr(c,-2,-58,4,58,1,'#6b4a2b');rr(c,2,-56,13,40,1,'#ffffffdd')}}
  else if(z.d==='palm'){c.strokeStyle='#8a5a34';c.lineWidth=10;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-10,-60,12,-112);c.stroke();for(let i=0;i<6;i++){const g=-2.9+i*.55+sw*.02;c.strokeStyle=i%2?'#2e9a5f':'#237a4d';c.lineWidth=9;c.beginPath();c.moveTo(12,-112);c.quadraticCurveTo(12+Math.cos(g)*34,-128+Math.sin(g)*22,12+Math.cos(g)*58,-104+Math.sin(g)*22);c.stroke()}ell(c,8,-106,6,6,'#7a4a22');ell(c,17,-104,6,6,'#8a5a34')}
  else if(z.d==='tower'){rr(c,-24,-132,48,132,2,'#241636');for(let i=0;i<4;i++)rr(c,-28+i*15,-146,10,18,1,'#241636');poly(c,[[-20,-144],[20,-144],[0,-186]],'#4a1f3a');c.globalAlpha=.7+.3*Math.sin(t*5+x);rr(c,-6,-108,12,20,6,'#ffb547');rr(c,-6,-60,12,20,6,'#ff7a45')}
  c.restore()}
/* kulrang hudud: kunning ishlari bajarilgani sari rangga kiradi */
function gray(c,W,H,col){if(col>=1)return;c.save();c.globalCompositeOperation='saturation';c.globalAlpha=.94*(1-col);c.fillStyle='#808080';c.fillRect(0,0,W,H);c.restore();c.fillStyle=`rgba(12,16,28,${.3*(1-col)})`;c.fillRect(0,0,W,H)}
function hero0(c,x,y,u,t,o={}){ // u — balandlik birligi (≈1/100 qahramon bo'yi)
  c.save();c.translate(x,y);c.scale(u,u);const b=Math.sin(t*3)*1.6,run=o.run?Math.sin(t*14):0,dark=o.dark,sk=dark?'#5b4f7a':'#ffd9b3',cape=dark?'#1c1730':eqc('c','#e2483d'),suit=dark?'#2a2342':'#3b4a7a',wp=dark?'#8f6bff':eqc('w','#dfe7f2');
  c.globalAlpha=.3;ell(c,0,1,26,5,'#000');c.globalAlpha=o.a??1;
  // plash
  const f=Math.sin(t*4)*5+(o.run?12:0);c.beginPath();c.moveTo(-9,-56+b);c.quadraticCurveTo(-30-f,-36,-30-f*1.3,-9);c.quadraticCurveTo(-18-f*.5,-14,-5,-10);c.lineTo(8,-55+b);c.closePath();c.fillStyle=cape;c.fill();
  // oyoq
  rr(c,-12+run*7,-18,10,18-Math.max(0,run*4),4,'#232b45');rr(c,3-run*7,-18,10,18-Math.max(0,-run*4),4,'#1b2238');
  // tana
  rr(c,-15,-54+b,30,38,11,suit);rr(c,-15,-29+b,30,5,2,dark?'#6b4bd0':'#ffb547');ell(c,0,-26.5+b,4,4,dark?'#fff':'#fff1c9');
  // bosh
  ell(c,1,-74+b,21,20,sk);c.beginPath();c.arc(1,-77+b,21,Math.PI*1.02,Math.PI*1.98);c.quadraticCurveTo(10,-84+b,-4,-82+b);c.quadraticCurveTo(-14,-80+b,-20,-74+b);c.fillStyle=dark?'#120e22':'#2b2026';c.fill();
  const bl=(t%3.7)<.12?.5:5;ell(c,7,-72+b,2.6,bl*.7,dark?'#ff5c8a':'#1c1f2b');ell(c,16,-72+b,2.4,bl*.7,dark?'#ff5c8a':'#1c1f2b');
  if(!dark){c.strokeStyle='#a45b43';c.lineWidth=1.6;c.beginPath();c.arc(12,-66+b,3.4,.2,2.6);c.stroke()}
  const h=dark?null:G().eq.h;
  if(h==='h1'){c.beginPath();c.arc(1,-79+b,23,Math.PI,0);c.closePath();c.fillStyle='#c3ccd9';c.fill();rr(c,-23,-81+b,47,6,3,'#8f9bb0');poly(c,[[-2,-101+b],[5,-101+b],[-12,-114+b],[-18,-108+b]],'#ff6b6b')}
  else if(h==='h2'){poly(c,[[-20,-84+b],[23,-84+b],[-6+Math.sin(t*2)*3,-126+b]],'#a77bff');rr(c,-27,-88+b,57,7,4,'#7d55d6');ell(c,2,-98+b,3,3,'#ffe066')}
  else if(h==='h3'||o.crown)poly(c,[[-15,-88+b],[-19,-106+b],[-8,-97+b],[1,-111+b],[10,-97+b],[21,-106+b],[17,-88+b]],'#ffd54a');
  else if(!dark)rr(c,-20,-85+b,42,5,2,'#ff7a45');
  // qurol
  c.save();c.translate(15,-42+b);c.rotate(o.sw??(.62+Math.sin(t*3)*.05));ell(c,0,0,5,5,sk);c.shadowColor=wp;c.shadowBlur=G().eq.w||dark?12:4;poly(c,[[-3,-8],[3,-8],[4,-50],[0,-58],[-4,-50]],wp);c.shadowBlur=0;rr(c,-9,-9,18,4,2,'#c98a2b');c.restore();
  if(!dark&&G().eq.p)pet(c,G().eq.p,-44,-78+Math.sin(t*2.4)*6,t);
  c.restore()}
function pet(c,p,px,py,t){if(p==='p1'){c.globalAlpha=.35;ell(c,px,py,17,17,'#ff9f43');c.globalAlpha=1;c.beginPath();c.moveTo(px,py-19-Math.sin(t*9)*3);c.quadraticCurveTo(px+15,py-2,px,py+12);c.quadraticCurveTo(px-15,py-2,px,py-19-Math.sin(t*9)*3);c.fillStyle='#ff8a3d';c.fill();ell(c,px,py+3,5.5,7,'#ffe066');ell(c,px-3,py,1.5,2,'#40210a');ell(c,px+3,py,1.5,2,'#40210a')}
    else{const wf=Math.sin(t*8)*6;ell(c,px-12,py,7,4+Math.abs(wf),'#b9d3ea');ell(c,px+12,py,7,4+Math.abs(wf),'#b9d3ea');ell(c,px,py,12,14,'#f2f9ff');ell(c,px-4,py-4,4,4,'#ffd54a');ell(c,px+4,py-4,4,4,'#ffd54a');ell(c,px-4,py-4,1.8,1.8,'#111');ell(c,px+4,py-4,1.8,1.8,'#111');poly(c,[[px-2,py],[px+2,py],[px,py+4]],'#ff9f43')}}
function eyeball(c,x,y,r,t,o){ell(c,x,y,r,r,'#fff');const a=o.look??Math.PI;ell(c,x+Math.cos(a)*r*.35,y+r*.05,r*.5,r*.5,'#16131f');ell(c,x+Math.cos(a)*r*.35-r*.15,y-r*.15,r*.16,r*.16,'#fff')}
function foe(c,F,x,y,u,t,o={}){c.save();c.translate(x,y);const q=1+Math.sin(t*2.6)*.03,sq=o.hurt||0;c.scale(u*(1+sq*.16)*(2-q),u*(1-sq*.14)*q);c.globalAlpha=.3*(o.a??1);ell(c,0,1,44,7,'#000');c.globalAlpha=o.a??1;
  const C=sq>.55?'#ffffff':F.c,D=sq>.55?'#ffdede':shade(F.c,-.32),L=sq>.55?'#fff':shade(F.c,.35),ang=o.ang||0;
  const horns=(y0,w)=>{if(F.horn){poly(c,[[-w,y0],[-w+13,y0-5],[-w-7,y0-27]],'#f4ead6');poly(c,[[w,y0],[w-13,y0-5],[w+7,y0-27]],'#f4ead6')}if(F.crown)poly(c,[[-20,y0-4],[-25,y0-26],[-11,y0-15],[0,y0-32],[11,y0-15],[25,y0-26],[20,y0-4]],'#ffd54a')};
  const brow=(y0,s)=>{c.strokeStyle='#16131f';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(-s-9,y0-6-ang*3);c.lineTo(-s+9,y0+1+ang*4);c.moveTo(s+9,y0-6-ang*3);c.lineTo(s-9,y0+1+ang*4);c.stroke()};
  const mouth=(y0,w)=>{c.beginPath();c.ellipse(0,y0,w,5+ang*7,0,0,Math.PI);c.fillStyle='#2a1020';c.fill();for(let i=-1;i<2;i+=2)poly(c,[[i*w*.5-4,y0],[i*w*.5+4,y0],[i*w*.5,y0+7]],'#fff')};
  if(F.k==='blob'){const w=Math.sin(t*2.6)*3;horns(-74,24);c.beginPath();c.moveTo(-50-w,0);c.bezierCurveTo(-58,-52,-34,-86,0,-86+w);c.bezierCurveTo(34,-86,58,-52,50+w,0);c.quadraticCurveTo(32,7,18,0);c.quadraticCurveTo(0,9,-18,0);c.quadraticCurveTo(-34,7,-50-w,0);c.fillStyle=C;c.fill();ell(c,-20,-64,11,7,L);ell(c,28,-22,7,7,D);ell(c,-34,-16,5,5,D);eyeball(c,-16,-46,12,t,o);eyeball(c,16,-46,12,t,o);brow(-58,16);mouth(-25,17)}
  else if(F.k==='eye'){const fy=-62+Math.sin(t*2)*6;for(let i=-2;i<3;i++){c.strokeStyle=D;c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(i*14,fy+26);c.quadraticCurveTo(i*18+Math.sin(t*3+i)*9,fy+46,i*15+Math.sin(t*3+i+1)*12,fy+60);c.stroke()}c.save();c.translate(0,fy+58);horns(-94,26);c.restore();ell(c,0,fy,42,40,C);ell(c,-16,fy-22,9,6,L);ell(c,0,fy,27,26,'#fff');ell(c,-9,fy+1,15,15,D);ell(c,-10,fy+1,7,9+ang*4,'#120d1a');ell(c,-14,fy-5,4,4,'#fff');c.beginPath();c.ellipse(0,fy-6-ang*-4,43,34,0,Math.PI*1.03,Math.PI*1.97);c.lineTo(38,fy-16+ang*6);c.lineTo(-38,fy-16+ang*6);c.fillStyle=C;c.fill()}
  else if(F.k==='ghost'){const fy=Math.sin(t*2)*5-8;c.translate(0,fy);horns(-92,22);c.beginPath();c.moveTo(-42,-6);c.lineTo(-42,-56);c.bezierCurveTo(-42,-112,42,-112,42,-56);c.lineTo(42,-6);for(let i=0;i<6;i++){const xx=42-(i+1)*14;c.quadraticCurveTo(xx+7,(i%2?-14:8)+Math.sin(t*5+i)*3,xx,-6)}c.closePath();c.fillStyle=C;c.fill();ell(c,-20,-80,9,8,L);ell(c,-52,-42+Math.sin(t*3)*4,11,8,C);ell(c,52,-42-Math.sin(t*3)*4,11,8,C);ell(c,-15,-60,9,12+ang*2,'#16131f');ell(c,15,-60,9,12+ang*2,'#16131f');ell(c,-17,-62,3,3,'#fff');ell(c,13,-62,3,3,'#fff');mouth(-37,14)}
  else if(F.k==='golem'){horns(-95,24);rr(c,-62,-62+Math.sin(t*2)*3,24,46,9,D);rr(c,38,-62-Math.sin(t*2)*3,24,46,9,D);rr(c,-30,-18,24,18,5,D);rr(c,6,-18,24,18,5,D);rr(c,-42,-70,84,56,13,C);rr(c,-28,-100,56,42,11,C);rr(c,-24,-97,18,7,3,L);poly(c,[[-20,-42],[-4,-54],[-9,-34],[8,-24],[-14,-26]],D);poly(c,[[20,-60],[32,-50],[24,-40]],D);eyeball(c,-13,-80,9,t,o);eyeball(c,13,-80,9,t,o);brow(-89,13);rr(c,-14,-69,28,5+ang*4,2,'#2a1020')}
  else if(F.k==='bat'){const fy=-60+Math.sin(t*3)*8,wf=Math.sin(t*9)*16;for(const s of[-1,1])poly(c,[[s*18,fy-8],[s*48,fy-34-wf],[s*82,fy-14-wf*.6],[s*66,fy-4-wf*.3],[s*56,fy+14],[s*42,fy+4],[s*24,fy+20]],D);for(const s of[-1,1])poly(c,[[s*8,fy-26],[s*28,fy-22],[s*25,fy-50]],D);if(F.horn)poly(c,[[-6,fy-28],[6,fy-28],[0,fy-52]],'#f4ead6');ell(c,0,fy,31,32,C);ell(c,-12,fy-17,8,6,L);eyeball(c,-12,fy-4,10,t,o);eyeball(c,12,fy-4,10,t,o);brow(fy-16,12);mouth(fy+12,12)}
  else if(F.k==='self'){c.scale(-1.12,1.12);hero(c,0,0,1,t,{dark:1,crown:1,a:o.a});if(sq>.55){c.globalAlpha=.6;ell(c,0,-50,34,54,'#fff')}}
  c.restore()}
function crystal(c,x,y,u,t,h=0){c.save();c.translate(x,y);c.scale(u*(1+h*.1),u*(1-h*.08));c.globalAlpha=.3;ell(c,0,1,46,7,'#000');c.globalAlpha=1;c.shadowColor='#7fe3ff';c.shadowBlur=18+Math.sin(t*3)*8;poly(c,[[-34,0],[-46,-30],[-30,-58],[-16,-30],[-14,0]],'#3aa7d9');poly(c,[[16,0],[18,-36],[34,-66],[46,-32],[36,0]],'#3a8fe0');poly(c,[[-22,0],[-26,-56],[0,-104],[26,-56],[22,0]],h>.5?'#fff':'#5fd0ff');c.shadowBlur=0;poly(c,[[-22,0],[-26,-56],[0,-104],[-4,-50],[-6,0]],'#a9ecff');c.restore()}

/* ---------- Bugun sahifasidagi jonli karta ---------- */
let cardRun=0;
function card(){if(weekIdx(todayD())<0)return '';const z=best(),I=info(z),m=I.mode,R=race();
  const sub=m==='rest'?'Bugun reja yo\'q — dam olish vohasi':m==='crystal'?(I.k===12?'Tiklanish haftasi':z===7?'Qal\'a olindi!':'Hudud ozod! 🎉'):m==='none'?'Bu hafta reja yo\'q — taktika qo\'shing':`${I.foe.n} · jon ${I.left}/${I.hp}`;
  return `<div class="gcard" onclick="Game.open()" role="button" aria-label="O'yinni ochish"><canvas id="gcv"></canvas><div class="gct"><b>${z===7?'🏰 ':DAYS_FULL[z]+' · '}${esc(I.zone.n)}</b><span>${esc(sub)}</span></div>
   <div class="gcb">${I.avail&&m!=='none'?`⚔️ ${I.avail} zarba — ${m==='fight'?'jangga!':'oltin yig\'ing'}`:'▶ O\'yin'}</div>${m==='fight'?`<div class="ghp"><i style="width:${I.left/I.hp*100}%"></i></div>`:''}</div>${R.plan?`<div class="grc" onclick="Game.open('xarita')">${track(R)}<span>${raceLine(R)}</span></div>`:''}`}
function track(R){const x=v=>(clamp(v,0,1)*100).toFixed(1);return `<div class="gtr" aria-hidden="true"><i style="width:${x(R.me)}%"></i><em style="left:${x(R.end)}%"></em><u style="left:${x(R.gh)}%">👤</u><b style="left:${x(R.me)}%">🏃</b></div>`}
function fit(cv){const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);const c=cv.getContext('2d');c.setTransform(d,0,0,d,0,0);return[c,r.width,r.height]}
function mountCard(){const cv=document.getElementById('gcv');if(!cv)return;const id=++cardRun,I=info(best());let[c,W,H]=fit(cv),last=0;
  const draw=ms=>{if(id!==cardRun||!cv.isConnected)return;if(!calm())requestAnimationFrame(draw);if(ms-last<33&&last)return;last=ms;if(ov)return;const t=ms/1000,gy=H*.84;bg(c,W,H,gy,I.zone,t,t*4);gray(c,W,H,I.col);hero(c,W*.22,gy,H/185,t);if(I.mode==='fight')foe(c,I.foe,W*.78,gy,H/190,t,{look:Math.PI});else if(I.mode!=='none')crystal(c,W*.76,gy,H/180,t)};
  requestAnimationFrame(draw)}

/* ---------- O'yin oynasi ---------- */
let ov=null,B=null,tab='jang';
const CSS=`.gcard{position:relative;height:148px;border-radius:20px;overflow:hidden;margin-bottom:12px;cursor:pointer;border:1px solid #ffffff1f}.gcard canvas{width:100%;height:100%;display:block}
.gct{position:absolute;left:12px;top:9px;display:flex;flex-direction:column;text-shadow:0 1px 5px #000c;font-size:13px}.gct span{font-size:12px;opacity:.92}.gcb{position:absolute;left:50%;bottom:9px;transform:translateX(-50%);background:linear-gradient(135deg,#ffc861,#ff8a3d);color:#1b1206;font-weight:700;font-size:13px;padding:6px 14px;border-radius:99px;white-space:nowrap}
.ghp{position:absolute;right:12px;top:14px;width:92px;height:8px;border-radius:9px;background:#0009;overflow:hidden}.ghp i{display:block;height:100%;background:linear-gradient(90deg,#ff5c5c,#ff9f43)}
.grc{margin:0 2px 14px;cursor:pointer;font-size:13px;color:#c4cbd8}.grc span{display:block;text-align:center}.gtr{position:relative;height:10px;border-radius:9px;background:#ffffff14;margin:32px 12px 8px}.gtr i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#ffc861,#ff7a45)}.gtr b,.gtr u{position:absolute;bottom:3px;transform:translateX(-50%) scaleX(-1);font-size:20px;line-height:1;text-decoration:none}.gtr u{opacity:.75;filter:grayscale(1) brightness(1.6);font-size:17px}.gtr em{position:absolute;top:-4px;width:3px;height:18px;border-radius:2px;background:#3ddc97}
.gmap{position:relative;margin:4px auto 0;max-width:420px}.gmap svg{position:absolute;inset:0;width:100%;height:100%}.gz{position:absolute;display:flex;align-items:center;gap:10px;background:none;border:0;color:#fff;text-align:left;padding:0;transform:translateY(-50%)}.gz span{white-space:nowrap}.gz canvas{width:84px;height:84px;border-radius:50%;border:4px solid #ffffff33;flex:none}.gz.r{flex-direction:row-reverse;text-align:right}.gz.win canvas{border-color:#3ddc97}.gz.now canvas{border-color:#ffb547;box-shadow:0 0 20px #ffb547aa}.gz.lock{opacity:.7}.gz b{font-size:14.5px;display:block}.gz small{font-size:12.5px;color:#c4cbd8}.gz.c canvas{width:112px;height:112px;border-radius:26px}.gtok{position:absolute;transform:translate(-50%,-100%);width:52px;height:52px;pointer-events:none}
.g12{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.g12 div{background:#ffffff0d;border-radius:14px;padding:8px 4px;text-align:center;font-size:12px}.g12 canvas{width:52px;height:52px}.g12 .fut canvas{filter:brightness(.25)}.g12 .now{outline:2px solid #ffb547}
.game{position:fixed;inset:0;z-index:19;background:#0b0d13;color:#fff;display:flex;flex-direction:column;user-select:none;-webkit-user-select:none;touch-action:manipulation;font-family:var(--b,inherit)}
.game .stage{position:relative;flex:1;min-height:0;overflow:hidden}.game .stage>canvas{position:absolute;inset:0;width:100%;height:100%}
.gtop{position:absolute;left:0;right:0;top:0;padding:calc(10px + env(safe-area-inset-top)) 12px 0;display:flex;gap:8px;align-items:center;z-index:2}.gtop .p{background:#0008;border-radius:99px;padding:7px 12px;font-weight:700;font-size:14px}.gtop button{width:44px;height:44px;border-radius:50%;border:0;background:#0008;color:#fff;font-size:17px}
.gfoe{position:absolute;left:16px;right:16px;top:calc(66px + env(safe-area-inset-top));text-align:center;text-shadow:0 1px 6px #000c;z-index:1;pointer-events:none}.gfoe b{font-family:var(--h);font-size:20px}.gbar{height:14px;border-radius:9px;background:#000a;border:2px solid #fff3;overflow:hidden;margin:6px auto 4px;max-width:330px}.gbar i{display:block;height:100%;background:linear-gradient(90deg,#ff4d5e,#ff9f43);transition:width .35s}
.gctl{background:#11141d;padding:12px 14px;min-height:150px;display:flex;flex-direction:column;gap:10px;justify-content:center}.gst{display:flex;justify-content:space-between;font-size:14px;font-weight:600}.gmsg{text-align:center;font-size:13.5px;color:#c4cbd8;min-height:19px}
.ghit{height:62px;border:0;border-radius:18px;font-size:19px;font-weight:800;font-family:var(--h);background:linear-gradient(135deg,#ffc861,#ff7a45);color:#1b1206;box-shadow:0 5px 0 #a8481f}.ghit:active{transform:translateY(4px);box-shadow:0 1px 0 #a8481f}.ghit.blk{background:linear-gradient(135deg,#7fe3ff,#4c8dff);box-shadow:0 5px 0 #234a99}.ghit:disabled{filter:grayscale(1) brightness(.6)}
.gnav{display:flex;background:#0b0d13;padding:6px 10px calc(8px + env(safe-area-inset-bottom));gap:8px}.gnav button{flex:1;height:46px;border:0;border-radius:13px;background:none;color:#97a0b3;font-weight:700;font-size:14px}.gnav .on{background:#ffffff14;color:#fff}
.gpg{position:absolute;inset:0;overflow:auto;padding:calc(66px + env(safe-area-inset-top)) 16px 20px;background:linear-gradient(#141a2c,#0b0d13)}.gpg h3{font-family:var(--h);margin:14px 0 8px}
.gshop{display:grid;grid-template-columns:1fr 1fr;gap:10px}.gshop button{background:#ffffff0d;border:2px solid #ffffff14;border-radius:16px;color:#fff;padding:12px 10px;text-align:left;font-size:13.5px;min-height:92px}.gshop .eq{border-color:#3ddc97}.gshop i{display:block;width:26px;height:26px;border-radius:9px;margin-bottom:7px}.gshop small{color:#ffc861;font-weight:700;font-size:13px}
.gn{display:flex;align-items:center;gap:12px;padding:9px 0}.gn .o{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;font-size:20px;background:#ffffff12;border:3px solid #ffffff22;flex:none}.gn.now .o{border-color:#ffb547;box-shadow:0 0 16px #ffb54788}.gn.win .o{border-color:#3ddc97;background:#3ddc9726}.gn.fut{opacity:.5}.gn small{display:block;color:#a9b2c4;font-size:12.5px}
.gwin{position:absolute;inset:0;display:grid;place-items:center;background:#000a;z-index:3;text-align:center;padding:24px}.gwin .bx{background:#1a1f2e;border:2px solid #ffc861;border-radius:24px;padding:22px;max-width:320px}.game button{font-family:inherit}.game .ghit{font-family:var(--h)}.gtop{background:linear-gradient(#0b0d13cc,#0b0d1300);padding-bottom:14px}body:has(.game) .toast{bottom:auto;top:calc(76px + env(safe-area-inset-top))}.gwin h2{font-family:var(--h);margin:4px 0 8px}`;
{const st=document.createElement('style');st.textContent=CSS;document.head.append(st)}
function open(t='jang',z=best()){if(ov||weekIdx(todayD())<0)return;ensureWeek(weekIdx(todayD()));tab=t;ov=document.createElement('div');ov.className='game';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','O\'yin');
  ov.innerHTML=`<div class="stage"><canvas></canvas><div class="gtop"><button id="gx" aria-label="Yopish">✕</button><span style="flex:1"></span><span class="p" id="gg"></span><button id="gm" aria-label="Ovoz"></button></div><div class="gfoe" id="gf"></div><div id="gp"></div></div>
   <div class="gctl" id="gc"><div class="gst"><span id="gh"></span><span id="gs"></span></div><div class="gmsg" id="gt" aria-live="polite"></div><button class="ghit" id="gb"></button></div>
   <div class="gnav"><button data-g="jang">⚔️ Jang</button><button data-g="xarita">🗺 Xarita</button><button data-g="dokon">🛒 Do'kon</button></div>`;
  document.body.append(ov);document.body.style.overflow='hidden';
  const q=s=>ov.querySelector(s);q('#gx').onclick=close;q('#gm').onclick=sNext;
  ov.querySelectorAll('.gnav button').forEach(b=>b.onclick=()=>{if(B.st==='idle'||tab!=='jang'){tab=b.dataset.g;tab==='jang'?enter(B.I.z):page()}});
  q('#gb').addEventListener('pointerdown',e=>{e.preventDefault();tap()});q('.stage>canvas').addEventListener('pointerdown',()=>{if(B.st==='aim'||B.st==='foe')tap()});
  addEventListener('keydown',onKey);addEventListener('resize',onSize);
  B={st:'idle',at:0,t:0,n:0,chain:0,parts:[],nums:[],shake:0,hurt:0,hx:0,fa:1,msg:'',last:0,I:info(z)};onSize();page();music();if(tab==='jang')enter(z);requestAnimationFrame(loop)}
function enter(z){tab='jang';B.I=info(z);B.col=undefined;B.chain=0;B.fa=1;B.st='idle';B.nums=[];say();page();if(B.I.mode==='fight'&&B.I.avail){const n='v'+B.I.vi;setTimeout(()=>{if(B&&B.I.z===z)voice(n)},350)}payRace()}
function payRace(){const R=race();if(!ov||!R.won||R.paid||ov.querySelector('.gwin'))return;R.r.race=1;G().gold+=60;save();snd('win');box('🏁',R.real?'O\'zingizdan o\'zdingiz!':'Maqsaddan o\'tdingiz!',`${R.real?`O'tgan hafta ${Math.round(R.end*100)}% edi, bu hafta allaqachon ${Math.round(R.me*100)}%.`:'Haftalik 85% maqsad ortda qoldi.'}<br>🪙 +60`,()=>{})}
function box(ic,h,txt,cb,alt){const d=document.createElement('div');d.className='gwin';d.innerHTML=`<div class="bx"><div style="font-size:44px">${ic}</div><h2>${esc(h)}</h2><div style="font-size:14.5px;line-height:1.5">${txt}</div><button class="ghit" style="width:100%;margin-top:16px">${alt||'Davom etish'}</button></div>`;ov.querySelector('.stage').append(d);d.querySelector('button').onclick=()=>{d.remove();cb();hud()}}
function close(){if(!ov)return;ov.remove();ov=null;B=null;music();if(vo)try{vo.s.stop()}catch(e){}document.body.style.overflow='';removeEventListener('keydown',onKey);removeEventListener('resize',onSize);save();render()}
function onKey(e){if(e.key==='Escape')close();else if(e.key===' '||e.key==='Enter'){if(tab==='jang'&&!e.target.closest?.('.gnav,.gtop,.gwin')){e.preventDefault();if(!e.repeat)tap()}}}
function onSize(){if(ov){[B.c,B.W,B.H]=fit(ov.querySelector('.stage>canvas'))}}
function say(m){const I=B.I;B.msg=m||({none:'Avval «Hafta» bo\'limida taktika qo\'shing.',lock:'Bu hudud o\'z kunida ochiladi.',rest:'Reja yo\'q kun — kuch yig\'ing.'})[I.mode]||(!I.avail?(I.z===7?'Hududlarni ozod qiling: har biri qal\'aga 3 zarba beradi.':I.mode==='crystal'?'Bu hudud ozod. Xaritadan keyingisini tanlang.':'Zarba tugadi. Hayotda bitta ish bajaring — ⚔️ keladi.'):I.mode==='fight'&&!hearts()?'Jon tugadi. Suv, uyqu yoki sport belgilang — ❤️ qaytadi.':I.mode==='crystal'?'Billurni uring — har zarba oltin beradi.':I.foe.s)}
function hud(){if(!ov)return;const I=B.I,q=s=>ov.querySelector(s),h=hearts(),b=q('#gb');q('#gg').textContent='🪙 '+G().gold;q('#gm').textContent=sIcon();
  q('#gh').textContent='❤️'.repeat(h)+'🖤'.repeat(Math.max(0,3-h));q('#gs').textContent='⚔️ '+I.avail+' zarba'+(B.chain?` · aniq ×${B.chain}`:'');q('#gt').textContent=B.msg;
  const wh=I.z===7?'🏰 '+I.zone.n:I.zone.ic+' '+DAYS_FULL[I.z]+' · '+I.zone.n;
  q('#gf').innerHTML=tab!=='jang'?'':`<small>${esc(wh)}</small><br>`+(I.mode==='fight'?`<b>${esc(I.foe.n)}</b><div class="gbar"><i style="width:${I.left/I.hp*100}%"></i></div><small>${I.left} / ${I.hp}${I.z===7?` · ozod hududlar ${I.won}/${I.P}`:''}</small>`:`<b>${({crystal:I.k===12?'Tiklanish vohasi':I.z===7?'Qal\'a olindi':'Hudud ozod',rest:'Dam olish vohasi',lock:'Hali ochilmagan',none:'Sokinlik'})[I.mode]}</b>`);
  const ok=['fight','crystal'].includes(I.mode)||I.mode==='rest'&&I.avail,can=I.avail>0&&ok&&(I.mode!=='fight'||h>0);b.className='ghit'+(B.st==='foe'?' blk':'');b.disabled=B.st==='idle'?!can:!(B.st==='aim'||B.st==='foe');b.textContent=B.st==='foe'?'🛡 TO\'SISH!':B.st==='aim'?'⚔️ URISH!':B.chain>=3?'🌟 SUPER ZARBA':'⚔️ Zarba berish'}
function page(){const p=ov.querySelector('#gp');ov.querySelectorAll('.gnav button').forEach(b=>b.classList.toggle('on',b.dataset.g===tab));ov.querySelector('#gc').style.display=tab==='jang'?'':'none';p.innerHTML='';onSize();
  if(tab==='xarita')mapPage(p);
  else if(tab==='dokon'){const g=G();p.innerHTML=`<div class="gpg"><canvas id="gpv" style="width:100%;height:170px;border-radius:18px"></canvas>${Object.keys(TN).map(t=>`<h3>${TN[t]}</h3><div class="gshop">${SHOP.filter(x=>x.t===t).map(x=>`<button data-s="${x.id}" class="${g.eq[t]===x.id?'eq':''}"><i style="background:${x.c}"></i>${esc(x.n)}<br><small>${g.eq[t]===x.id?'✓ Kiyilgan':g.own.includes(x.id)?'Kiyish':'🪙 '+x.p}</small></button>`).join('')}</div>`).join('')}<div style="font-size:13px;color:#a9b2c4;margin-top:14px">Buyumlar faqat ko'rinish uchun. Kuch faqat bajargan ishlaringizdan keladi.</div></div>`;
    p.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>buy(b.dataset.s));B.pv=fit(p.querySelector('#gpv'))}
  if(tab!=='dokon')B.pv=null;hud()}
function mapPage(p){const I=B.I,w=weekIdx(todayD()),td=dayIdx(todayD()),R=race(),c0=cyc(w).c*CYC,W=Math.min(420,(ov.clientWidth||360)-32),ST=104,HH=ST*7+150,pt=i=>i===7?[W*.3,74]:[i%2?W-54:54,HH-60-i*ST];
  // yo'l: dushanba pastda, qal'a tepada
  const P=[...Array(8).keys()].map(pt),seg=i=>{const[a,b]=P[i],[x,y]=P[i+1];return[[a,b],[a,b-ST*.6],[x,y+ST*.6],[x,y]]},at=v=>{const q=clamp(v,0,.9999)*7,i=Math.floor(q),t=q-i,[a,b,c,d]=seg(i),m=1-t;return[0,1].map(k=>m*m*m*a[k]+3*m*m*t*b[k]+3*m*t*t*c[k]+t*t*t*d[k])};
  const dd=`M${P[0]}`+P.slice(0,7).map((_,i)=>{const s=seg(i);return` C${s[1]} ${s[2]} ${s[3]}`}).join(''),me=at(R.me),gh=at(R.gh);
  p.innerHTML=`<div class="gpg"><h3 style="margin-top:4px">🗺 Bu haftaning yo'li</h3><div style="font-size:14px;color:#ffd98a">${raceLine(R)||'Taktika qo\'shsangiz, poyga boshlanadi.'}</div><div style="font-size:12.5px;color:#a9b2c4;margin-top:3px">${R.real?`Soya — o'tgan haftadagi o'zingiz (jami ${Math.round(R.end*100)}%).`:'Soya — 85% maqsad. Keyingi haftadan o\'zingiz bilan poyga boshlanadi.'}</div>
   <div class="gmap" style="width:${W}px;height:${HH}px"><svg viewBox="0 0 ${W} ${HH}"><path d="${dd}" fill="none" stroke="#0007" stroke-width="20" stroke-linecap="round"/><path d="${dd}" fill="none" stroke="#8a93ab" stroke-width="13" stroke-linecap="round"/><path d="${dd}" pathLength="100" stroke-dasharray="${R.me*100} 200" fill="none" stroke="#ffb547" stroke-width="13" stroke-linecap="${R.me?'round':'butt'}"/><path d="${dd}" fill="none" stroke="#fff8" stroke-width="2" stroke-dasharray="3 10"/></svg>
   ${P.map(([x,y],i)=>{const z=info(i,w),st=i===7?(z.r.win?'win':z.avail&&z.mode==='fight'?'now':''):i>td?'lock':z.r.win?'win':i===td?'now':'',rt=i!==7&&i%2;
     const sub=i===7?(z.r.win?'🏆 Olindi':z.P?`${z.foe.n} · ${z.won}/${z.P} hudud`:'Reja yo\'q'):i>td?'🔒 '+(z.P?z.P+' ta ish kutmoqda':'dam olish'):z.r.win?'🏆 Ozod':!z.P?'🌴 Dam olish':z.avail?`⚔️ ${z.avail} zarba bor`:`${Math.round(z.col*100)}% rangga kirdi`;
     return `<button class="gz ${st} ${rt?'r':''} ${i===7?'c':''}" data-z="${i}" style="top:${y}px;${rt?`right:${W-x-46}px`:i===7?`left:${x-60}px`:`left:${x-46}px`}"><canvas data-c="${i}"></canvas><span><b>${i===7?'Qora qal\'a':DAYS_FULL[i]}</b><small>${esc(sub)}</small></span></button>`}).join('')}
   ${R.plan?`<canvas class="gtok" data-k="1" style="left:${gh[0]-(Math.abs(R.me-R.gh)<.05?22:0)}px;top:${gh[1]+6}px;filter:brightness(2.1) drop-shadow(0 0 3px #b9a5ff) drop-shadow(0 0 7px #9f7bff)"></canvas><canvas class="gtok" data-k="0" style="left:${me[0]+(Math.abs(R.me-R.gh)<.05?18:0)}px;top:${me[1]+8}px"></canvas>`:''}</div>
   <h3>👑 12 hafta — 12 bosh maxluq</h3><div class="g12">${FOES.map((f,k)=>{const x=c0+k,g=G().w[x]||{},now=x===w,win=g.win||(g.b&&g.b.win);return`<div class="${now?'now':x>w?'fut':''}"><canvas data-f="${k}"></canvas><br>${win?'🏆 ':now?'⚔️ ':x<w?'💨 ':''}${x>w?(k+1)+'-hafta':esc(f.n)}</div>`}).join('')}</div></div>`;
  p.querySelectorAll('[data-c]').forEach(v=>{const i=+v.dataset.c,z=info(i,w),[c,a,b]=fit(v),y=b*.86;bg(c,a,b,y,z.zone,i*2,i*90);gray(c,a,b,z.col);if(z.mode==='fight'&&i<=td||i===7&&!z.r.win&&z.P)foe(c,z.foe,a*.5,y,b/150,1)});
  p.querySelectorAll('[data-f]').forEach(v=>{const[c,a,b]=fit(v);foe(c,FOES[+v.dataset.f],a/2,b*.95,b/130,1)});
  const tok=()=>p.querySelectorAll('[data-k]').forEach(v=>{const[c,a,b]=fit(v);hero(c,a*.5,b*.96,b/118,1,v.dataset.k==='1'?{dark:1,w:0}:{w:0})});tok();if(!im('h0'))IMG.h0.addEventListener('load',tok);
  p.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>enter(+b.dataset.z));const n=p.querySelector('.gz.now')||p.querySelector(`[data-z="${td}"]`);if(n)n.scrollIntoView({block:'center'})}
function buy(id){const x=SHOP.find(z=>z.id===id),g=G();if(!x)return;if(g.own.includes(id))g.eq[x.t]=g.eq[x.t]===id?null:id;else if(g.gold>=x.p){g.gold-=x.p;g.own.push(id);g.eq[x.t]=id;snd('win')}else{toast('🪙 Yana '+(x.p-g.gold)+' oltin kerak');return}
  save();const y=ov.querySelector('.gpg').scrollTop;page();ov.querySelector('.gpg').scrollTop=y}
function go2(st){B.st=st;B.at=B.t;hud()}
const mark=()=>.5+.5*Math.sin((B.t-B.at)*(3.4+Math.min(3,B.n*.25))-Math.PI/2);
function tap(){if(!B||tab!=='jang'||ov.querySelector('.gwin'))return;
  if(B.st==='idle'){const I=B.I=info(B.I.z);if(!I.avail||I.mode==='none'||I.mode==='lock'||(I.mode==='fight'&&!hearts())){say();hud();return}B.msg='Belgi yashil joyga kelganda bosing!';snd('tick');go2('aim')}
  else if(B.st==='aim'){if(B.t-B.at<.15)return;strike(Math.abs(mark()-.5)<.13)}
  else if(B.st==='foe'&&B.tapAt==null){B.tapAt=B.t-B.at;B.ok=Math.abs(B.tapAt-B.dur)<.2;if(B.ok)foeHit()}}
/* zarba darhol saqlanadi: o'yin yopilib qolsa ham ikki marta hisoblanmaydi */
function strike(good){const I=B.I,g=G(),sup=B.chain>=3,m=combo().tier.m;B.good=good;B.sup=sup;B.dmg=sup?15:good?12:10;I.r.used++;
  if(I.mode==='fight'){I.r.dmg+=B.dmg;B.gold=Math.round((good?3:1)*m)}else B.gold=Math.round((sup?10:good?7:5)*m);
  B.kill=I.mode==='fight'&&I.r.dmg>=I.hp;if(B.kill){I.r.win=true;if(I.z===7)G().w[I.w].win=true;B.gold+=I.z===7?150:30}
  g.gold+=B.gold;B.chain=sup?0:good?B.chain+1:0;B.n++;save();B.hitDone=false;if(sup)voice('olga');B.msg=sup?'🌟 SUPER!':good?'Aniq zarba!':'Yaxshi!';go2('hit')}
function foeHit(){const k=dayKey(0);if(B.ok){G().gold+=2;B.msg='🛡 To\'sdingiz! +2 oltin';snd('block');buzz(15);burst(B.W*.3,B.gy-70,'#7fe3ff',14)}else{G().lost[k]=(G().lost[k]||0)+1;B.chain=0;B.shake=9;B.hh=1;B.msg='Oh! Bitta jon ketdi.';snd('hurt');buzz([50,30,50]);burst(B.W*.27,B.gy-50,'#ff5c5c',12)}
  save();B.I=info(B.I.z);go2('rest')}
function burst(x,y,c,n){if(calm())n=Math.min(n,5);for(let i=0;i<n;i++){const a=R(0,6.28),v=R(60,330);B.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-90,l:R(.35,.9),m:.9,r:R(2,5.5),c})}}
function victory(){snd('win');buzz([60,40,60,40,120]);const I=B.I,w=I.w,back=()=>{B.fa=1;B.I=info(I.z);say();go2('idle');payRace()};
  if(I.z===7){const rw=(S.R[w]||{}).rew,p=weekStat(w,dayIdx(todayD())).pct;return box('🏰',I.foe.n+' yengildi!',`Qal'a sizniki. Uni qilich emas, shu hafta bajargan ishlaringiz oldi.<br>🪙 +${B.gold}${rw&&p>=.85?`<br>🎁 Mukofotingiz ochildi: <b>${esc(rw)}</b>`:''}`,back)}
  const c=info(7),go=c.mode==='fight'&&c.avail;box(I.zone.ic,I.zone.n+' ozod!',`${DAYS_FULL[I.z]} maxluqi «${esc(I.foe.n)}» yengildi.<br>🪙 +${B.gold} · 🏰 qal'aga +3 zarba`,()=>{if(go)enter(7);else back()},go?'🏰 Qal\'aga hujum':'')}
function loop(ms){if(!ov)return;requestAnimationFrame(loop);const dt=Math.min(.05,B.last?(ms-B.last)/1000:.016);B.last=ms;B.t+=dt;const t=B.t,e=t-B.at,{c,W,H,I}=B;
  if(B.pv){const[pc,pw,ph]=B.pv;bg(pc,pw,ph,ph*.86,I.zone,t,t*10);hero(pc,pw/2,ph*.88,ph/158,t)}
  if(tab!=='jang')return;
  const gy=B.gy=H*.84,u=Math.min(W/285,H/400),hx0=W*.23,fx=W*.72;let hx=hx0,sw,run=false,ang=0,ex=fx;
  B.hurt=Math.max(0,B.hurt-dt*4);B.hh=Math.max(0,(B.hh||0)-dt*3);B.shake=Math.max(0,B.shake-dt*28);
  if(B.st==='hit'){const T=B.sup?.34:.2;if(e<T){const k=e/T;hx=hx0+(fx-hx0-62*u)*k*k;run=true;sw=-1.3}else{if(!B.hitDone){B.hitDone=true;B.hurt=1;B.shake=B.sup?16:B.good?9:5;snd(B.sup?'super':B.good?'crit':'hit');buzz(B.sup?[30,20,60]:B.good?35:18);burst(fx,gy-60*u,B.sup?'#ffe066':I.mode!=='fight'?'#7fe3ff':I.foe.c==='#3a3350'?'#8f6bff':I.foe.c,B.sup?44:B.good?26:14);
        B.nums.push({x:fx,y:gy-120*u,l:1.1,s:I.mode==='fight'?'-'+B.dmg:'+'+B.gold,c:B.sup?'#ffe066':B.good?'#ffb547':'#fff',z:B.sup?44:B.good?36:28});B.nums.push({x:hx0,y:gy-130*u,l:1.2,s:'🪙+'+B.gold,c:'#ffd54a',z:18});snd('coin');B.I=info(I.z);if(B.kill)B.I={...I,left:0,avail:B.I.avail};hud()}
      const k=clamp((e-T-.16)/.26,0,1);hx=hx0+(fx-hx0-62*u)*(1-k);sw=k<.15?1.9:.62;run=k>0&&k<1;
      if(B.kill){B.fa=clamp(1-(e-T)/.9,0,1);if(e>T+.05&&Math.random()<.4)burst(fx+R(-30,30),gy-R(10,90)*u,'#ffd54a',3)}
      if(e>T+(B.kill?1.25:.5)){if(B.kill){go2('win');victory()}else if(I.mode==='fight'&&B.n%2===0){B.dur=R(.85,1.35);B.tapAt=null;B.ok=false;B.msg='Hujum! Halqa yopilganda to\'sing';go2('foe')}else{B.I=info(I.z);say(B.I.avail?B.msg:'');go2('idle')}}}}
  else if(B.st==='foe'){const k=clamp(e/B.dur,0,1);ang=k;ex=fx+Math.sin(k*3)*10*u;if(e>B.dur-.12)ex=fx-(fx-hx0-54*u)*clamp((e-B.dur+.12)/.14,0,1);if(e>B.dur+(B.tapAt==null?.2:.03)&&!B.ok)foeHit()}
  else if(B.st==='rest'){ex=hx0+54*u+(fx-hx0-54*u)*clamp(e/.35,0,1);if(e>.75){say(B.I.avail&&hearts()?B.msg:'');go2('idle')}}
  c.save();if(B.shake&&!calm())c.translate(R(-1,1)*B.shake,R(-1,1)*B.shake);bg(c,W,H,gy,I.zone,t,t*5);B.col=(B.col??I.col)+(I.col-(B.col??I.col))*Math.min(1,dt*2.5);gray(c,W,H,B.col);
  if(I.mode==='fight'||B.fa<1&&B.st!=='idle')foe(c,I.foe,ex,gy,u*1.12,t,{hurt:B.hurt,ang,a:B.st==='win'?0:B.fa});else if(I.mode==='crystal'||I.mode==='rest')crystal(c,fx,gy,u,t,B.hurt);
  c.save();if(B.hh>.3)c.filter='brightness(1.7)';hero(c,hx,gy,u,t,{sw,run});c.restore();
  if(B.st==='hit'&&B.hitDone&&e<.55){c.globalAlpha=clamp((.55-e)*3,0,1);c.strokeStyle=eqc('w','#fff');c.lineWidth=(B.sup?16:9)*u;c.lineCap='round';c.beginPath();c.arc(fx-14*u,gy-55*u,52*u,-1.7,1.1);c.stroke();c.globalAlpha=1}
  if(B.st==='foe'&&B.tapAt==null){const r=(26+70*(1-clamp(e/B.dur,0,1)))*u;c.lineWidth=4;c.strokeStyle='#fff9';c.beginPath();c.arc(hx0,gy-50*u,26*u,0,7);c.stroke();c.strokeStyle=e>B.dur-.2?'#3ddc97':'#ff5c5c';c.lineWidth=6;c.beginPath();c.arc(hx0,gy-50*u,r,0,7);c.stroke()}
  B.parts=B.parts.filter(p=>(p.l-=dt)>0);for(const p of B.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=520*dt;c.globalAlpha=clamp(p.l*2,0,1);ell(c,p.x,p.y,p.r,p.r,p.c)}c.globalAlpha=1;
  c.textAlign='center';B.nums=B.nums.filter(n=>(n.l-=dt)>0);for(const n of B.nums){n.y-=46*dt;c.globalAlpha=clamp(n.l*2,0,1);c.font=`800 ${n.z}px Mont,sans-serif`;c.lineWidth=5;c.strokeStyle='#000a';c.strokeText(n.s,n.x,n.y);c.fillStyle=n.c;c.fillText(n.s,n.x,n.y)}c.globalAlpha=1;c.restore();
  if(B.st==='aim'){const bw=Math.min(300,W-50),x=(W-bw)/2,y=H-34;rr(c,x-4,y-4,bw+8,24,12,'#000b');rr(c,x,y,bw,16,8,'#454d63');rr(c,x+bw*.37,y,bw*.26,16,4,'#3ddc97');rr(c,x+bw*mark()-3,y-8,6,32,3,'#fff')}}
return{_snd:()=>({mus:!!mus,vo:!!vo,bufs:Object.keys(buf)}),card,mountCard,race,enter,open,close,info,hearts,tap,avail:()=>info().avail,isOpen:()=>!!ov,_b:()=>B,_mark:mark,FOES,_draw:{bg,foe,hero,crystal,gray,ZONES,CASTLE}}})();
