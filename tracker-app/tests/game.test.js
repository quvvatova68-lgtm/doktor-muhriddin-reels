// O'yinni haqiqiy brauzerda o'ynab tekshiradi: node tests/game.test.js [rasm papkasi]
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert');
const root=path.join(__dirname,'..','www'),shots=process.argv[2],T={'.html':'text/html','.js':'text/javascript','.mp3':'audio/mpeg','.png':'image/png','.webp':'image/webp'};
(async()=>{
  const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(root,u==='/'?'index.html':u);fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});r.end(b)})}).listen(0);
  const br=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']}),pg=await br.newPage({viewport:{width:390,height:844}}),errs=[];pg.on('pageerror',e=>errs.push(e.message));
  const shot=n=>shots?pg.screenshot({path:path.join(shots,n+'.png')}):0;
  await pg.clock.setFixedTime(new Date(2026,11,18,15,0)); // juma
  await pg.goto(`http://localhost:${srv.address().port}/`);
  await pg.evaluate(()=>{S.start='2026-12-07';S.W=[{},{}];S.G={};AS().auto=false;const mk=d=>[{n:'Sport',c:'#4fc3f7',ts:[0,1,2,3].map(k=>({id:'t'+k,n:'Ish '+(k+1),p:[1,1,1,1,1,1,0],d:d(k)}))}];
    S.W[0].goals=mk(k=>[2,2,k<2?2:0,k<2?2:0,0,2,0]);S.W[1].goals=mk(k=>[2,2,1,k?2:0,k<2?2:0,0,0]);D(dayKey(0)).amDone=true;D(dayKey(0)).gRead=true;save();render()});
  await pg.evaluate(()=>document.querySelectorAll('.wiz,.modal').forEach(e=>e.remove()));await pg.waitForTimeout(400);
  const I=z=>pg.evaluate(z=>{const i=Game.info(z);return{mode:i.mode,left:i.left,hp:i.hp,av:i.avail,win:i.r.win,won:i.won,col:i.col}},z),st=()=>pg.evaluate(()=>Game._b().st);
  const f=await I(4);assert.deepEqual([f.mode,f.hp,f.av,f.col],['fight',68,4,.5]);assert.equal((await I(5)).mode,'lock');assert.equal((await I(6)).mode,'lock');
  const R=await pg.evaluate(()=>Game.race());assert(R.real&&Math.abs(R.end-16/24)<1e-9&&Math.abs(R.me-15/24)<1e-9&&!R.won,'poyga hisobi');assert(Math.abs(R.gh-12/24)<1e-9);assert(Math.abs(R.lead-3)<1e-9);
  await shot('1-bugun');
  // bitta zarba, yaxlit tugma orqali
  await pg.click('.gcard');await pg.waitForFunction(()=>Game._snd().mus&&Game._snd().vo,null,{timeout:8000});await shot('2-jang');
  await pg.click('#gm');assert.equal(await pg.evaluate(()=>Game._snd().mus),false);await pg.click('#gm');await pg.click('#gm');
  const hit=async()=>{const s=await st();if(s!=='idle')return;await pg.click('#gb');await pg.waitForTimeout(260);await pg.evaluate(()=>Game.tap());await pg.waitForFunction(()=>['idle','win'].includes(Game._b().st),null,{timeout:9000})};
  await hit();const f2=await I(4);assert.equal(f2.av,3);assert([56,58].includes(f2.left));
  // xarita → dushanba: to'liq kun zarbasi maxluqqa yetishi shart
  await pg.click('[data-g=xarita]');await pg.waitForTimeout(2300);await shot('3-xarita');await pg.evaluate(()=>document.querySelector('.gpg').scrollTop=0);await shot('3b-xarita');
  await pg.click('[data-z="5"]');assert(await pg.isDisabled('#gb'),'kelajak kuni yopiq');await pg.waitForTimeout(2200);await shot('4-yopiq');
  await pg.click('[data-g=xarita]');await pg.click('[data-z="0"]');const m=await I(0);assert.deepEqual([m.hp,m.av,m.col],[68,9,1]);
  assert(Math.ceil(m.hp/10)<=m.av);await pg.evaluate(()=>{Game.info(0).r.dmg=60});await hit();await pg.waitForSelector('.gwin');await shot('5-ozod');assert((await I(0)).win);assert.equal((await I(7)).won,1);
  const c=await I(7);assert.equal(c.hp,150);assert(c.av>=3);await pg.click('.gwin button');assert.equal(await pg.evaluate(()=>Game._b().I.z),7,'qal\'aga o\'tadi');await pg.waitForTimeout(500);await shot('6-qala');
  await pg.evaluate(()=>{Game.info(7).r.dmg=145});await hit();await pg.waitForSelector('.gwin');await shot('7-qala-olindi');assert((await I(7)).win);
  await pg.click('.gwin button');
  // poygada o'zish: bir marta mukofot
  const g0=await pg.evaluate(()=>{S.W[1].goals[0].ts.forEach(t=>t.d[4]=2);save();return S.G.gold});await pg.evaluate(()=>Game.enter(4));await pg.waitForSelector('.gwin');await shot('8-poyga');assert.equal(await pg.evaluate(()=>S.G.gold),g0+60);await pg.click('.gwin button');await pg.evaluate(()=>Game.enter(4));assert.equal(await pg.$('.gwin'),null);assert.equal(await pg.evaluate(()=>S.G.gold),g0+60);
  await pg.evaluate(()=>{S.G.gold=2000;save()});await pg.click('[data-g=dokon]');for(const x of['w2','c2','h3','p2'])await pg.click(`[data-s=${x}]`);await pg.evaluate(()=>document.querySelector('.gpg').scrollTop=0);await pg.waitForTimeout(500);await shot('9-dokon');
  await pg.click('[data-g=jang]');await pg.click('#gx');assert.equal(await pg.evaluate(()=>Game._snd().mus),false);
  // birinchi hafta va eski saqlangan holat (1.2–1.3) ham ishlaydi
  await pg.evaluate(()=>{S.W=[S.W[1]];S.start='2026-12-14';S.G={gold:5,w:{0:{dmg:99,used:4,win:true}}};save();render()});const o=await pg.evaluate(()=>{const r=Game.race();return[r.real,r.end,Game.info(7).r.win]});assert.deepEqual(o,[false,.85,true]);
  await pg.evaluate(()=>{S.W[0].goals=[];save();render()});assert.equal((await I(4)).mode,'rest');await pg.evaluate(()=>Game.open('xarita'));await pg.click('#gx');
  assert.deepEqual(errs,[]);console.log('OK');await br.close();srv.close()
})().catch(e=>{console.error('XATO',e);process.exit(1)});
