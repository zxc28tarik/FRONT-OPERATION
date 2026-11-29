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
