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
