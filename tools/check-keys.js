// cross-check t('key') usage vs defined strings, icons, and data-act handlers
global.window=global;global.localStorage={getItem(){return null},setItem(){},removeItem(){},key(){return null},length:0};
global.document={addEventListener(){},querySelector(){return null},querySelectorAll(){return[]},documentElement:{dataset:{}},createElement(){return{style:{},getContext(){return{}}}}};
global.navigator={language:'en'};global.matchMedia=()=>({matches:true,addEventListener(){}});global.location={hash:''};global.addEventListener=()=>{};
const fs=require('fs'),path=require('path'),dir=path.join(__dirname,'../js');
const files=['anim','exdata','i18n','store','engine','ui','v-home','v-library','v-build','v-live','v-track','v-profile'];
files.forEach(f=>{try{require(path.join(dir,f+'.js'))}catch(e){console.log('load err',f,e.message.slice(0,120))}});
const FOS=global.FOS;const keys=new Set(FOS.keys());const src=files.map(f=>fs.readFileSync(path.join(dir,f+'.js'),'utf8')).join('\n');
const used=new Set();for(const m of src.matchAll(/\bt\('([A-Za-z0-9_]+)'\s*[,)]/g))used.add(m[1]);
for(const m of src.matchAll(/t\('([a-z_]+_)'\s*\+/g))used.add('PREFIX:'+m[1]);
const miss=[...used].filter(k=>!k.startsWith('PREFIX:')&&!keys.has(k));console.log('missing t keys:',miss.join(' ')||'none');
const pre=[...used].filter(k=>k.startsWith('PREFIX:')).map(k=>k.slice(7));pre.forEach(p=>console.log('prefix',p,[...keys].filter(k=>k.startsWith(p)).length));
const html=fs.readFileSync(path.join(dir,'../index.html'),'utf8');const all=src+html;
const acts=new Set(Object.keys(FOS.acts));const usedActs=new Set();for(const m of all.matchAll(/data-(?:act|chg|inp|submit)="([A-Za-z0-9_]+)"/g))usedActs.add(m[1]);
console.log('missing acts:',[...usedActs].filter(a=>!acts.has(a)).join(' ')||'none');
const icons=new Set();for(const m of src.matchAll(/FOS\.icon\('([a-z]+)'/g))icons.add(m[1]);
const ui=fs.readFileSync(path.join(dir,'ui.js'),'utf8');console.log('missing icons:',[...icons].filter(i=>!new RegExp('\\b'+i+':').test(ui)).join(' ')||'none');
console.log('views:',Object.keys(FOS.views).join(' '));
