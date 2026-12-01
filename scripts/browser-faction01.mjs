import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {chromium} from 'playwright';

const src=fs.readFileSync('index.html','utf8');
const out=path.resolve('test-artifacts/faction01');fs.mkdirSync(out,{recursive:true});
const anchor='      window.onload = function () {';
assert(src.includes(anchor),'game entry point');
assert(src.includes('FO_FACTION01_BEGIN arsenal')&&src.includes('FO_FACTION02_BEGIN fire field'));
const hook=String.raw`
window.__foFactionQA={
 ready:()=>!!FO_MAPS.deathmatch&&!!document.getElementById('fo-faction-red'),
 visualCaptureInfo(){
   const size=renderer.getSize(new THREE.Vector2());
   return {cameraPosition:camera.position.toArray(),cameraQuaternion:camera.quaternion.toArray(),
     projection:camera.projectionMatrix.toArray(),width:size.x,height:size.y,
     pixelRatio:renderer.getPixelRatio()};
 },
 clothingPreview(role){
   if(player.team!=='red')throw Error('wrong clothing preview team');
   initPlayerLoadout(role);
   const hands=currentViewmodelMesh.children.filter(n=>n.userData?.foMilis05Hand);
   if(!hands.length)throw Error('missing character clothing');
   const result=hands.map(h=>{
     const colors=new Set(),cloth=[];
     const trimKinds=new Set(h.children.map(n=>n.geometry?.userData?.foMG07DecorativeCloth));
     if(!['band','seam','pad'].every(kind=>trimKinds.has(kind)))
       throw Error('Missing MG07 decorative cloth trim');
     h.traverse(n=>{
       if(!n.isMesh)return;
       const materials=Array.isArray(n.material)?n.material:[n.material];
       for(const m of materials)if(m?.color)colors.add(m.color.getHex());
       if(n.geometry?.userData?.foMG02Fabric){
         const p=n.geometry.getAttribute('position');
         cloth.push({kind:n.geometry.userData.foMG02Fabric,vertices:p.count,
           finite:Array.from(p.array).every(Number.isFinite)});
       }
     });
     return {colors:Array.from(colors),cloth};
   });
   renderer.render(scene,camera);renderer.getContext().finish();
   return {role:player.classId,hands:result};
 },
 milisWeapon(id){
   if(player.team!=='red')throw Error('militia preview requires red player');
   buildViewmodel(id);
   const root=currentViewmodelMesh;
   if(root?.userData?.foMilisModelId!==id)throw Error('missing independent visual identity '+id);
   if(!(root.userData.foMilis04CameraFit>0&&root.userData.foMilis04CameraFit<1))
     throw Error('missing militia camera-fit '+id);
   const wrongSleeves=[];
   root.traverse(n=>{if(n.isMesh&&n.material===WEAPON_MATS.sleeveFabric)
     wrongSleeves.push(n.name||'unnamed');});
   if(wrongSleeves.length)throw Error('blue soldier sleeves visible on militia '+id);
   const actualHands=root.children.filter(n=>n.userData?.foMilis05Hand);
   if(actualHands.length!==(['tt33','molotov'].includes(id)?1:2))
     throw Error('unexpected militia hand count '+id+' '+actualHands.length);
   if(!actualHands.every(h=>h.children.some(n=>n.name==='FO_MILIS05_glove_knuckle') &&
     h.children.some(n=>n.name==='FO_MILIS05_cuff_band')))
     throw Error('missing milis05 glove/cuff detail '+id);
   if(id==='uzi'&&root.userData.foMilis05MechanicalDetail!=='uzi-folding-stock-trigger')
     throw Error('Uzi mechanical art missing');
   if(id==='pkm'&&root.userData.foMilis05MechanicalDetail!=='pkm-feed-belt-bipod')
     throw Error('PKM mechanical art missing');
   if(id==='svd'){
     const tube=root.children.find(n=>n.name==='FO_MILIS05_scope_open_tube');
     const glass=root.children.find(n=>n.name==='FO_MILIS05_scope_front_glass');
     if(!tube?.geometry?.parameters?.openEnded||!glass?.material?.transparent)
       throw Error('SVD scope still has an opaque barrel cap');
   }
   if(!root.userData.foMilis05ArtOnly)throw Error('milis05 visual marker missing');
   const milis09Names={
     akm:'akm-curved-mag-selector-gas-tube',
     svd:'svd-thumbhole-stock-optic-turrets',
     tt33:'tt33-slim-scales-slide-serrations-trigger',
     rpg7:'rpg7-rocket-fins-reinforced-tube-sight'
   };
   if(milis09Names[id]&&root.userData.foMilis09Art!==milis09Names[id])
     throw Error('missing upgraded MILIS09 weapon identity '+id);
   if(id==='akm'&&(!vmRefs.magazineMesh?.children?.length||
     vmRefs.magazineMesh.children.length<5))
     throw Error('AKM curved magazine must animate as one assembly');
   if(id==='tt33'&&(!vmRefs.slideMesh?.parent||
     vmRefs.slideMesh.children.length<7))
     throw Error('TT33 slide serrations detached from moving slide');
   if(id==='svd'&&!root.children.some(n=>n.name==='FO_MILIS09_scope_turret'))
     throw Error('SVD elevation adjustment lost');
   if(['akm','tt33'].includes(id)){
     const old=vmRefs.magazineMesh?.position.clone();
     const t=vmRefs.v287Pose;
     if(!t?.entries?.some(e=>e.node===vmRefs.magazineMesh))
       throw Error('animated magazine missing render pose '+id);
     if(old&&!vmRefs.magazineMesh.position.equals(old))
       throw Error('magazine shifted before render '+id);
   }
   // MILIS10: real Chromium verifies a shared metal texture, moving magazine
   // assemblies, support-hand choreography and exact post-render restoration.
   if(!root.userData.foMilis10MetalRoughness)
     throw Error('MILIS10 finish marker missing '+id);
   let metalMeshCount=0;
   root.traverse(n=>{
     if(n.isMesh&&n.material?.roughnessMap?.name==='FO_MILIS10_metal_roughness_shared')
       metalMeshCount++;
   });
   if(id!=='molotov'&&metalMeshCount<2)
     throw Error('MILIS10 metal finish not applied to weapon '+id);
   // MILIS22: record actual decorative surface usage, not merely metadata.
   const surfaceCounts={wood:0,cloth:0,matte:0};
   const textureNames={'FO_MILIS11_wood_shared':'wood','FO_MILIS20_cloth':'cloth','FO_MILIS20_matte':'matte'};
   root.traverse(n=>{
     if(!n.isMesh)return;
     for(const m of (Array.isArray(n.material)?n.material:[n.material])){
       const role=textureNames[m?.map?.name];
       if(role)surfaceCounts[role]++;
       if(m?.isMeshStandardMaterial&&(!Number.isFinite(m.roughness)||!Number.isFinite(m.metalness)))
         throw Error('non-finite visual material '+id);
     }
   });
   if(!root.userData.foMilis20SurfaceArt||!surfaceCounts.cloth||!surfaceCounts.matte)
     throw Error('missing decorative textile or matte finish '+id);
   if(id!=='molotov'&&root.userData.foMilis11SurfacePalette!==id)
     throw Error('incorrect decorative palette '+id);
   if(foMilis20SurfaceTexture('cloth')===foMilis20SurfaceTexture('matte'))
     throw Error('decorative texture cache aliases distinct surfaces');
   let milis10Motion=null;
   if(id!=='molotov'){
     const pose=vmRefs.v287Pose;
     if(!pose)throw Error('MILIS10 render pose absent '+id);
     const entries=pose.entries.map(e=>({
       node:e.node,pos:e.node.position.clone(),rot:e.node.rotation.clone()
     }));
     const mag=vmRefs.magazineMesh;
     const magBefore=mag?.position.clone(),rotBefore=mag?.rotation.clone();
     const hand=pose.support;
     const handBefore=hand?.position.clone(),handRotBefore=hand?.rotation.clone();
     const actor={alive:true,ads:false,sprinting:false,fireCooldown:0,
       switchAnim:0,reloading:true,reloadDuration:2,reloadTimer:1,
       slideKick:0,boltAnimTimer:0,knifeSwingTimer:0};
     const applied=beginV287RenderPose(vmRefs,actor,1/60);
     let moved=false;
     try{
       if(!applied)throw Error('MILIS10 render pose did not activate '+id);
       if(id==='rpg7'){
         moved=!!hand&&(!hand.position.equals(handBefore)||
           !hand.rotation.equals(handRotBefore));
       }else{
         moved=!!mag&&(!mag.position.equals(magBefore)||
           !mag.rotation.equals(rotBefore));
       }
       if(!moved)throw Error('MILIS10 reload motion missing '+id);
     }finally{
       restoreV287RenderPose(vmRefs);
     }
     const restored=entries.every(e=>e.node.position.equals(e.pos)&&
       e.node.rotation.equals(e.rot));
     if(!restored)throw Error('MILIS10 motion persisted after render '+id);
     milis10Motion={applied,moved,restored};
   }
   const batching=root.userData.foMilis06Batch;
   if(!batching?.refsIntact||!batching.trianglesPreserved)
     throw Error('militia batching broke a magazine/slide reference or triangle count '+id);
   if(batching.meshBefore-batching.meshAfter!==batching.savedDrawCalls)
     throw Error('militia batch model count mismatch '+id);
   if(batching.savedDrawCalls<(['pkm','uzi'].includes(id)?12:3))
     throw Error('militia batching too weak '+id+' '+batching.savedDrawCalls);
   let meshes=0,triangles=0;
   root.traverse(n=>{
     if(!n.isMesh)return;
     meshes++;
     const g=n.geometry,indices=g?.index?.count||g?.attributes?.position?.count||0;
     triangles+=Math.floor(indices/3);
   });
   renderer.render(scene,camera);renderer.getContext().finish();
   const profile=WEAPONS[id];
   const shot=id==='molotov'?null:sound._resolveWeaponProfile(profile.category,profile.id);
   const flash=id==='molotov'?true:!!V273_FLASH_PROFILES[id];
   const world=bots.filter(b=>b.team==='red').map(b=>({
     role:b.classId,weapon:b.mesh?.weaponPivot?.userData?.foMilisWorldWeapon||null
   }));
   return {id,meshes,triangles,hands:actualHands.length,batching,
     metalMeshCount,milis10Motion,surfaceCounts,
     cameraScale:root.scale.x,muzzle:[vmRefs.muzzlePoint.position.x,
      vmRefs.muzzlePoint.position.y,vmRefs.muzzlePoint.position.z],
     flash,shot:!!shot,world,
     drawCalls:renderer.info.render.calls};
 },
 previewAds(id){
   if(player.team!=='red')throw Error('ADS preview must use militia player');
   const root=currentViewmodelMesh;
   if(root?.userData?.foMilisModelId!==id)throw Error('ADS requires the selected militia weapon');
   const w=WEAPONS[id],align=w.adsAlign;
   if(!align)throw Error('missing ADS alignment for '+id);
   const sight={
      akm:[0,.081,.047],uzi:[0,.105,.064],svd:[.020,.098,.015],
      pkm:[0,.109,.065],tt33:[0,.086,.024],rpg7:[-.035,.108,-.048]
   }[id];
   if(!sight)throw Error('no visual sight calibration for '+id);
   this._adsState={position:viewmodelGroup.position.clone(),
       rotation:viewmodelGroup.rotation.clone(),fov:camera.fov};
   const visual=FO_MILIS05_ADS_VISUAL[id]||[0,0];
   viewmodelGroup.position.set(align.adsX+visual[0],align.adsY+visual[1],align.adsZ);
   viewmodelGroup.rotation.set(0,0,0);
   camera.fov=w.adsFov;camera.updateProjectionMatrix();
   camera.updateMatrixWorld(true);
   const ndc=root.localToWorld(new THREE.Vector3(...sight)).project(camera);
   renderer.render(scene,camera);renderer.getContext().finish();
   return {id,sightScreen:[ndc.x,ndc.y],fov:camera.fov,
     drawCalls:renderer.info.render.calls};
 },
 restoreAds(){
   const s=this._adsState;if(!s)throw Error('ADS preview not active');
   viewmodelGroup.position.copy(s.position);
   viewmodelGroup.rotation.copy(s.rotation);
   camera.fov=s.fov;camera.updateProjectionMatrix();
   this._adsState=null;
 },
 start(team,mode){
   const radio=document.querySelector('input[name="fo-faction"][value="'+team+'"]');
   radio.checked=true;radio.dispatchEvent(new Event('change',{bubbles:true}));
   const select=document.getElementById('fo-game-mode');
   select.value=mode;select.dispatchEvent(new Event('change',{bubbles:true}));
   matchState.started=false;matchState.ended=false;
   document.getElementById('menu-overlay').classList.remove('hidden');
   document.getElementById('btn-deploy').click();
   const counts={blue:bots.filter(b=>b.team==='blue').length,red:bots.filter(b=>b.team==='red').length};
   const rows=foBombActors();
   updateScoreboardUI();
   const scoreboard={blue:document.getElementById('sb-blue-list').textContent,
                     red:document.getElementById('sb-red-list').textContent};
   const options={};
   for(const id of ['assault','medic','engineer','sniper','heavy']){
     const slots=foFactionSlots(team,id);
     initPlayerLoadout(id);
     const primary=getCurrentWeapon();
     if(primary.id!==slots[1]||!currentViewmodelMesh)throw Error('primary weapon equip '+id);
     if(!player.ammoState[primary.id]||!WEAPONS[primary.id])throw Error('missing firearm inventory '+id);
     const names=[1,2,3,4].map(k=>slots[k]||null);
     if(slots[4]){
       switchSlot(4);
       if(getCurrentWeapon()?.id!==slots[4])throw Error('slot 4 weapon mismatch '+id);
       const hud=document.getElementById('slot-name-4').textContent;
       if(slots[4]!=='drone'&&!hud.includes(WEAPONS[slots[4]].slotName))throw Error('slot 4 label '+id+' '+hud);
     }
     options[id]={names,primary:primary.name};
   }
   initPlayerLoadout('assault');
   renderer.render(scene,camera);renderer.getContext().finish();
   return {team:player.team,mode:matchState.mode,spawnZ:player.pos.z,
     yaw:player.yaw,counts,playerActor:rows.find(a=>a.id==='player')?.team,
     scoreboard,options,drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles};
 },
 molotov(){
   if(player.team!=='red'||matchState.mode!=='deathmatch')throw Error('wrong Molotov QA stage');
   initPlayerLoadout('assault');switchSlot(4);
   const ammo=player.ammoState.molotov.mag;
   const p=player.pos.clone();p.y=1.35;
   throwGrenade(p,new THREE.Vector3(0,-.5,1),player.name,player.team);
   let steps=0;
   while(activeFires.length===0&&steps++<110)updateEntitiesAndFX(.05);
   if(activeFires.length!==1||activeGrenades.some(g=>g.kind==='molotov'))
     throw Error('Molotov did not ignite on contact');
   const fire=activeFires[0],blue=bots.find(b=>b.team==='blue'),red=bots.find(b=>b.team==='red');
   const originalBlue=blue.pos.clone(),originalRed=red.pos.clone();
   const ePos=fire.pos.clone().add(new THREE.Vector3(.65,0,.2));
   blue.pos.copy(ePos);red.pos.copy(ePos);
   blue.hp=100;blue.alive=true;red.hp=100;red.alive=true;
   for(let i=0;i<4;i++)foUpdateMolotovFires(.5);
   const damaged=blue.hp,friend=red.hp;
   blue.pos.copy(originalBlue);red.pos.copy(originalRed);
   renderer.render(scene,camera);renderer.getContext().finish();
   const before=activeFires.length;
   for(let i=0;i<12;i++)foUpdateMolotovFires(.5);
   const after=activeFires.length;
   return {ammo,kind:'molotov',before,after,damaged,friend,
     drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles};
 },
 reset(){
   const g=foIgniteMolotov(player.pos,player.name,'red');
   const before=activeFires.length;clearAllMatchEntities();
   return {before,after:activeFires.length,released:g.foReleased};
 }
};`;
const gameHtml=src.replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','/three.min.js')
  .replace(anchor,hook+anchor);
const server=createServer((req,res)=>{
 if(req.url==='/three.min.js'){
  res.writeHead(200,{'content-type':'text/javascript'});
  res.end(fs.readFileSync('node_modules/three/build/three.min.js'));return;
 }
 res.writeHead(200,{'content-type':'text/html; charset=utf-8'});res.end(gameHtml);
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const report={scenarios:[],errors:[]};
let browser;
try{
 browser=await chromium.launch({headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--enable-webgl','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']});
 const page=await browser.newPage({viewport:{width:1280,height:800},deviceScaleFactor:1});
 page.on('pageerror',e=>report.errors.push(String(e)));
 await page.route('https://cdn.tailwindcss.com/**',r=>r.fulfill({contentType:'text/javascript',body:''}));
 await page.route('https://fonts.googleapis.com/**',r=>r.fulfill({contentType:'text/css',body:''}));
 await page.addInitScript(()=>{window.requestAnimationFrame=()=>1;});
 await page.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'load',timeout:80000});
 await page.waitForFunction(()=>window.__foFactionQA?.ready(),null,{timeout:20000});
 for(const mode of ['deathmatch','bomb','rescue'])for(const team of ['blue','red']){
   const r=await page.evaluate(({mode,team})=>window.__foFactionQA.start(team,mode),{team,mode});
   assert.equal(r.team,team);assert.equal(r.mode,mode);
   assert.equal(r.playerActor,team);
   assert.equal(r.counts.blue+(team==='blue'?1:0),6);
   assert.equal(r.counts.red+(team==='red'?1:0),6);
   assert.equal(team==='red'?r.spawnZ<0:r.spawnZ>0,true);
   assert(Math.abs(r.yaw-(team==='red'?Math.PI:0))<.01);
   assert(r.scoreboard[team].includes('SEN (OYUNCU)'));
   assert(!r.scoreboard[team==='blue'?'red':'blue'].includes('SEN (OYUNCU)'));
   assert(r.drawCalls>0&&r.triangles>0);
   assert.equal(r.options.medic.names[1],team==='red'?'tt33':'p320');
   assert.equal(r.options.medic.names[0],team==='red'?'uzi':'mp7');
   assert.equal(r.options.heavy.names[3],team==='red'?'rpg7':'carlgustaf');
   assert.equal(r.options.assault.names[3],team==='red'?'molotov':'m67');
   const fn='faction-'+mode+'-'+team+'.png';
   await page.screenshot({path:path.join(out,fn),animations:'disabled'});
   report.scenarios.push({mode,team,...r,image:fn});
 }
 // Verify distinctive full-resolution militia viewmodels and presentation-only world identity.
 await page.evaluate(()=>window.__foFactionQA.start('red','deathmatch'));
 report.clothing=[];
 const profiles={
   assault:[0x454c4a,0x303638,0x343634,0x454946],
   medic:[0x536064,0x414c50,0x373c3e,0x50595a],
   engineer:[0x605a52,0x45423e,0x3d3936,0x57524b],
   sniper:[0x4c514b,0x373d39,0x303735,0x464d47],
   heavy:[0x65615b,0x4b4744,0x3f3b37,0x56514d]
 };
 for(const [role,colors] of Object.entries(profiles)){
   const r=await page.evaluate(role=>window.__foFactionQA.clothingPreview(role),role);
   assert.equal(r.role,role);
   const visibleColors=new Set(r.hands.flatMap(h=>h.colors));
   for(const color of colors)assert(visibleColors.has(color),'missing class clothing palette '+role+' '+color);
   const cloth=r.hands.flatMap(h=>h.cloth);
   assert(cloth.some(n=>n.kind==='sleeve')&&cloth.every(n=>n.finite&&n.vertices>0),'missing class cloth geometry '+role);
   const image='mg04-clothing-'+role+'.png';
   await page.screenshot({path:path.join(out,image),animations:'disabled'});
   report.clothing.push({...r,image});
 }
 await page.evaluate(()=>window.__foFactionQA.start('red','deathmatch'));
 report.weapons=[];
 for(const id of ['akm','uzi','svd','pkm','tt33','rpg7','molotov']){
   const r=await page.evaluate(id=>window.__foFactionQA.milisWeapon(id),id);
   assert.equal(r.id,id);
   assert(r.meshes>=10,'low-detail or absent militia model '+id);
   assert(r.triangles>80,'missing modeled geometry '+id);
   const baselineTriangles={akm:1548,uzi:1932,svd:1838,pkm:2848,
     tt33:824,rpg7:1640,molotov:551};
   if(['akm','svd','tt33','rpg7'].includes(id))
     assert(r.triangles>baselineTriangles[id]+90,
       'MILIS09 model did not gain expected mechanical detail '+id);
   else
     assert.equal(r.triangles,baselineTriangles[id],
       'untouched MILIS06 weapon triangle regression '+id);
   assert(r.batching.savedDrawCalls>=3,
     'batching failed to reduce model draw calls '+id);
   assert(r.flash,'missing flash visual profile '+id);
   assert(id==='molotov'||r.shot,'missing audio shot identity '+id);
   assert(r.drawCalls>0,'no WebGL submission for '+id);
   assert(r.world.some(w=>w.weapon),'missing third-person militia weapon mapping');
   const image='milis03-'+id+'.png';
   await page.screenshot({path:path.join(out,image),animations:'disabled'});
   let ads=null;
   if(id!=='molotov'){
     ads=await page.evaluate(id=>window.__foFactionQA.previewAds(id),id);
     assert(Number.isFinite(ads.sightScreen[0])&&Number.isFinite(ads.sightScreen[1]));
     assert(Math.abs(ads.sightScreen[0])<.13&&Math.abs(ads.sightScreen[1])<.13,
       'Militia ADS sight is not visually centered '+id+' '+ads.sightScreen);
     const adsImage='milis05-ads-'+id+'.png';
     await page.screenshot({path:path.join(out,adsImage),animations:'disabled'});
     ads.image=adsImage;
     await page.evaluate(()=>window.__foFactionQA.restoreAds());
   }
   report.weapons.push({...r,image,ads});
 }
 await page.evaluate(()=>window.__foFactionQA.start('red','deathmatch'));
 // Molotov only on militia deathmatch; check impact, enemy-only fire, cleanup.
 await page.evaluate(()=>window.__foFactionQA.start('red','deathmatch'));
 report.molotov=await page.evaluate(()=>window.__foFactionQA.molotov());
 assert.equal(report.molotov.kind,'molotov');
 assert.equal(report.molotov.friend,100,'fire cannot hurt same-team actor');
 assert(report.molotov.damaged<100,'Molotov fire hurts visible enemy');
 assert.equal(report.molotov.after,0,'Molotov must expire');
 await page.screenshot({path:path.join(out,'faction-molotov.png'),animations:'disabled'});
 report.reset=await page.evaluate(()=>window.__foFactionQA.reset());
 assert(report.reset.before>0&&report.reset.after===0&&report.reset.released);
 // FO_MILIS33: independent seeded scene snapshots, without changing the normal acceptance run.
 const visual=await browser.newPage({viewport:{width:1280,height:800},deviceScaleFactor:1});
 try {
   visual.on('pageerror',e=>report.errors.push(String(e)));
   await visual.route('https://cdn.tailwindcss.com/**',r=>r.fulfill({contentType:'text/javascript',body:''}));
   await visual.route('https://fonts.googleapis.com/**',r=>r.fulfill({contentType:'text/css',body:''}));
   const seed=3302026;
   await visual.addInitScript(s=>{
     window.requestAnimationFrame=()=>1;
     let state=s>>>0;
     Math.random=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296;};
   },seed);
   // FO_MILIS34: repeat the same capture procedure and report exact-byte repeatability separately.
   report.visualComparison={seed,viewport:{width:1280,height:800},deviceScaleFactor:1,frames:[],repeatability:[]};
   for(const pass of [1,2])for(const mode of ['deathmatch','bomb','rescue']){
     await visual.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'load',timeout:80000});
     await visual.waitForFunction(()=>window.__foFactionQA?.ready(),null,{timeout:20000});
     await visual.evaluate(m=>window.__foFactionQA.start('red',m),mode);
     const capture=await visual.evaluate(()=>window.__foFactionQA.visualCaptureInfo());
     assert(capture.cameraPosition.every(Number.isFinite));
     assert(capture.cameraQuaternion.every(Number.isFinite));
     const image=(pass===1?'milis33-scene-':'milis34-repeat-')+mode+'.png';
     const png=await visual.screenshot({path:path.join(out,image),animations:'disabled'});
     if(pass===1){
       report.visualComparison.frames.push({mode,image,...capture});
     }else{
       const first=report.visualComparison.frames.find(frame=>frame.mode===mode);
       const keys=Object.keys(capture);
       const metadataEqual=keys.every(key=>JSON.stringify(first[key])===JSON.stringify(capture[key]));
       const pngBytesEqual=png.equals(fs.readFileSync(path.join(out,first.image)));
       report.visualComparison.repeatability.push({mode,firstImage:first.image,repeatImage:image,metadataEqual,pngBytesEqual});
     }
   }
 } finally {await visual.close();}
 assert.deepEqual(report.errors,[]);
 fs.writeFileSync(path.join(out,'faction01-report.json'),JSON.stringify(report,null,2));
 console.log('PASS MILIS10 Chromium/WebGL: metal finishes, reload poses and exact restore; 7 militia weapons, 6 ADS sights, 3 modes, Molotov');
}catch(e){
 process.exitCode=1;report.errors.push(String(e));
 fs.writeFileSync(path.join(out,'faction01-report.json'),JSON.stringify(report,null,2));
 console.error('FAIL FACTION01',String(e));
}finally{
 await browser?.close();await new Promise(r=>server.close(r));
}