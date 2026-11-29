global.window=global;
const store={};global.localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k],key:i=>Object.keys(store)[i],get length(){return Object.keys(store).length}};
require('../js/anim.js');require('../js/exdata.js');require('../js/store.js');require('../js/engine.js');
const {Store,Engine:E,U}=FOS;let fails=0;const ok=(c,m)=>{if(!c){console.log('FAIL',m);fails++}else console.log('ok  ',m)};
Store.load();const s=Store.state;
// coach for each day count
for(const d of [3,4,5,6]){const p=E.coachGenerate({days:d});ok(p.sessions.length===d&&p.sessions.every(x=>x.exercises.length>=4),`coach ${d} days: ${p.sessions.map(x=>x.exercises.length).join(',')} ex, cardio ${p.cardio.length}, rest ${p.rest.length}`);}
// equipment filter: remove barbell & cable
s.equipment.barbell=false;s.equipment.cable=false;
const p=E.coachGenerate({days:4});
const all=p.sessions.flatMap(x=>x.exercises.map(e=>E.ex(e.exId)));
ok(all.every(e=>E.available(e)),'coach respects missing equipment');
s.equipment.barbell=true;s.equipment.cable=true;
// beginner excludes advanced
const pb=E.coachGenerate({days:4,experience:'beginner'});
ok(pb.sessions.flatMap(x=>x.exercises).every(x=>E.ex(x.exId).diff==='b'),'beginner => beginner exercises only');
// apply
E.coachApply(E.coachGenerate({days:4}),'en');
ok(s.templates.length===4&&s.schedule.filter(e=>e.type==='workout').length===4,'coach apply creates templates + schedule');
ok(E.estimateMinutes(s.templates[0])>20,'duration estimate '+E.estimateMinutes(s.templates[0])+' min');
// sessions + progression
const mk=(date,w,reps)=>({id:U.uid(),date,start:Date.parse(date),exercises:[{exId:'db_bench',sets:[1,2,3].map(()=>({type:'work',weight:w,reps,done:true}))}]});
s.sessions.push(mk('2026-11-01',12,10));
let sg=E.suggest('db_bench',[8,12]);ok(sg.kind==='hold'&&sg.weight===12,'12kg x10 -> hold & aim higher reps ('+sg.kind+')');
s.sessions.push(mk('2026-11-04',12,12));
sg=E.suggest('db_bench',[8,12]);ok(sg.kind==='increase'||sg.kind==='confirm','12x12 all sets -> suggest increase to '+sg.weight+' ('+sg.kind+')');
ok(sg.weight>12,'suggestion weight > current but never auto-applied');
ok(Math.abs(E.e1rm(12,10)-16)<0.01,'e1RM Epley 12x10 = 16');
const s3=mk('2026-11-08',14,8);s.sessions.push(s3);
const prs=E.detectPRs(s3);ok(prs.length&&prs[0].kind==='weight','PR detected on heavier weight: '+JSON.stringify(prs));
ok(E.sessionTotals(s3).volume===14*8*3,'volume total');
// cardio kcal
const k=E.kcalCardio('incline',30,74,5,10);ok(k>150&&k<450,'incline walk 30min 74kg ≈ '+k+' kcal');
ok(E.maf(26,0)===154,'MAF 180-26=154');
// ICS
const ics=E.toICS('en');ok(/BEGIN:VCALENDAR/.test(ics)&&/RRULE:FREQ=WEEKLY;BYDAY=MO/.test(ics)&&/VALARM/.test(ics),'ICS has weekly recurrence + alarm');
// CSV
ok(E.toCSV().split('\n').length>=10,'CSV rows');
// readiness
s.recovery.push({date:U.today(),sleep:4.5,energy:2,soreness:4,fatigue:4});ok(E.readiness().level==='rest','low recovery -> rest ('+E.readiness().level+')');
s.recovery=[{date:U.today(),sleep:8,energy:4,soreness:2,fatigue:2}];ok(E.readiness().level==='normal','good check-in -> normal');
s.recovery=[];ok(E.readiness().level==='unknown','no data -> unknown (no inference)');
// V1 migration
for(const k of Object.keys(store))delete store[k];
store['fitnessOS_data']=JSON.stringify({profile:{age:30,height:175,weight:80},weights:[{date:'2026-10-01',weight:81}],history:[{date:'2026-10-02',name:'Push',exercises:[{name:'Bench',sets:[{weight:40,reps:8}]}]}]});
Store.load();ok(Store.state.profile.age===30&&Store.state.body.length===1&&Store.state.sessions.length===1&&Store.state.legacy,'V1 migration maps profile/weights/sessions and keeps raw copy');
ok(store['fitnessOS_data'],'V1 key left untouched');
// export/import roundtrip
E.exportAll(false).then(async d=>{const copy=JSON.stringify(d);Store.state.profile.age=99;await E.importAll(JSON.parse(copy));ok(Store.state.profile.age===30,'export→import roundtrip');console.log(fails?fails+' FAILED':'ALL PASS');});
