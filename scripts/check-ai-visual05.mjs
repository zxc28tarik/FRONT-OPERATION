import fs from 'node:fs';
import assert from 'node:assert/strict';
const src=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const a=src.indexOf('      function botVisualGaitV291('),b=src.indexOf('      // V292:',a);
assert(a>=0&&b>a);
const {gait,contact}=new Function(src.slice(a,b)+'\nreturn {gait:foVisual05Gait,contact:foVisual05ContactWeight}')();
let checks=0,maxKnee=0,maxHip=0;
for(const role of ['assault','medic','engineer','sniper','heavy'])
for(const speed of [0,.1,.4,.7,1,1.6,2.1,3,4,5.1,7])
for(const c of [0,.25,.5,.75,1])for(let direction=0;direction<8;direction++)for(let p=0;p<32;p++){
 const phase=p*Math.PI/16,f=Math.cos(direction*Math.PI/4),s=Math.sin(direction*Math.PI/4);
 const g=gait(phase,speed,f,s,c,role),other=gait(phase+Math.PI,speed,f,s,c,role);
 assert(Object.values(g).every(Number.isFinite));
 assert(Math.abs(g.leftHip+g.rightHip)<1e-9&&Math.abs(g.leftHip-other.rightHip)<1e-9);
 assert(Math.abs(g.leftKnee-other.rightKnee)<1e-9&&g.leftKnee>=0&&g.rightKnee>=0);
 maxKnee=Math.max(maxKnee,g.leftKnee,g.rightKnee);maxHip=Math.max(maxHip,Math.abs(g.leftHip));
 if(speed===0)assert(Math.abs(g.leftHip)<1e-12&&Math.abs(g.leftKnee-c*.43)<1e-12);
 checks++;
}
for(let i=0;i<=100;i++)for(const speed of [0,.4,1.2,7]){
 const x=i/100,w=contact(x,speed);
 assert(w>=0&&w<=.68000001);
 assert(i===0||w+1e-12>=contact((i-1)/100,speed));checks++;
}
assert.equal(contact(.18,3),0);assert(Math.abs(contact(1,3)-.68)<1e-12);
assert(maxKnee<=.951001&&maxHip<=.580001);
assert(src.includes('const gait=foVisual05Gait(bot.visualGaitPhase,visualMotion.speed,pose.forward,pose.side,bot.crouchAmt,bot.classId);'));
assert(src.includes('const w=foVisual05ContactWeight(weight,actualSpeed);'));
console.log('AI VISUAL05-A PASS',{checks,maxKnee,maxHip});

const cut=(name,next)=>{const i=src.indexOf('      function '+name+'('),j=src.indexOf(next,i);assert(i>=0&&j>i);return src.slice(i,j)};
const finalA=src.indexOf('      // FO_AI_VISUAL05_FINAL_BEGIN'),finalB=src.indexOf('      // FO_AI_VISUAL05_FINAL_END');
assert(finalA>=0&&finalB>finalA);
const api=new Function(cut('botVisualStance','      // V132')+cut('botVisualCrouchV292','      // V58')+cut('botVisualFall','      // FO_AI_VISUAL05_FINAL_BEGIN')+src.slice(finalA,finalB)+'\nreturn {stance:foVisual05Stance,crouch:foVisual05Crouch,carry:foVisual05Carry,fall:foVisual05Fall,oldFall:botVisualFall}')();
let finalChecks=0;
for(const role of ['assault','medic','engineer','sniper','heavy'])for(let i=0;i<=20;i++)for(const speed of [0,.1,.4,.85,1.2,3,7])for(const turn of [-8,-4,-2,0,2,4,8]){
 const c=i/20,s=api.stance(role,.7,speed,c,turn,true),r=api.stance(role,.7,speed,c,-turn,true),p=api.crouch(c,speed,role);
 assert([...Object.values(s),...Object.values(p)].every(Number.isFinite));
 assert(Math.abs(s.turnLeft-r.turnRight)<1e-12&&p.hip<=0&&p.hip>=-.086&&p.spread<=.035);finalChecks++;
}
for(const role of ['assault','medic','engineer','sniper','heavy'])for(const side of [-1,1])for(const c of [0,.5,1])for(let i=0;i<=100;i++){
 const t=i/100,f=api.fall(t,side,role,c),o=api.oldFall(t,side,role,c);
 assert(Object.values(f).every(Number.isFinite));
 assert(f.pitch===o.pitch&&f.roll===o.roll&&f.drop===o.drop);
 assert(f.leftKnee>=0&&f.rightKnee>=0&&f.leftKnee<=.85&&f.rightKnee<=.85);
 if(i===0||i===100)assert(Object.keys(f).every(k=>Math.abs(f[k]-o[k])<=1e-10));finalChecks++;
}
for(let i=0;i<=20;i++)for(let j=0;j<=20;j++)for(const dt of [0,.016,.033,.1,.3]){
 const a=i/20,b=j/20,x=api.carry(a,b,dt,true);
 assert(x>=Math.min(a,b)-1e-12&&x<=Math.max(a,b)+1e-12);assert.equal(api.carry(a,b,dt,false),0);finalChecks++;
}
assert(src.includes("leftFoot:bot.mesh.leftKnee?.children?.find(n=>n.name==='v132_ankle')?.rotation?.x"));
assert(src.includes("fall.leftFoot+(start?.leftFoot||0)*remain"));
assert(src.includes("n.rotation.z=z+Math.cos(phase)*a*.014;"));
console.log('AI VISUAL05 B-C PASS',{finalChecks});
