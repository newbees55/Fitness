global.window=global;require('../js/anim.js');require('../js/exdata.js');
const D=FOS.Data;let bad=0;
console.log('exercises',D.EX.length);
const ids=new Set();
D.EX.forEach(e=>{
 if(ids.has(e.id)){console.log('dup',e.id);bad++}ids.add(e.id);
 if(!D.PAT[e.pat]){console.log('pat?',e.id,e.pat);bad++}
 [e.primary,...e.secondary].forEach(m=>{if(!D.MUSCLES[m]){console.log('muscle?',e.id,m);bad++}});
 e.equip.forEach(q=>{if(!D.EQUIPMENT[q]){console.log('equip?',e.id,q);bad++}});
 if(e.anim&&!FOS.Anim.has(e.anim)){console.log('anim?',e.id,e.anim);bad++}
});
const withAnim=D.EX.filter(e=>e.anim).length;
console.log('with animation',withAnim,'text-only',D.EX.length-withAnim);
const cats={};D.EX.forEach(e=>cats[e.primary]=(cats[e.primary]||0)+1);console.log(cats);
Object.keys(D.MUSCLES).forEach(m=>{if(!cats[m])console.log('no exercises for',m)});
console.log(bad?'PROBLEMS':'data ok');
