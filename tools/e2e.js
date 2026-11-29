const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:393,height:852},deviceScaleFactor:2,isMobile:true,hasTouch:true});
const p=await ctx.newPage();const errs=[],bad=[];
p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CE '+m.text())});p.on('response',r=>{if(r.status()>=400)bad.push(r.status()+' '+r.url())});
const shot=n=>p.screenshot({path:'/tmp/claude-0/shots/'+n+'.png'});
const go=async h=>{await p.evaluate(h=>location.hash=h,h);await p.waitForTimeout(350)};
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(800);
const routes=['home','workout','library','library/db_bench','musclemap','builder','coach','schedule','cardio','progress','body','nutrition','recovery','profile'];
for(const r of routes){await go('#/'+r);const ov=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);const len=await p.evaluate(()=>document.querySelector('#view').innerText.length);console.log(r,'overflow',ov,'len',len);await shot(r.replace('/','_'));}
console.log('ERR',errs.slice(0,10));console.log('BAD',bad);
await b.close();})();
