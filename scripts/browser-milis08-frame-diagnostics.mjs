// FRONT OPERATION / FO MILIS08 — isolate weapon-frame spikes from map and
// software-GPU flush stalls. Diagnostics only; no game source or weapon stats edit.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {chromium} from 'playwright';

const out=path.resolve('test-artifacts/milis08');fs.mkdirSync(out,{recursive:true});
const game=fs.readFileSync('index.html','utf8');
const anchor='      window.onload = function () {';
assert(game.includes(anchor),'missing game boot anchor');
const hook=String.raw`
window.__foM08={
 ready:()=>!!FO_MAPS.deathmatch&&!!document.getElementById('fo-faction-red'),
 start(){
   const r=document.querySelector('input[name="fo-faction"][value="red"]');
   r.checked=true;r.dispatchEvent(new Event('change',{bubbles:true}));
   const selector=document.getElementById('fo-game-mode');
   selector.value='deathmatch';selector.dispatchEvent(new Event('change',{bubbles:true}));
   matchState.started=false;matchState.ended=false;
   document.getElementById('menu-overlay').classList.remove('hidden');
   document.getElementById('btn-deploy').click();
   gamePaused=true;
   if(!matchState.started||!player.alive||player.team!=='red')
     throw Error('failed militia start');
   return {width:canvas.width,height:canvas.height,dpr:renderer.getPixelRatio(),
     webglRenderer:renderer.getContext().getParameter(renderer.getContext().RENDERER),
     extensions:renderer.getContext().getSupportedExtensions()?.length||0};
 },
 frameSamples(id,rounds=5){
   player.ads=false;player.reloading=false;player.switchAnim=0;
   buildViewmodel(id);
   viewmodelGroup.visible=true;currentViewmodelMesh.visible=true;
   const root=currentViewmodelMesh;
   if(root.userData.foMilisModelId!==id)throw Error('incorrect model '+id);
   const batch=root.userData.foMilis06Batch;
   if(!batch?.refsIntact||!batch?.trianglesPreserved)
     throw Error('bad model merge '+id);
   const isolated=new THREE.Scene();
   isolated.background=new THREE.Color(0x505e68);
   isolated.add(new THREE.HemisphereLight(0xcdd8e1,0x454348,1.0));
   const localCam=new THREE.PerspectiveCamera(camera.fov,camera.aspect,.03,280);
   localCam.position.set(0,0,0);localCam.rotation.set(0,0,0);
   const copiedGroup=viewmodelGroup.clone(true);
   copiedGroup.visible=true;
   localCam.add(copiedGroup);isolated.add(localCam);
   const isolatedModel=(()=>{let n=0;copiedGroup.traverse(o=>{if(o.isMesh)n++;});return n;})();
   if(isolatedModel!==batch.meshAfter)
     throw Error('isolated model lost or gained meshes '+id+' '+isolatedModel);
   const gl=renderer.getContext();
   const samples=[];
   const draw=(mode,warm=false)=>{
     const saved=viewmodelGroup.visible;
     const stage=mode==='isolated'?isolated:scene;
     const cam=mode==='isolated'?localCam:camera;
     if(mode==='world-only')viewmodelGroup.visible=false;
     else if(mode==='world-and-weapon')viewmodelGroup.visible=true;
     const t=performance.now();
     renderer.render(stage,cam);
     const jsRenderMs=performance.now()-t;
     gl.finish();
     const totalMs=performance.now()-t;
     const reading={mode,totalMs,jsRenderMs,flushMs:Math.max(0,totalMs-jsRenderMs),
       calls:renderer.info.render.calls,triangles:renderer.info.render.triangles};
     viewmodelGroup.visible=saved;
     if(!warm)samples.push(reading);
     return reading;
   };
   try{
     // Warm full scene and isolated buffers to avoid first-compile bias.
     for(let j=0;j<2;j++)for(const mode of
       ['world-only','world-and-weapon','isolated'])draw(mode,true);
     for(let j=0;j<rounds;j++){
       const order=['world-only','world-and-weapon','isolated'];
       for(let k=0;k<order.length;k++)draw(order[(k+j)%order.length]);
     }
   }finally{
     viewmodelGroup.visible=true;
   }
   return {id,rounds,samples,batch,
     geometryTriangles:(()=>{let n=0;root.traverse(o=>{
       if(!o.isMesh)return;const g=o.geometry;
       n+=(g.index?.count||g.attributes?.position?.count||0)/3;
     });return n;})(),
     isolatedModel};
 },
 equipTest(id,rounds=12){
   const times=[],heap=[],geometries=[];
   for(let i=0;i<rounds;i++){
     const t=performance.now();buildViewmodel(id);
     times.push(performance.now()-t);
     if(performance.memory?.usedJSHeapSize)
       heap.push(performance.memory.usedJSHeapSize);
     geometries.push(renderer.info.memory.geometries);
     if(!vmRefs.muzzlePoint?.parent||!vmRefs.ejectPoint?.parent)
       throw Error('equip refs missing '+id);
   }
   return {id,rounds,times,heap,geometries};
 }
};
`;
const testHtml=game
 .replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','/three.min.js')
 .replace(anchor,hook+anchor);
const server=createServer((req,res)=>{
 if(req.url==='/three.min.js'){
   res.writeHead(200,{'content-type':'text/javascript'});
   res.end(fs.readFileSync('node_modules/three/build/three.min.js'));return;
 }
 res.writeHead(200,{'content-type':'text/html; charset=utf-8'});res.end(testHtml);
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const sorted=s=>s.slice().sort((a,b)=>a-b);
const quantile=(s,q)=>{const a=sorted(s);const x=(a.length-1)*q;
  return a[Math.floor(x)]*(1-(x%1))+a[Math.min(a.length-1,Math.ceil(x))]*(x%1);};
const summarize=s=>({
 count:s.length,min:Math.min(...s),median:quantile(s,.5),p90:quantile(s,.9),
 max:Math.max(...s),spikesOver100:s.filter(x=>x>100).length,
 spikesOver250:s.filter(x=>x>250).length
});
const report={description:'FO MILIS08 independent render / finish / isolated-mesh analysis',
  caveat:'Software WebGL on CI does not measure physical GPU FPS',
  platforms:[],errors:[]};
let browser;
try{
 browser=await chromium.launch({headless:true,args:['--no-sandbox',
  '--disable-dev-shm-usage','--enable-webgl','--enable-unsafe-swiftshader',
  '--use-gl=angle','--use-angle=swiftshader']});
 for(const spec of [
  {name:'pc-1280x800',viewport:{width:1280,height:800},dpr:1,mobile:false},
  {name:'mobile-emulated-393x852',viewport:{width:393,height:852},dpr:2,mobile:true}
 ]){
   const context=await browser.newContext({viewport:spec.viewport,
     deviceScaleFactor:spec.dpr,isMobile:spec.mobile,hasTouch:spec.mobile});
   const page=await context.newPage();const errors=[];
   page.on('pageerror',e=>errors.push(String(e)));
   await page.addInitScript(()=>window.requestAnimationFrame=()=>1);
   await page.route('https://cdn.tailwindcss.com/**',r=>
     r.fulfill({contentType:'text/javascript',body:''}));
   await page.route('https://fonts.googleapis.com/**',r=>
     r.fulfill({contentType:'text/css',body:''}));
   await page.goto('http://127.0.0.1:'+server.address().port+'/',
     {waitUntil:'load',timeout:90000});
   await page.waitForFunction(()=>window.__foM08?.ready(),null,{timeout:30000});
   const device=await page.evaluate(()=>window.__foM08.start());
   const p={name:spec.name,device,weapons:[],errors};
   for(const id of ['uzi','pkm','svd','akm']){
     const data=await page.evaluate(id=>window.__foM08.frameSamples(id,5),id);
     const byMode=Object.fromEntries(
       ['world-only','world-and-weapon','isolated'].map(mode=>{
         const a=data.samples.filter(x=>x.mode===mode);
         return [mode,{
           totalMs:summarize(a.map(x=>x.totalMs)),
           jsRenderMs:summarize(a.map(x=>x.jsRenderMs)),
           flushMs:summarize(a.map(x=>x.flushMs)),
           medianCalls:quantile(a.map(x=>x.calls),.5),
           medianTriangles:quantile(a.map(x=>x.triangles),.5)
         }];
       }));
     const geom={uzi:1932,pkm:2848,svd:1838,akm:1548};
     assert.equal(data.geometryTriangles,geom[id],
       'model geometry changed '+id);
     assert(data.batch.refsIntact&&data.batch.trianglesPreserved);
     assert(byMode['world-only'].medianCalls>0);
     assert(byMode['world-and-weapon'].medianCalls>=byMode['world-only'].medianCalls);
     assert(byMode.isolated.medianCalls>0);
     p.weapons.push({id,stats:byMode,raw:data.samples,
       batch:data.batch,modelTriangles:data.geometryTriangles});
     console.log('MILIS08 PROGRESS',spec.name,id,
       JSON.stringify(Object.fromEntries(Object.entries(byMode)
         .map(([k,v])=>[k,{median:v.totalMs.median,p90:v.totalMs.p90,
           spikes:v.totalMs.spikesOver250}]))));
   }
   for(const id of ['svd','pkm','uzi']){
     const equip=await page.evaluate(id=>window.__foM08.equipTest(id,12),id);
     assert.equal(equip.times.length,12);
     p.weapons.find(w=>w.id===id).equip={
       ...equip,stats:summarize(equip.times)};
   }
   assert.deepEqual(errors,[],spec.name+' page errors');
   report.platforms.push(p);
   await context.close();
 }
 console.log('PASS MILIS08: separated world / world+gun / isolated GPU flush and equip sampling on two viewport modes');
 for(const p of report.platforms)
  for(const w of p.weapons)
   console.log('MEASURE',p.name,w.id,
     JSON.stringify(Object.fromEntries(Object.entries(w.stats)
       .map(([k,v])=>[k,{total:v.totalMs,flush:v.flushMs,
         calls:v.medianCalls}]))));
}catch(e){
 process.exitCode=1;
 report.errors.push(String(e));
 console.error('FAIL MILIS08',String(e));
}finally{
 fs.writeFileSync(path.join(out,'milis08-diagnostics.json'),JSON.stringify(report,null,2));
 await browser?.close();await new Promise(r=>server.close(r));
}
