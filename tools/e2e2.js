const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:393,height:852},deviceScaleFactor:1,isMobile:true,hasTouch:true});
const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CE '+m.text())});
const shot=n=>p.screenshot({path:'/tmp/claude-0/shots/'+n+'.png'});
const w=ms=>p.waitForTimeout(ms);const click=async s=>{await p.click(s,{timeout:4000});await w(250)};
await p.goto('http://localhost:8123/index.html');await w(700);
// start Push Day
await p.evaluate(()=>location.hash='#/workout');await w(300);
await click('[data-act="startTpl"] >> nth=0');await w(500);
console.log('hash',await p.evaluate(()=>location.hash));await shot('live1');
await click('[data-act="lvStep"][data-f="weight"][data-d="1"]');
await click('[data-act="lvDone"]');await shot('live_rest');
console.log('rest overlay',await p.locator('.restov').count());
await click('[data-act="lvRestSkip"]');
// refresh survival
await p.reload();await w(700);console.log('after reload hash',await p.evaluate(()=>location.hash),'live?',await p.evaluate(()=>!!FOS.Store.state.live),'timer',await p.locator('#lvEl').count());
for(let i=0;i<40;i++){ if(!(await p.locator('[data-act="lvDone"]').count()))break; if(await p.locator('.restov').count()) await p.click('[data-act="lvRestSkip"]'); else await p.click('[data-act="lvDone"]'); await w(80);}
await shot('live_all');
await click('[data-act="lvFinish"]');await w(400);
const okBtn=p.locator('#dlgwrap [data-r="1"]');if(await okBtn.count())await okBtn.click();await w(500);
console.log('summary hash',await p.evaluate(()=>location.hash));await shot('summary');
console.log('sessions',await p.evaluate(()=>FOS.Store.state.sessions.length));
// second session for history charts
for (const r of ['progress','body','nutrition','recovery','profile']) {await p.evaluate(h=>location.hash=h,'#/'+r);await w(300);}
// cardio log
await p.evaluate(()=>location.hash='#/cardio');await w(300);
await p.fill('form[data-submit="cSave"] [name=duration]','30');await p.fill('form[data-submit="cSave"] [name=hr]','130');await click('form[data-submit="cSave"] button.primary');await w(300);await shot('cardio_hist');
// nutrition add
await p.evaluate(()=>location.hash='#/nutrition');await w(300);await click('[data-act="foodNew"]');await p.fill('#sheetwrap [name=name]','Chicken');await p.fill('#sheetwrap [name=protein]','40');await p.fill('#sheetwrap [name=cal]','300');await click('#sheetwrap form button.primary');await shot('nutrition');
// body add x2
await p.evaluate(()=>location.hash='#/body');await w(300);
await click('[data-act="bodyNew"]');await p.fill('#sheetwrap [name=weight]','73.5');await p.fill('#sheetwrap [name=bf]','29');await click('#sheetwrap form button.primary');
await p.evaluate(()=>{FOS.Store.state.body.push({id:'x1',date:'2026-10-20',weight:75.4,bf:31,waist:88});FOS.Store.save();FOS.rerender()});await w(300);await shot('body');
// recovery
await p.evaluate(()=>location.hash='#/recovery');await w(300);await p.fill('form[data-submit="recSave"] [name=sleep]','5');await p.click('form[data-submit="recSave"] label:has(input[name=energy][value="2"])');await click('form[data-submit="recSave"] button.primary');await shot('recovery');
// progress with data
await p.evaluate(()=>location.hash='#/progress');await w(300);await shot('progress_data');await click('[data-act="pgTab"][data-k="st"]');await shot('strength');
// BM + light
await p.evaluate(()=>{FOS.Store.state.settings.lang='ms';FOS.Store.state.settings.theme='light';FOS.applyPrefs();location.hash='#/home';FOS.render()});await w(400);await shot('home_ms_light');
await p.evaluate(()=>{location.hash='#/profile'});await w(300);await shot('profile_ms');
// export/import roundtrip
const rt=await p.evaluate(async()=>{const d=await FOS.Engine.exportAll(true);const n=FOS.Store.state.sessions.length;await FOS.Engine.importAll(JSON.parse(JSON.stringify(d)));return [n,FOS.Store.state.sessions.length]});console.log('roundtrip',rt);
// sw
console.log('sw',await p.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await navigator.serviceWorker.ready;return !!r}));
console.log('ERR',errs);
await b.close();})().catch(e=>{console.log('FAIL',e.message);process.exit(1)});
