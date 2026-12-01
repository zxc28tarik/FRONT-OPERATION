import fs from 'node:fs';
import assert from 'node:assert/strict';
import * as THREE from 'three';
const source=fs.readFileSync('index.html','utf8');
const start=source.indexOf('      // FO_MG02_BEGIN cosmetic garment sculpture.');
const end=source.indexOf('      // FO_MG02_END cosmetic garment sculpture.',start);
assert(start>=0&&end>start);
const make=new Function('THREE',source.slice(start,end)+'\nreturn foMG02FabricGeometry;')(THREE);
let vertices=0;
for(const kind of ['sleeve','cuff']){
 const base=new THREE.CylinderGeometry(.04,.05,.2,12);
 const next=make(base,kind),a=next.getAttribute('position'),color=next.getAttribute('color');
 assert.equal(next.userData.foMG02Fabric,kind);
 assert.equal(next.index.count,base.index.count,'original triangle budget');
 assert.equal(next.parameters.heightSegments,2);
 assert.equal(next.parameters.radialSegments,8);
 assert.equal(color.count,a.count);
 assert(a.array.every(Number.isFinite)&&next.getAttribute('normal').array.every(Number.isFinite));
 assert(color.array.every(v=>v>=.779&&v<=1.001));
 base.computeBoundingBox();
 assert(Math.abs(next.boundingBox.min.y-base.boundingBox.min.y)<1e-7);
 assert(Math.abs(next.boundingBox.max.y-base.boundingBox.max.y)<1e-7);
 for(let i=0;i<a.count;i++){
   const y=a.getY(i),t=y/.2+.5,r=Math.hypot(a.getX(i),a.getZ(i)),expected=.05-.01*t;
   assert(r<=expected*1.23+1e-6,'bounded visual fabric envelope');
   if(Math.abs(Math.abs(y)-.1)<1e-6)assert(r<=expected+1e-6,'end radius preserved');
 }
 const again=make(base,kind);assert.deepEqual(a.array,again.getAttribute('position').array);
 vertices+=a.count;again.dispose();next.dispose();base.dispose();
}
const box=new THREE.BoxGeometry(1,1,1);assert.equal(make(box,'sleeve'),null);box.dispose();
console.log('MG02 cosmetic geometry PASS',vertices);

const world=new Function('THREE',source.slice(start,end)+'\nreturn foMG02WorldCloth;')(THREE);
for(const kind of ['upperArm','forearm']){
 const base=new THREE.CylinderGeometry(.045,.055,.24,16,8);
 const original=base.getAttribute('position').array.slice();
 const g=world(base,kind),p=g.getAttribute('position');
 assert(g!==base&&g.userData.foMG02WorldCloth);
 assert.equal(world(base,kind),g,'shared cache');
 assert.deepEqual(g.index.array,base.index.array,'same topology');
 assert.deepEqual(base.getAttribute('position').array,original,'source unmodified');
 assert(p.array.every(Number.isFinite)&&g.getAttribute('normal').array.every(Number.isFinite));
 assert(p.array.some((v,i)=>v!==original[i]),'visible surface change');
 const color=g.getAttribute('color');
 assert(color.array.every(v=>Number.isFinite(v)&&v>=.649&&v<=1.081),'bounded cloth pigment');
 assert(color.array.some(v=>v<.85),'broad garment tonal contrast');
 let interior=0,shrink=0,ratioSum=0;
 for(let i=0;i<p.count;i++){
   if(Math.abs(p.getY(i))>.06)continue;
   const oldRadius=Math.hypot(original[3*i],original[3*i+2]);
   if(oldRadius<1e-6)continue;
   const ratio=Math.hypot(p.getX(i),p.getZ(i))/oldRadius;
   assert(ratio>.70&&ratio<1.001,'bounded inward civilian cloth profile');
   interior++;ratioSum+=ratio;if(ratio<.97)shrink++;
 }
 assert(interior>0&&shrink/interior>.90,'majority of central fabric visibly slimmer');
 assert(ratioSum/interior<(kind==='upperArm'?.90:.94),'meaningful silhouette change');
 for(let i=0;i<p.count;i++){
   assert.equal(p.getY(i),original[3*i+1]);
   if(Math.abs(Math.abs(p.getY(i))-.12)<1e-6){
     assert(Math.abs(p.getX(i)-original[3*i])<1e-7);
     assert(Math.abs(p.getZ(i)-original[3*i+2])<1e-7);
   }
 }
 g.dispose();base.dispose();
}
console.log('MG02 world garment topology and shared cache PASS');

const joint=new Function('THREE',source.slice(start,end)+'\nreturn foMG02JointCloth;')(THREE);
for(const kind of ['shoulder','elbow']){
 const base=new THREE.LatheGeometry([[0,-.08],[.04,-.06],[.07,0],[.05,.06],[0,.08]].map(([r,y])=>new THREE.Vector2(r,y)),24);
 const original=base.getAttribute('position').array.slice();
 const g=joint(base,kind),p=g.getAttribute('position');
 assert.equal(g.userData.foMG02JointCloth,kind);
 assert.equal(joint(base,kind),g);
 assert.deepEqual(g.index.array,base.index.array);
 assert.deepEqual(base.getAttribute('position').array,original);
 assert(p.array.every(Number.isFinite)&&g.getAttribute('normal').array.every(Number.isFinite));
 let changed=0;
 for(let i=0;i<p.count;i++){
   const r=Math.hypot(original[3*i],original[3*i+2]),nr=Math.hypot(p.getX(i),p.getZ(i));
   assert.equal(p.getY(i),original[3*i+1]);
   assert(nr<=r+1e-7&&nr>=r*.89-1e-7);
   if(Math.abs(Math.abs(p.getY(i))-.08)<1e-6)assert(Math.abs(nr-r)<1e-7);
   if(nr<r-1e-5)changed++;
 }
 assert(changed>0);
 assert.equal(joint(base,'knee'),base);
 g.dispose();base.dispose();
}
console.log('MG02 civilian joint cover scope, topology and cache PASS');

const profile=new Function('THREE',source.slice(start,end)+'\nreturn foMG0304ClothingProfile;')(THREE);
const roles=['assault','medic','engineer','sniper','heavy'],surfaces=[];
assert.equal(profile('unknown'),null);
assert.equal(new Set(roles.map(role=>profile(role).sleeve)).size,5);
for(const role of roles){
 const base=new THREE.CylinderGeometry(.04,.05,.2,12);
 const g=make(base,'sleeve',role),p=g.getAttribute('position');
 assert.equal(g.index.count,base.index.count);
 assert(p.array.every(Number.isFinite));
 for(let i=0;i<p.count;i++){
   const y=p.getY(i),r=Math.hypot(p.getX(i),p.getZ(i)),expected=.05-.01*(y/.2+.5);
   assert(r<=expected*1.30+1e-6);
   if(Math.abs(Math.abs(y)-.1)<1e-6)assert(r<=expected+1e-6);
 }
 surfaces.push(Array.from(p.array).join(','));
 g.dispose();base.dispose();
}
assert.equal(new Set(surfaces).size,5,'distinct cosmetic cloth shapes');
console.log('MG03-04 distinct sleeve surfaces and palettes PASS');

const torso=new Function('THREE',source.slice(start,end)+'\nreturn foMG04TorsoCloth;')(THREE);
const torsoBase=new THREE.CylinderGeometry(.18,.16,.3,16,8);
const torsoPos=torsoBase.getAttribute('position');
torsoBase.setAttribute('color',new THREE.BufferAttribute(new Float32Array(torsoPos.count*3).fill(.9),3));
const prior=torsoPos.array.slice(),patterns=[];
for(const role of ['assault','medic','engineer','sniper','heavy']){
 const g=torso(torsoBase,'chest',role),p=g.getAttribute('position'),c=g.getAttribute('color');
 assert.equal(g.userData.foMG04TorsoRole,role);
 assert.equal(torso(torsoBase,'chest',role),g);
 assert.deepEqual(g.index.array,torsoBase.index.array);
 assert.deepEqual(torsoPos.array,prior);
 assert(p.array.every(Number.isFinite)&&c.array.every(v=>v>=.60&&v<=1.06));
 for(let i=0;i<p.count;i++){
   assert.equal(p.getY(i),prior[3*i+1]);assert.equal(p.getZ(i),prior[3*i+2]);
   assert(Math.abs(p.getX(i)-prior[3*i])<.01);
 }
 patterns.push(Array.from(c.array).join(','));
 g.dispose();
}
assert.equal(new Set(patterns).size,5);
assert.equal(torso(torsoBase,'chest','unknown'),torsoBase);
torsoBase.dispose();
console.log('MG04 civilian torso panels, bounds, topology and cache PASS');

const plainTorso=new THREE.CylinderGeometry(.18,.16,.3,16,8);
const plainDecorated=torso(plainTorso,'abdomen','medic');
assert.notEqual(plainDecorated,plainTorso);
assert.equal(plainDecorated.index.count,plainTorso.index.count);
assert(plainDecorated.getAttribute('color').array.every(v=>v>=.60&&v<=1.06));
assert.equal(plainTorso.getAttribute('color'),undefined);
plainDecorated.dispose();plainTorso.dispose();

const trim=new Function('THREE',source.slice(start,end)+'\nreturn foMG07DecorativeCloth;')(THREE);
for(const [kind,g] of [
 ['band',new THREE.CylinderGeometry(.034,.036,.018,10)],
 ['seam',new THREE.BoxGeometry(.007,.006,.096)],
 ['pad',new THREE.BoxGeometry(.039,.012,.035,2,2,2)]
]){
 g.computeBoundingBox();
 const bounds=g.boundingBox.clone(),indices=g.index.array.slice(),p=g.getAttribute('position'),old=p.array.slice();
 assert.equal(trim(g,kind),g);
 assert.equal(g.userData.foMG07DecorativeCloth,kind);
 assert.deepEqual(g.index.array,indices);
 assert.notDeepEqual(p.array,old);
 assert(p.array.every(Number.isFinite)&&g.getAttribute('normal').array.every(Number.isFinite));
 for(let i=0;i<p.count;i++){
   assert(p.getX(i)>=bounds.min.x-1e-7&&p.getX(i)<=bounds.max.x+1e-7);
   assert(p.getY(i)>=bounds.min.y-1e-7&&p.getY(i)<=bounds.max.y+1e-7);
   assert(p.getZ(i)>=bounds.min.z-1e-7&&p.getZ(i)<=bounds.max.z+1e-7);
 }
 g.dispose();
}
console.log('MG07 decorative cloth topology and envelope PASS');
