// FRONT OPERATION / MILIS07 — desktop and emulated mobile viewmodel benchmark.
// This test does not run on an actual phone. It is a Playwright/Chromium
// software-WebGL measurement and validates transitions without changing gameplay.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {chromium} from 'playwright';

const dir=path.resolve('test-artifacts/milis07');fs.mkdirSync(dir,{recursive:true});
const game=fs.readFileSync('index.html','utf8');
const anchor='      window.onload = function () {';
const batchCall='if(root.userData.foMilisModelId)foMilis06BatchStatic(root,vmRefs);';
assert(game.includes(anchor)&&game.includes(batchCall),'MILIS06 must be present');

const hook=String.raw`
window.__foM07={
 ready:()=>!!FO_MAPS.deathmatch&&!!document.getElementById('fo-faction-red'),
 start(){
   const red=document.querySelector('input[name="fo-faction"][value="red"]');
   red.checked=true;red.dispatchEvent(new Event('change',{bubbles:true}));
   const select=document.getElementById('fo-game-mode');
   select.value='deathmatch';select.dispatchEvent(new Event('change',{bubbles:true}));
   matchState.started=false;matchState.ended=false;
   document.getElementById('menu-overlay').classList.remove('hidden');
   document.getElementById('btn-deploy').click();
   gamePaused=true;
   if(!matchState.started||player.team!=='red'||!player.alive)
     throw Error('MILIS07 did not deploy red player');
   return {team:player.team,mode:matchState.mode,pixelRatio:renderer.getPixelRatio(),
     canvas:[canvas.width,canvas.height]};
 },
 bench(id,unbatched,repeats=5){
   window.__foMilis07NoBatch=unbatched;
   buildViewmodel(id);
   player.ads=false;player.reloading=false;player.sprinting=false;
   player.switchAnim=0;
   viewmodelGroup.visible=true;currentViewmodelMesh.visible=true;
   const root=currentViewmodelMesh;
   const times=[],drawCalls=[],triangleCounts=[];
   renderer.render(scene,camera);renderer.getContext().finish();
   for(let k=0;k<repeats;k++){
     const start=performance.now();
     renderer.render(scene,camera);
     renderer.getContext().finish();
     times.push(performance.now()-start);
     drawCalls.push(renderer.info.render.calls);
     triangleCounts.push(renderer.info.render.triangles);
   }
   const batch=root.userData.foMilis06Batch||null;
   const refState={mag:!!vmRefs.magazineMesh?.parent,
     muzzle:!!vmRefs.muzzlePoint?.parent,eject:!!vmRefs.ejectPoint?.parent,
     renderPose:!!vmRefs.v287Pose};
   const model=(()=>{let meshes=0,triangles=0;
     root.traverse(x=>{
       if(!x.isMesh)return;
       meshes++;
       const g=x.geometry;
       triangles+=(g.index?.count||g.attributes?.position?.count||0)/3;
     });
     return {meshes,triangles};
   })();
   return {id,unbatched,times,drawCalls,triangleCounts,batch,
     sceneTriangles:triangleCounts[0],calls:drawCalls[0],
     modelTriangles:model.triangles,refState,meshCount:model.meshes,
     portrait:this.fitStatus(),
     scopeProtected:id==='svd'?!!root.children.find(n=>n.name==='FO_MILIS05_scope_open_tube'):null};
 },
 fitStatus(){
   const root=currentViewmodelMesh;
   root.updateMatrixWorld(true);camera.updateMatrixWorld(true);
   const ndc=root.getWorldPosition(new THREE.Vector3()).project(camera);
   return {weapon:root.userData.foMilisModelId,
     shift:root.userData.foMilis07Portrait,
     ndc:[ndc.x,ndc.y],aspect:camera.aspect};
 },
 previewSight(id){
   const root=currentViewmodelMesh;
   if(root.userData.foMilisModelId!==id)throw Error('wrong weapon for ADS '+id);
   const w=WEAPONS[id],align=w.adsAlign,offset=FO_MILIS05_ADS_VISUAL[id];
   const sight={uzi:[0,.105,.064],pkm:[0,.109,.065],
     svd:[.020,.098,.015]}[id];
   if(!align||!offset||!sight)throw Error('missing visual sight config '+id);
   const saved={pos:viewmodelGroup.position.clone(),
     rot:viewmodelGroup.rotation.clone(),fov:camera.fov};
   try{
     viewmodelGroup.position.set(align.adsX+offset[0]-
       (root.userData.foMilis07Portrait?.x||0),align.adsY+offset[1],align.adsZ);
     viewmodelGroup.rotation.set(0,0,0);
     camera.fov=w.adsFov;camera.updateProjectionMatrix();
     camera.updateMatrixWorld(true);root.updateMatrixWorld(true);
     const ndc=root.localToWorld(new THREE.Vector3(...sight)).project(camera);
     return {id,ndc:[ndc.x,ndc.y]};
   }finally{
     viewmodelGroup.position.copy(saved.pos);
     viewmodelGroup.rotation.copy(saved.rot);
     camera.fov=saved.fov;camera.updateProjectionMatrix();
   }
 },
 beginPose(id,phase){
   const root=currentViewmodelMesh;
   if(root?.userData.foMilisModelId!==id)buildViewmodel(id);
   player.alive=true;player.ads=false;player.reloading=false;player.sprinting=false;
   player.fireCooldown=0;player.switchAnim=phase;
   viewmodelGroup.visible=true;currentViewmodelMesh.visible=true;
   const pose=vmRefs.v287Pose;
   const snapshot=()=>JSON.stringify(pose.entries.map(e=>[
     e.node.position.toArray(),e.node.rotation.toArray(),e.node.scale.toArray()]));
   const before=snapshot(),begin=beginV287RenderPose(vmRefs,player,.016,false);
   if(!begin||!pose.active)throw Error('render pose failed to begin '+id+' '+phase);
   renderer.render(scene,camera);renderer.getContext().finish();
   this._poseRestore={snapshot,before};
   return {id,phase,drawCalls:renderer.info.render.calls,
     triangles:renderer.info.render.triangles,active:pose.active};
 },
 endPose(){
   if(!this._poseRestore)throw Error('missing pose start');
   restoreV287RenderPose(vmRefs);
   const {snapshot,before}=this._poseRestore;this._poseRestore=null;
   return {restored:snapshot()===before,active:vmRefs.v287Pose?.active};
 },
 stress(classId,altSlot,count=18,unbatched=false){
   window.__foMilis07NoBatch=unbatched;
   player.alive=true;initPlayerLoadout(classId);
   const samples=[],ids=[],mems=[];
   for(let i=0;i<count;i++){
     const slot=i%2===0?altSlot:1;
     const started=performance.now();
     switchSlot(slot);
     samples.push(performance.now()-started);
     const w=getCurrentWeapon();
     if(!w||!currentViewmodelMesh||!vmRefs.v287Pose)throw Error('failed rapid equip '+classId+' '+slot);
     const b=currentViewmodelMesh.userData.foMilis06Batch;
     if(!unbatched&&(!b?.refsIntact||!b.trianglesPreserved))throw Error('invalid batching after rapid swap');
     if(!vmRefs.muzzlePoint.parent||!vmRefs.ejectPoint.parent)throw Error('lost muzzle/ejection refs');
     ids.push(w.id);
     if(performance.memory?.usedJSHeapSize)mems.push(performance.memory.usedJSHeapSize);
   }
   return {classId,altSlot,count,unbatched,samples,ids,
     memoryStart:mems[0]??null,memoryEnd:mems.at(-1)??null,
     endSlot:player.slot,endWeapon:getCurrentWeapon()?.id,
     endBatch:currentViewmodelMesh.userData.foMilis06Batch??null};
 },
 drawCurve(id){
   window.__foMilis07NoBatch=false;
   buildViewmodel(id);
   player.alive=true;player.ads=false;player.reloading=false;
   player.sprinting=false;player.fireCooldown=0;
   const samples=[];
   for(const phase of [1,.75,.5,.25,0]){
     player.switchAnim=phase;
     const y=viewmodelGroup.position.y;
     const x=viewmodelGroup.rotation.x;
     const active=beginV287RenderPose(vmRefs,player,.016,false);
     if(!active)throw Error('cannot render draw curve '+id);
     const dy=viewmodelGroup.position.y-y;
     const pitch=viewmodelGroup.rotation.x-x;
     restoreV287RenderPose(vmRefs);
     if(vmRefs.v287Pose.active||Math.abs(viewmodelGroup.position.y-y)>1e-9)
       throw Error('draw pose restore failed '+id);
     samples.push({phase,dy,pitch});
   }
   return {id,samples};
 }
};
`;
const modified=game.replace(batchCall,
  'if(!window.__foMilis07NoBatch&&root.userData.foMilisModelId)foMilis06BatchStatic(root,vmRefs);'
).replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','/three.min.js')
 .replace(anchor,hook+anchor);
const server=createServer((req,res)=>{
 if(req.url==='/three.min.js'){
   res.writeHead(200,{'content-type':'text/javascript'});
   res.end(fs.readFileSync('node_modules/three/build/three.min.js'));return;
 }
 res.writeHead(200,{'content-type':'text/html; charset=utf-8'});res.end(modified);
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const median=values=>{
 const s=values.slice().sort((a,b)=>a-b);
 return s.length%2?s[(s.length-1)/2]:(s[s.length/2-1]+s[s.length/2])/2;
};
const report={tool:'Chromium SwiftShader / desktop and mobile viewport emulation',
  note:'Not a physical-device benchmark or a live multiplayer frame-rate result',
  platforms:[],errors:[]};
let browser;
try{
 browser=await chromium.launch({headless:true,
   args:['--no-sandbox','--disable-dev-shm-usage','--enable-webgl',
     '--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']});
 for(const spec of [
  {label:'desktop-1280x800-dpr1',viewport:{width:1280,height:800},deviceScaleFactor:1,isMobile:false,hasTouch:false},
  {label:'mobile-393x852-dpr2',viewport:{width:393,height:852},deviceScaleFactor:2,isMobile:true,hasTouch:true}
 ]){
   const context=await browser.newContext({viewport:spec.viewport,
     deviceScaleFactor:spec.deviceScaleFactor,isMobile:spec.isMobile,
     hasTouch:spec.hasTouch,ignoreHTTPSErrors:true});
   const page=await context.newPage();
   const errors=[];
   page.on('pageerror',e=>errors.push(String(e)));
   await page.addInitScript(()=>{window.requestAnimationFrame=()=>1;});
   await page.route('https://cdn.tailwindcss.com/**',r=>
     r.fulfill({contentType:'text/javascript',body:''}));
   await page.route('https://fonts.googleapis.com/**',r=>
     r.fulfill({contentType:'text/css',body:''}));
   await page.goto('http://127.0.0.1:'+server.address().port+'/',
     {waitUntil:'load',timeout:90000});
   await page.waitForFunction(()=>window.__foM07?.ready(),null,{timeout:30000});
   const deployed=await page.evaluate(()=>window.__foM07.start());
   assert.equal(deployed.team,'red');
   assert.equal(deployed.mode,'deathmatch');
   const entry={platform:spec.label,viewport:spec.viewport,
     dpr:deployed.pixelRatio,canvas:deployed.canvas,benchmark:[],switches:[],
     poseFrames:[],drawCurves:[],errors};
   for(const id of ['akm','uzi','svd','pkm','tt33','rpg7','molotov','hk416']){
     const curve=await page.evaluate(id=>window.__foM07.drawCurve(id),id);
     assert.equal(curve.samples.length,5);
     const drops=curve.samples.map(x=>-x.dy);
     assert(Math.abs(drops.at(-1))<1e-8,'switch must end at rest '+id);
     if(id==='hk416'){
       assert(Math.abs(drops[0])<1e-8,'soldier switch pose unexpectedly changed');
     }else{
       assert(drops[0]>.010,'militia incoming weapon is not lowered '+id);
       for(let k=1;k<drops.length;k++)
         assert(drops[k]<=drops[k-1]+1e-8,
           'militia draw animation is not monotonic '+id+' '+drops);
     }
     entry.drawCurves.push(curve);
     // MILIS09: preserve a real WebGL frame of the updated silhouettes in
     // desktop and portrait-mobile layouts, with the draw pose restored.
     if(!spec.isMobile&&['akm','svd','tt33','rpg7'].includes(id)){
       await page.evaluate(id=>window.__foM07.bench(id,false,1),id);
       const image=spec.label+'-milis09-'+id+'.png';
       await page.screenshot({path:path.join(dir,image),
         animations:'disabled',timeout:90000});
       entry.poseFrames.push({id,kind:'milis09-desktop-inspection',file:image});
     }
   }
   for(const id of ['uzi','pkm','svd']){
     const samples=[];
     for(const unbatched of [true,false]){
       const result=await page.evaluate(({id,unbatched})=>
         window.__foM07.bench(id,unbatched,4),{id,unbatched});
       // The game has mutable render-only effects; whole-scene triangles and
       // visible draws can vary between successive samples despite frozen AI.
       // Preserve the complete arrays for audit rather than asserting falsely
       // that all frame totals are identical.
       assert(result.drawCalls.every(n=>n>0));
       assert(result.triangleCounts.every(n=>n>0));
       assert(Object.values(result.refState).every(Boolean),
         'lost equipment/animation references '+id);
       samples.push({...result,medianMs:median(result.times)});
     }
     const [base,optimized]=samples;
     // Full scene triangles can change slightly because combining geometry
     // changes mesh-level frustum culling. The actual weapon geometry must be
     // *exactly* preserved; unlike global render counts this is deterministic.
     assert.equal(base.modelTriangles,optimized.modelTriangles,
       'militia weapon geometry triangles changed '+id);
     assert(median(optimized.drawCalls)<median(base.drawCalls),
       'median draw call regression '+id+' '+
       JSON.stringify([base.drawCalls,optimized.drawCalls]));
     assert(optimized.batch?.savedDrawCalls>=10,'batching was not applied '+id);
     assert(optimized.batch.refsIntact&&optimized.batch.trianglesPreserved);
     assert.equal(optimized.portrait.shift.strength,
       spec.isMobile?1:0,'portrait fit did not match screen ratio '+id);
     assert(optimized.portrait.ndc[0]<.95&&optimized.portrait.ndc[0]>-.75,
       'militia gun root outside viewport '+id+' '+
       JSON.stringify(optimized.portrait));
     const sight=await page.evaluate(id=>window.__foM07.previewSight(id),id);
     assert(Math.abs(sight.ndc[0])<.13&&Math.abs(sight.ndc[1])<.13,
       'portrait aim sight no longer centered '+JSON.stringify(sight));
     entry.benchmark.push({id,unbatched:base,optimized,sight,
       savedDrawCalls:median(base.drawCalls)-median(optimized.drawCalls),
       medianMsChange:optimized.medianMs-base.medianMs});
   }
   if(spec.isMobile){
     // Rotation should restore the desktop gun offsets without an equipment
     // switch and then re-apply portrait positioning when rotated back.
     const before=await page.evaluate(()=>window.__foM07.fitStatus());
     await page.setViewportSize({width:852,height:393});
     // In Chromium mobile emulation setViewportSize does not always dispatch
     // a resize event immediately. Send the resize event explicitly, exactly
     // as the game listener receives on a physical orientation change.
     await page.evaluate(()=>window.dispatchEvent(new Event('resize')));
     const landscape=await page.evaluate(()=>window.__foM07.fitStatus());
     assert.equal(landscape.shift.strength,0,
       'rotate-to-landscape failed '+JSON.stringify(landscape));
     await page.setViewportSize({width:393,height:852});
     await page.evaluate(()=>window.dispatchEvent(new Event('resize')));
     const portrait=await page.evaluate(()=>window.__foM07.fitStatus());
     assert.equal(portrait.shift.strength,1,
       'rotate-back-to-portrait failed '+JSON.stringify(portrait));
     entry.rotation={before,landscape,portrait};
   }
   for(const {classId,altSlot} of [
    {classId:'medic',altSlot:2},{classId:'heavy',altSlot:4},
    {classId:'assault',altSlot:4},{classId:'sniper',altSlot:2}
   ]){
     const result=await page.evaluate(({classId,altSlot})=>
       window.__foM07.stress(classId,altSlot,18,false),{classId,altSlot});
     assert.equal(result.count,18);
     assert.equal(result.ids.length,18);
     assert.equal(result.endSlot,1);
     entry.switches.push({...result,medianMs:median(result.samples)});
   }
   for(const id of ['uzi','pkm']){
     await page.evaluate(id=>window.__foM07.bench(id,false,1),id);
     for(const phase of [1,.5,0]){
       const pose=await page.evaluate(({id,phase})=>
         window.__foM07.beginPose(id,phase),{id,phase});
       assert(pose.active&&pose.drawCalls>0);
       const file=spec.label+'-'+id+'-switch-'+String(phase).replace('.','p')+'.png';
       await page.screenshot({path:path.join(dir,file),animations:'disabled'});
       const restored=await page.evaluate(()=>window.__foM07.endPose());
       assert(restored.restored&&!restored.active,
         'render pose did not return to its original state '+id+' '+phase);
       entry.poseFrames.push({...pose,file,restored});
     }
   }
   assert.deepEqual(errors,[],spec.label+' JS errors');
   report.platforms.push(entry);
   await context.close();
 }
 assert.deepEqual(report.errors,[]);
 console.log('PASS MILIS07 desktop/mobile viewport draw-call, 72 rapid swaps per platform, pose render restore');
}catch(e){
 process.exitCode=1;report.errors.push(String(e));
 console.error('FAIL MILIS07',String(e));
}finally{
 fs.writeFileSync(path.join(dir,'milis07-report.json'),JSON.stringify(report,null,2));
 await browser?.close();
 await new Promise(resolve=>server.close(resolve));
}
