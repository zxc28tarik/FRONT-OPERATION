import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {chromium} from 'playwright';
const out='test-artifacts/redesign-final';fs.mkdirSync(out,{recursive:true});
const html=fs.readFileSync('index.html','utf8'),anchor='      window.onload = function () {';
assert.equal(html.split(anchor).length,2);
const hook=[
'      window.__foFinalQa={',
'        ready:()=>!!FO_MAPS.deathmatch,',
'        state:()=>({mode:matchState.mode,map:foActiveMap,team:player.team,alive:player.alive,started:matchState.started,ended:matchState.ended,clock:droneSystem.spotClockSec,time:matchState.timeRemaining,botCount:bots.length,ownBots:bots.filter(b=>b.team===player.team).length,rig:foExperimentalRigRequested(),cache:foMapCacheSnapshot(FO_MAPS,foActiveMap,renderer.info.memory),experience:foExperienceSample?{...foExperienceSample}:null,pixelRatio:renderer.getPixelRatio(),canvas:[canvas.width,canvas.height]}),',
'        pause:()=>{gamePaused=true;clearGameplayInputs();updateHUD();renderRadar();},',
'        finish:()=>endMatch("blue"),',
'        route:()=>FO_TERSANE_ROUTES.map(r=>({id:r.id,entry:NAV_NODES[r.entry],exit:NAV_NODES[r.exit],linked:NAV_EDGES.some(e=>(e[0]===r.entry&&e[1]===r.exit)||(e[1]===r.entry&&e[0]===r.exit))})),',
'        rescue:()=>({room:foRescue.roomId,captives:foRescue.captives.map(p=>({x:p.x,z:p.z,saved:p.saved}))}),',
'        renderSample:()=>{const times=[];for(let n=0;n<4;n++){const t=performance.now();renderer.render(scene,camera);renderer.getContext().finish();times.push(performance.now()-t);}return {times,calls:renderer.info.render.calls,triangles:renderer.info.render.triangles};}',
'      };'
].join('\n')+'\n';
const instrumented=html.replace(anchor,hook+anchor);
const server=createServer((req,res)=>{
 if(req.url==='/three.min.js'){res.writeHead(200,{'content-type':'text/javascript'});return res.end(fs.readFileSync('node_modules/three/build/three.min.js'));}
 res.writeHead(200,{'content-type':'text/html; charset=utf-8'});res.end(instrumented.replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','/three.min.js'));
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
const rows=[],errors=[],profiles=[{name:'desktop',viewport:{width:1280,height:720},deviceScaleFactor:1},{name:'touch',viewport:{width:844,height:390},deviceScaleFactor:2,isMobile:true,hasTouch:true}];
try{
 browser=await chromium.launch({headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--enable-webgl','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']});
 for(const profile of profiles){
  const {name,...options}=profile,context=await browser.newContext(options),page=await context.newPage();
  page.on('pageerror',e=>errors.push({profile:name,error:String(e)}));
  await page.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'load',timeout:90000});
  await page.waitForFunction(()=>window.__foFinalQa?.ready(),null,{timeout:90000});
  assert.equal(await page.locator('#fo-boot-error').isVisible(),false);
  let first=true;
  for(const mode of ['deathmatch','bomb','rescue'])for(const team of ['blue','red']){
   if(!first)await page.evaluate(()=>window.__foFinalQa.finish());first=false;
   await page.locator('#fo-game-mode').selectOption(mode);
   await page.locator('#fo-faction-'+team).check();
   await page.locator('.class-card[data-class="assault"]').click();
   await page.locator('#btn-deploy').click({timeout:45000});
   await page.waitForFunction(()=>window.__foFinalQa.state().started&&!window.__foFinalQa.state().ended&&document.getElementById('menu-overlay').classList.contains('hidden'),null,{timeout:60000});
   await page.evaluate(()=>window.__foFinalQa.pause());
   const state=await page.evaluate(()=>window.__foFinalQa.state());
   assert.equal(state.mode,mode);assert.equal(state.map,mode);assert.equal(state.team,team);assert.equal(state.botCount,11);assert.equal(state.ownBots,5);assert.equal(state.rig,false);
   await page.waitForTimeout(250);
   const paused=await page.evaluate(()=>window.__foFinalQa.state());assert.equal(paused.clock,state.clock);assert.equal(paused.time,state.time);
   const ui=await page.evaluate(()=>{const get=id=>document.getElementById(id),visible=id=>get(id).getBoundingClientRect().width>0&&getComputedStyle(get(id)).display!=='none',r=get('fo-live-scoreboard').getBoundingClientRect();return {priority:get('fo-live-scoreboard').dataset.objective,team:get('fo-live-team-'+window.__foFinalQa.state().team).textContent,objective:get('fo-bomb-status').textContent,objectiveTouch:visible('btn-touch-objective'),classTouch:visible('btn-touch-class'),board:[r.left,r.right],width:innerWidth,overflow:document.documentElement.scrollWidth>innerWidth};});
   assert.equal(ui.priority,mode==='deathmatch'?'0':'1');assert(ui.team.includes('BİZ'));assert(ui.board[0]>=-1&&ui.board[1]<=ui.width+1,'scoreboard overflows');
   if(name==='touch'){assert.equal(ui.objectiveTouch,mode!=='deathmatch');assert.equal(ui.classTouch,mode==='deathmatch');}
   const scene=await page.evaluate(()=>window.__foFinalQa.renderSample());assert(scene.calls>0&&scene.triangles>0);
   const details=mode==='bomb'?await page.evaluate(()=>window.__foFinalQa.route()):mode==='rescue'?await page.evaluate(()=>window.__foFinalQa.rescue()):null;
   if(mode==='bomb')assert(details.length===4&&details.every(r=>r.linked));
   if(mode==='rescue')assert(details.captives.length===2);
   rows.push({profile:name,mode,team,state,ui,scene,details});
   fs.writeFileSync(path.join(out,'matrix.json'),JSON.stringify({rows,errors},null,2));
   if(team==='blue')await page.screenshot({path:path.join(out,name+'-'+mode+'.png'),timeout:30000});
  }
  await context.close();
 }
 assert.deepEqual(errors,[]);assert.equal(rows.length,12);
 console.log('REDESIGN browser matrix PASS 12/12 (emulation, software WebGL; not hardware FPS or user acceptance)');
}finally{fs.writeFileSync(path.join(out,'matrix.json'),JSON.stringify({rows,errors},null,2));await browser?.close();server.close();}
