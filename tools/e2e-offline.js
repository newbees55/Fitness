const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:393,height:852}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8123/index.html');await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForTimeout(1500);
await p.reload();await p.waitForTimeout(800);await ctx.setOffline(true);await p.reload();await p.waitForTimeout(800);
await p.evaluate(()=>location.hash='#/library');await p.waitForTimeout(400);
console.log('offline library cards',await p.locator('.ex-card').count(),'errs',errs);await b.close();})();
