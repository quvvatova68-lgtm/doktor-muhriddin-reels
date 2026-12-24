// O'yinni haqiqiy brauzerda o'ynab tekshiradi: node tests/game.test.js
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const root=path.join(__dirname,'..','www'),T={'.html':'text/html','.js':'text/javascript','.mp3':'audio/mpeg','.png':'image/png'};
(async()=>{
  const srv=http.createServer((q,r)=>{const f=path.join(root,q.url.split('?')[0]==='/'?'index.html':decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});r.end(b)})}).listen(0);
  const br=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']}),pg=await br.newPage({viewport:{width:390,height:844}}),errs=[];pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto(`http://localhost:${srv.address().port}/`);
  await pg.evaluate(()=>{AS().auto=false;ensureWeek(0);const w=weekIdx(todayD());ensureWeek(w);const i=dayIdx(todayD());
    S.W[w].goals=[{n:'Sinov',c:'#4fc3f7',ts:[0,1,2].map(k=>({id:'t'+k,n:'Ish '+k,p:[1,1,1,1,1,1,1],d:[0,0,0,0,0,0,0].map((_,x)=>x===i?2:0)}))}];save();render()});
  await pg.evaluate(()=>document.querySelectorAll('.wiz,.modal').forEach(e=>e.remove()));
  const I=()=>pg.evaluate(()=>{const i=Game.info();return{mode:i.mode,left:i.left,hp:i.hp,av:i.avail,win:i.r.win}});
  const a=await I();assert(a.av>=6,'bajarilgan ish zarba beradi');
  if(a.mode==='fight'){
    await pg.click('.gcard');await pg.waitForFunction(()=>Game._snd().mus&&Game._snd().vo,null,{timeout:8000});
    await pg.click('#gm');assert.equal(await pg.evaluate(()=>Game._snd().mus),false,'musiqa ochadi');await pg.click('#gm');await pg.click('#gm');await pg.waitForFunction(()=>Game._snd().mus);
    await pg.evaluate(()=>{const i=Game.info();i.r.dmg=i.hp-15});
    for(let n=0;n<2;n++){await pg.click('#gb');await pg.waitForTimeout(300);await pg.evaluate(()=>Game.tap());await pg.waitForFunction(()=>['idle','win'].includes(Game._b().st),null,{timeout:9000})}
    const z=await I();assert(z.win&&z.mode==='crystal','maxluq yengildi');assert.equal(z.av,a.av-2);
    await pg.click('.gwin button');await pg.click('#gx');assert.equal(await pg.evaluate(()=>Game._snd().mus),false,'yopilganda musiqa to\'xtaydi');
  }
  assert.deepEqual(errs,[]);console.log('OK',a.mode);await br.close();srv.close()
})().catch(e=>{console.error('XATO',e);process.exit(1)});
