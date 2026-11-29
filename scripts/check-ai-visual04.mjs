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
 if(z<=0)assert.equal(p[2],z*.095);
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
