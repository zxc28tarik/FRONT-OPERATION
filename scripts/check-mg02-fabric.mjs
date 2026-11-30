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
