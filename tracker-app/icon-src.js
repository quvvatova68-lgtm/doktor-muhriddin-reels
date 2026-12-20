// Ilova ikonkasi va splash ekranini chizuvchi skript (Playwright). Natija: legacy.png, round.png, fg.png, bg.png, splash.png
const {chromium}=require('playwright');
const F=require('fs').readFileSync(__dirname+'/www/fonts/montserrat-latin-wght-normal.woff2').toString('base64');const FD='data:font/woff2;base64,'+F;
// mark: ring + spark + check, in a 100x100 box centered at 50,50
function mark(){const r=34,c=2*Math.PI*r,v=.82,a=-Math.PI/2+2*Math.PI*v,ex=50+r*Math.cos(a),ey=50+r*Math.sin(a);
return `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd56b"/><stop offset=".55" stop-color="#ffa64a"/><stop offset="1" stop-color="#ff6a3d"/></linearGradient>
<linearGradient id="k" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6ff5bb"/><stop offset="1" stop-color="#1fb378"/></linearGradient>
<filter id="gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2"/></filter></defs>
<circle cx="50" cy="50" r="${r}" fill="none" stroke="#ffffff14" stroke-width="11"/>
<circle cx="50" cy="50" r="${r}" fill="none" stroke="url(#g)" stroke-width="11" stroke-linecap="round" stroke-dasharray="${c*v} ${c}" transform="rotate(-90 50 50)" opacity=".55" filter="url(#gl)"/>
<circle cx="50" cy="50" r="${r}" fill="none" stroke="url(#g)" stroke-width="11" stroke-linecap="round" stroke-dasharray="${c*v} ${c}" transform="rotate(-90 50 50)"/>
<circle cx="${ex}" cy="${ey}" r="7.5" fill="#fff3d6" filter="url(#gl)" opacity=".9"/><circle cx="${ex}" cy="${ey}" r="3.6" fill="#fffaf0"/>
<path d="M36.5 51.5 L46 61 L64.5 41" fill="none" stroke="url(#k)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`}
const bg=`<radialGradient id="b1" cx="85%" cy="5%" r="75%"><stop offset="0" stop-color="#ff8a3d" stop-opacity=".38"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/></radialGradient>
<radialGradient id="b2" cx="5%" cy="10%" r="70%"><stop offset="0" stop-color="#a78bfa" stop-opacity=".3"/><stop offset="1" stop-color="#a78bfa" stop-opacity="0"/></radialGradient>`;
function legacy(round){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs>${bg}</defs>
${round?'<clipPath id="cp"><circle cx="50" cy="50" r="50"/></clipPath>':'<clipPath id="cp"><rect width="100" height="100" rx="22"/></clipPath>'}
<g clip-path="url(#cp)"><rect width="100" height="100" fill="#0d0f15"/><rect width="100" height="100" fill="url(#b2)"/><rect width="100" height="100" fill="url(#b1)"/>
<g transform="translate(50 50) scale(.78) translate(-50 -50)">${mark()}</g></g></svg>`}
// adaptive foreground 108dp, safe zone 66 → mark scaled to ~0.6 of canvas
const fg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108"><g transform="translate(54 54) scale(.62) translate(-50 -50)">${mark()}</g></svg>`;
const bgsvg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108"><defs>${bg}</defs><rect width="108" height="108" fill="#0d0f15"/><rect width="108" height="108" fill="url(#b2)"/><rect width="108" height="108" fill="url(#b1)"/></svg>`;
function splash(w,h){const s=Math.min(w,h)*.34;return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>${bg}</defs>
<style>@font-face{font-family:M;src:url(${FD})}</style>
<rect width="${w}" height="${h}" fill="#0d0f15"/><rect width="${w}" height="${h}" fill="url(#b2)"/><rect width="${w}" height="${h}" fill="url(#b1)"/>
<g transform="translate(${w/2-s/2} ${h/2-s*.62}) scale(${s/100})">${mark()}</g>
<text x="${w/2}" y="${h/2+s*.62}" text-anchor="middle" font-family="M" font-weight="800" font-size="${s*.26}" fill="#f2f4f8" letter-spacing="-1">12 hafta</text></svg>`}
(async()=>{const b=await chromium.launch();const pg=await b.newPage();
async function r(svg,w,h,out,transparent){await pg.setViewportSize({width:w,height:h});
 await pg.setContent(`<html><body style="margin:0;background:transparent"><div style="width:${w}px;height:${h}px">${svg.replace('<svg ','<svg width="'+w+'" height="'+h+'" ')}</div></body></html>`);
 await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(150);await pg.screenshot({path:out,omitBackground:!!transparent})}
await pg.setContent('<html></html>');
await r(legacy(false),1024,1024,'legacy.png',1);await r(legacy(true),1024,1024,'round.png',1);
await r(fg,1024,1024,'fg.png',1);await r(bgsvg,1024,1024,'bg.png');
await r(splash(2732,2732),2732,2732,'splash.png');
require('fs').writeFileSync('fg.svg',fg);await b.close()})();
