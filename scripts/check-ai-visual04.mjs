import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const source=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const a=source.indexOf('      // FO_AI_VISUAL04_BEGIN'),b=source.indexOf('      // FO_AI_VISUAL04_END');
assert(a>=0&&b>a);
const {head,body}=new Function(source.slice(a,b)+'\nreturn {head:foVisual04Head,body:foVisual04Body}')();
let headChecks=0,bodyChecks=0;
for(let i=0;i<=32;i++)for(let j=0;j<=48;j++){
 const y=Math.cos(i*Math.PI/32),x=Math.sin(i*Math.PI/32)*Math.cos(j*Math.PI/24),z=Math.sin(i*Math.PI/32)*Math.sin(j*Math.PI/24);
 const p=head(x,y,z,x*.094,y*.110,z*.095),q=head(-x,y,z,-x*.094,y*.110,z*.095);
 assert(p.every(Number.isFinite));
 assert(Math.abs(p[0]+q[0])<1e-12&&Math.abs(p[2]-q[2])<1e-12);
 assert.equal(p[1],y*.11);
 assert(Math.abs(p[2]-z*.095)<=.010);
 // Geometry coordinates treat signed zero as the same point; retain exact numerical equality.
 if(z<=0)assert(p[2]===z*.095);
 headChecks++;
}
for(const kind of ['chest','abdomen','pelvis','thigh','shin','upperArm','forearm'])for(let i=-10;i<=10;i++)for(let j=0;j<24;j++){
 const y=i*.018,x=.06*Math.cos(j*Math.PI/12),z=.06*Math.sin(j*Math.PI/12),p=body(x,y,z,kind,.18);
 assert(p.every(Number.isFinite));assert.equal(p[1],y);
 assert(Math.hypot(p[0]-x,p[2]-z)<=.006);
 if(Math.abs(i)===10)assert(Math.hypot(p[0]-x,p[2]-z)<1e-12);
 bodyChecks++;
}
assert(source.includes("p.setXYZ(i,...foVisual04Head("));
assert(source.includes("p.setXYZ(i,...foVisual04Body("));
assert(source.includes("pos.setXYZ(i,...foVisual04Body("));
assert(head(0,.12,1,0,.0132,.095)[2]>.095);
assert(body(0,.03,-.06,'shin',.175)[2]<-.06);
console.log('AI VISUAL04 PASS', {headChecks,bodyChecks});

const fa=source.indexOf('      // FO_VISUAL04_FACE_FIT_BEGIN'),fb=source.indexOf('      // FO_VISUAL04_FACE_FIT_END');
assert(fa>=0&&fb>fa);
const {depth,fit}=new Function(source.slice(fa,fb)+'\nreturn {depth:foVisual04FrontDepth,fit:foVisual04FitMark}')();
const verts=[[-1,-1,.2],[1,-1,.4],[0,1,.6],[-1,-1,-.5],[1,-1,-.5],[0,1,-.5]];
const d=depth({getAttribute:()=>({getX:i=>verts[i][0],getY:i=>verts[i][1],getZ:i=>verts[i][2]}),index:{count:6,getX:i=>i}});
let fitChecks=0;
for(let i=0;i<=40;i++)for(let j=0;j<=40;j++){
 const x=(i-20)/40,y=(j-20)/40;
 if(y>1-2*Math.abs(x))continue;
 const expected=.45+.1*x+.15*y;
 assert(Math.abs(d(x,y)-expected)<1e-12);
 const p=fit(d,x,y,.1,0,0,.1);
 assert(Math.abs(p[2]-expected+.0008)<1e-12);
 fitChecks++;
}
assert.equal(d(4,4),null);fitChecks++;
const edge=fit(d,1.1,.5,.12,0,0,.1);
assert.notEqual(d(edge[0],edge[1]),null);
assert(Math.abs(edge[2]-d(edge[0],edge[1])-.0132)<1e-12);
fitChecks++;
console.log('VISUAL04 face surface fit PASS',fitChecks);

const ta=source.indexOf('      // FO_VISUAL04_TRANSITIONS_BEGIN'),tb=source.indexOf('      // FO_VISUAL04_TRANSITIONS_END');
assert(ta>=0&&tb>ta);
const rows=new Function(source.slice(ta,tb)+'\nreturn foVisual04TransitionRows')();
let transitionChecks=0;
const baselines={
 neck:[[0,-.05],[.064,-.05],[.066,-.034],[.060,-.010],[.054,.026],[.050,.05],[0,.05]],
 abdomen:[[0,-.09],[.130,-.09],[.143,-.077],[.145,-.042],[.142,.003],[.151,.044],[.157,.075],[.145,.09],[0,.09]],
 chest:[[0,-.18],[.145,-.18],[.158,-.159],[.170,-.110],[.181,-.045],[.191,.023],[.198,.078],[.188,.116],[.161,.149],[.113,.174],[.080,.18],[0,.18]],
 hip:[[0,-.082],[.046,-.078],[.068,-.049],[.077,-.012],[.076,.027],[.061,.061],[.034,.078],[0,.080]],
 shoulder:[[0,-.082],[.040,-.079],[.059,-.052],[.070,-.012],[.074,.029],[.059,.060],[.034,.078],[0,.080]]
};
for(const [kind,base] of Object.entries(baselines)){
 const p=rows(kind,base);assert.equal(p.length,base.length);
 assert.equal(p[0][0],0);assert.equal(p.at(-1)[0],0);
 for(let i=0;i<p.length;i++){
   assert(p[i].every(Number.isFinite)&&p[i][0]>=0);
   assert(i===0||p[i][1]>=p[i-1][1]);
   assert(Math.abs(p[i][0]-base[i][0])<=.0081&&Math.abs(p[i][1]-base[i][1])<=.0181);
   transitionChecks++;
 }
}
const other=[[0,-1],[1,0],[0,1]];
assert.equal(rows('knee',other),other);assert.equal(rows('elbow',other),other);
assert.equal(rows('neck',other),other);transitionChecks+=3;
const n=rows('neck',baselines.neck),ab=rows('abdomen',baselines.abdomen),ch=rows('chest',baselines.chest);
assert(.49+n[0][1]<.28+ch.at(-1)[1]);
assert(.49+n.at(-1)[1]>.61-.110);
transitionChecks+=2;
for(const bob of [-.018,-.012,-.006,0,.006,.012,.018]){
 assert(.93+.08+bob+ab[0][1]<.86+.07,'nominal pelvis overlap at visual bob');
 transitionChecks++;
}
console.log('VISUAL04 transition profiles PASS',transitionChecks);

const ea=source.indexOf('      // FO_VISUAL04_EXTREMITIES_BEGIN'),eb=source.indexOf('      // FO_VISUAL04_EXTREMITIES_END');
assert(ea>=0&&eb>ea);
const {point,finger}=new Function(source.slice(ea,eb)+'\nreturn {point:foVisual04Extremity,finger:foVisual04Finger}')();
let extremityChecks=0;
for(const [kind,hx,hy,hz] of [['palm',.0325,.029,.039],['ankle',.052,.0475,.0725],['sole',.057,.0225,.1175],['toe',1,1,1]])
for(let i=-8;i<=8;i++)for(let j=-8;j<=8;j++)for(let k=-8;k<=8;k++){
 const x=hx*i/8,y=hy*j/8,z=hz*k/8;
 if(kind==='toe'&&x*x+y*y+z*z>1.000001)continue;
 const p=point(kind,x,y,z),q=point(kind,-x,y,z);
 assert(p.every(Number.isFinite));
 assert(Math.abs(p[0]+q[0])<1e-12&&Math.abs(p[1]-q[1])<1e-12);
 assert(Math.abs(p[0])<=hx*1.036&&Math.abs(p[1])<=hy+(kind==='palm'?.0041:1e-9)&&Math.abs(p[2])<=hz+1e-9);
 if(kind==='sole')assert.equal(p[1],y);
 if(kind!=='ankle')assert.equal(p[2],z);
 extremityChecks++;
}
for(let i=0;i<4;i++){
 const f=finger(i);
 assert(Object.values(f).every(Number.isFinite)&&f.length>=.8&&f.length<=1.05);
 assert(i===0||f.x>finger(i-1).x);extremityChecks++;
}
console.log('VISUAL04 extremity shapes PASS',extremityChecks);
