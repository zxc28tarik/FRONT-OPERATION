import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import * as config from '../src/game/config/definitions.mjs';
import * as timing from '../src/game/core/timing.mjs';
import { createFrameTimingService } from '../src/game/core/frame-clock.mjs';
import { createFrameClock } from '../src/game/core/frame-clock.mjs';
import { createMenuState } from '../src/game/ui/menu-state.mjs';
import { createPointerDragState } from '../src/game/player/pointer-touch-state.mjs';
import { createTouchState } from '../src/game/player/pointer-touch-state.mjs';
import { createKeyboardState } from '../src/game/player/keyboard-state.mjs';
import { readManifest, readPart } from '../scripts/source-linker.mjs';
const root=fileURLToPath(new URL('../',import.meta.url)),m=readManifest(root);
const json=x=>JSON.parse(JSON.stringify(x));
const legacy=p=>{
  const dependencies={};
  for(const {from,names} of (m.moduleImports[p]||[])){
    const actual=legacy(from);
    for(const name of names)dependencies[name]=actual[name];
  }
  return vm.runInNewContext(readPart(root,m,p).toString('utf8')+'\n;({'+m.moduleExports[p].join(',')+'})',dependencies);
};
const sourceGroup=p=>m.parts.filter(q=>q===p||q.startsWith(p.replace(/\.js\.part$/,'')+'/')).map(q=>readPart(root,m,q).toString('utf8')).join('');
const cp='src/game/config/definitions.mjs',tp='src/game/core/timing.mjs';
test('Config native module explicit API and legacy data parity',()=>{
  assert.deepEqual(Object.keys(config).sort(),[...m.moduleExports[cp]].sort());
  const old=legacy(cp);
  for(const k of m.moduleExports[cp])if(typeof config[k]==='function')assert.equal(typeof old[k],'function');else assert.deepEqual(json(config[k]),json(old[k]),k);
});
test('Timing native module explicit API',()=>assert.deepEqual(Object.keys(timing).sort(),[...m.moduleExports[tp]].sort()));
test('Elapsed time and invalid input',()=>{
  for(const t of [-1,NaN,Infinity,-Infinity,0,.016,.5,1,100])for(const h of [false,true])for(const c of [false,true])assert.equal(timing.foMatchElapsed(t,h,c),h||c||!Number.isFinite(t)||t<0?0:t);
});
test('Frame budget conserves time and bounds catch-up',()=>{
  const old=legacy(tp);
  for(const e of [-1,NaN,Infinity,0,.016,.05,.051,.25,.5,.501,1,100])for(const d of [-1,NaN,Infinity,0,.001,.049,.05,.5,1,100]){
    const r=timing.foFrameBudget(e,d);
    assert.deepEqual(json(r),json(old.foFrameBudget(e,d)));
    const total=Math.max(0,Number.isFinite(e)?e:0)+Math.max(0,Number.isFinite(d)?d:0);
    assert(r.count>=0&&r.count<=10);assert(r.dt>=0&&r.dt<=.050000000001);assert(Math.abs(r.count*r.dt+r.debt-total)<1e-9);
  }
});
test('Source linker preserves checked-in HTML',()=>assert(Buffer.concat(m.parts.map(p=>readPart(root,m,p))).equals(fs.readFileSync(path.join(root,m.output)))));

test('Isolated runtime exports only the declared names, with no leaked local bindings',()=>{
  for(const p of m.isolatedModules){
    const src=readPart(root,m,p).toString('utf8');
    const names=m.moduleExports[p];
    const dependencies=(m.moduleImports[p]||[]).flatMap(entry=>entry.names).join(', ');
    assert(src.includes('const { '+names.join(', ')+' } = (('+dependencies+') => {'));
    assert(src.includes('})('+dependencies+');\n      // FO_MODULE_SCOPE_END'));
    assert(src.includes('return { '+names.join(', ')+' };'));
    const actual=legacy(p);
    assert.deepEqual(Object.keys(actual).sort(),[...names].sort());
  }
});
test('Runtime closure creates independent instances without exposing browser globals',()=>{
  const a=legacy(cp),b=legacy(cp);
  assert.notEqual(a.CLASSES,b.CLASSES);
  assert.equal(a.foFactionSlots('blue','assault'),a.CLASSES.assault.slots);
  assert.equal(b.foFactionSlots('blue','assault'),b.CLASSES.assault.slots);
  assert.notEqual(a.foFactionSlots('blue','assault'),b.foFactionSlots('blue','assault'));
  const t=legacy(tp);
  for(const x of [0,.016,.1,.5,1,NaN,Infinity,-1]){
    assert.equal(t.foMatchElapsed(x,false,false),timing.foMatchElapsed(x,false,false));
    assert.deepEqual(json(t.foFrameBudget(x,.01)),json(timing.foFrameBudget(x,.01)));
  }
});

test('Historical HTML extraction boundaries remain compatible',()=>{
  const html=fs.readFileSync(path.join(root,m.output),'utf8');
  const configBody=readPart(root,m,cp).toString('utf8');
  assert(!m.isolatedModules.includes(cp),'Config must remain in legacy scope until historical extractors are migrated');
  assert(html.includes(configBody));
  assert(!configBody.includes('FO_MODULE_SCOPE_BEGIN'));
  assert(m.isolatedModules.includes(tp),'Timing remains runtime-isolated');
});

test('Historical timing fixtures execute complete generated module and reject malformed boundaries',()=>{
  const html=fs.readFileSync(path.join(root,m.output),'utf8');
  const {readRuntimeTiming}=createRequire(import.meta.url)('./helpers/runtime-timing.cjs');
  const actual=readRuntimeTiming(html);
  for(const e of [0,.016,.05,.5,1,NaN,Infinity,-1]){
    assert.equal(actual.foMatchElapsed(e,false,false),timing.foMatchElapsed(e,false,false));
    assert.deepEqual(actual.foFrameBudget(e,.01),timing.foFrameBudget(e,.01));
  }
  const start='      // FO_MODULE_SCOPE_BEGIN\n      const { foMatchElapsed, foFrameBudget } = (() => {\n';
  const end='      // FO_MODULE_SCOPE_END\n';
  const i=html.indexOf(start),j=html.indexOf(end,i);
  assert(i>=0&&j>i);
  const block=html.slice(i,j+end.length);
  assert.throws(()=>readRuntimeTiming(html.replace(start,'')),/Missing/);
  assert.throws(()=>readRuntimeTiming(html+block),/Duplicate/);
  assert.throws(()=>readRuntimeTiming(html.replaceAll(end,'')),/Unterminated/);
  assert.throws(()=>readRuntimeTiming(html.replace('      return { foMatchElapsed, foFrameBudget };','      return {};')),/boundary/);
});

test('Frame service receives injected dependencies and preserves previous frame calculations',()=>{
  const calls=[];
  const service=createFrameTimingService({
    matchElapsed:(...a)=>{calls.push(['elapsed',...a]);return timing.foMatchElapsed(...a);},
    frameBudget:(...a)=>{calls.push(['budget',...a]);return timing.foFrameBudget(...a);}
  });
  assert.throws(()=>createFrameTimingService({}),TypeError);
  assert(Object.isFrozen(service));
  for(const rawDt of [-1,NaN,Infinity,0,.016,.05,.5,1.2])
    for(const debt of [0,.05,1])
    for(const hidden of [false,true])
    for(const visibilityChanged of [false,true])
    for(const started of [false,true])
    for(const ended of [false,true])
    for(const paused of [false,true]){
      const elapsed=timing.foMatchElapsed(rawDt,hidden,visibilityChanged);
      const active=started&&!ended&&!paused&&!hidden&&!visibilityChanged;
      const args=active?[elapsed,debt]:[0,0];
      calls.length=0;
      const got=service.prepare({rawDt,hidden,visibilityChanged,started,ended,paused,debt});
      assert.deepEqual(got,{elapsed,active,budget:timing.foFrameBudget(...args),renderDt:Math.min(.05,elapsed)});
      assert.deepEqual(calls,[['elapsed',rawDt,hidden,visibilityChanged],['budget',...args]]);
    }
});
test('Generated frame service is isolated and actually wired into the game loop',()=>{
  const html=fs.readFileSync(path.join(root,m.output),'utf8');
  const p='src/game/core/frame-clock.mjs';
  assert(m.isolatedModules.includes(p));
  assert(html.includes('const foFrameTimingService=createFrameTimingService({matchElapsed:foMatchElapsed,frameBudget:foFrameBudget});'));
  assert(html.includes('const {rawDt,active,budget,renderDt}=foFrameClock.beginFrame(now,{'));
  assert(html.includes('prepare:foFrameTimingService.prepare'));
  const runtime=legacy(p).createFrameTimingService({matchElapsed:timing.foMatchElapsed,frameBudget:timing.foFrameBudget});
  const input={rawDt:1.2,hidden:false,visibilityChanged:false,started:true,ended:false,paused:false,debt:.1};
  assert.deepEqual(json(runtime.prepare(input)),json(createFrameTimingService({matchElapsed:timing.foMatchElapsed,frameBudget:timing.foFrameBudget}).prepare(input)));
});

test('Frame clock preserves timing state, visibility, pause, end and HUD cadence',()=>{
  const service=createFrameTimingService({matchElapsed:timing.foMatchElapsed,frameBudget:timing.foFrameBudget});
  const flags={hidden:false,started:true,ended:false,paused:false};
  let wall=1000;
  const make=f=>f({now:()=>wall,prepare:service.prepare,initialTime:wall});
  for(const factory of [createFrameClock,legacy('src/game/core/frame-clock.mjs').createFrameClock]){
    wall=1000;
    const c=make(factory),other=make(factory);
    assert(Object.isFrozen(c));
    assert.deepEqual(Object.keys(c).sort(),['advanceHud','beginFrame','clearDebt','consumeHudSync','markVisibilityChanged','resetTimestamp','resetTiming'].sort());
    let r=c.beginFrame(2200,flags);
    assert.equal(r.rawDt,1.2);assert.equal(r.budget.debt,.7);
    assert.equal(other.beginFrame(1016,flags).rawDt,.016);
    r=c.beginFrame(2300,flags);
    assert(Math.abs(r.budget.debt-.3)<1e-10);
    c.markVisibilityChanged();
    r=c.beginFrame(2400,flags);
    assert.equal(r.active,false);assert.equal(r.elapsed,0);assert.equal(r.budget.debt,0);
    r=c.beginFrame(2500,flags);assert.equal(r.active,true);
    r=c.beginFrame(3700,flags);assert(r.budget.debt>0);
    wall=4000;c.resetTiming();
    r=c.beginFrame(4016,flags);assert.equal(r.rawDt,.016);assert.equal(r.budget.debt,0);
    r=c.beginFrame(5216,flags);assert(r.budget.debt>0);
    c.clearDebt();r=c.beginFrame(5232,flags);assert.equal(r.budget.debt,0);
    for(const f of [{paused:true},{ended:true},{hidden:true},{started:false}]){
      r=c.beginFrame(7000,{...flags,...f});assert.equal(r.active,false);assert.equal(r.budget.debt,0);
    }
    c.advanceHud(.05);c.advanceHud(.05);assert.equal(c.consumeHudSync(),false);
    c.advanceHud(.05);assert.equal(c.consumeHudSync(),true);
    wall=8000;c.resetTiming();c.advanceHud(.1);assert.equal(c.consumeHudSync(),true);
    assert.equal(c.consumeHudSync(),false);
    c.markVisibilityChanged();wall=9000;c.resetTimestamp();
    r=c.beginFrame(9016,flags);assert.equal(r.rawDt,.016);assert.equal(r.active,false);
    assert.equal(c.beginFrame(9032,flags).active,true);
  }
});
test('Frame clock wiring owns state and exposes only explicit operations',()=>{
  const html=fs.readFileSync(path.join(root,m.output),'utf8');
  const p='src/game/core/frame-clock.mjs',block=readPart(root,m,p).toString('utf8');
  assert(m.isolatedModules.includes(p));assert(html.includes(block));
  const outside=html.replace(block,'');
  assert(!/\b(?:lastFrameTime|foTimeDebt|foClockVisibilityChanged|hudSyncTimer)\b/.test(outside));
  for(const call of ['foFrameClock.resetTiming();','foFrameClock.resetTimestamp();','foFrameClock.clearDebt();','foFrameClock.advanceHud(dt);','foFrameClock.consumeHudSync()','foFrameClock.markVisibilityChanged()'])assert(outside.includes(call),call);
});

test('Menu state instances isolate pause, class selection and pending transitions',()=>{
  for(const factory of [createMenuState,legacy('src/game/ui/menu-state.mjs').createMenuState]){
    const first=factory(),second=factory();
    const keys=['selectedClass','paused','scoreboardReturnToPause','mapSwitchPending','suppressUnlockPauseUntil'];
    const defaults=['assault',false,false,false,0],next=['medic',true,true,true,450];
    assert(Object.isFrozen(first));
    assert.deepEqual(Object.keys(first).sort(),[...keys].sort());
    for(let i=0;i<keys.length;i++){assert.equal(first[keys[i]],defaults[i]);first[keys[i]]=next[i];}
    for(let i=0;i<keys.length;i++){assert.equal(first[keys[i]],next[i]);assert.equal(second[keys[i]],defaults[i]);first[keys[i]]=defaults[i];}
    for(let i=0;i<keys.length;i++)assert.equal(first[keys[i]],defaults[i]);
  }
});
test('Menu state has a single runtime owner and explicit access from each consumer',()=>{
  const html=fs.readFileSync(path.join(root,m.output),'utf8');
  const block=readPart(root,m,'src/game/ui/menu-state.mjs').toString('utf8');
  assert(html.includes(block));
  const outside=html.replace(block,'').replace(/\bfoMenuState\.(?:selectedClass|paused|scoreboardReturnToPause|mapSwitchPending|suppressUnlockPauseUntil)\b/g,'');
  assert(!/\b(?:selectedMenuClass|gamePaused|scoreboardReturnToPause|mapSwitchPending|suppressUnlockPauseUntil)\b/.test(outside));
  for(const p of ['src/game/bots/coordination.js.part','src/game/combat/feedback.js.part','src/game/player/input.js.part','src/game/core/loop-render.js.part'])
    assert(sourceGroup(p).includes('foMenuState.'),p);
});

test('Pointer drag state is independent in native and generated runtime modules',()=>{
  for(const factory of [createPointerDragState,legacy('src/game/player/pointer-touch-state.mjs').createPointerDragState]){
    const a=factory(),b=factory();assert(Object.isFrozen(a));
    assert.deepEqual([a.active,a.x,a.y],[false,0,0]);
    a.active=true;a.x=10;a.y=20;
    assert.deepEqual([a.active,a.x,a.y],[true,10,20]);
    assert.deepEqual([b.active,b.x,b.y],[false,0,0]);
    a.active=false;assert.equal(a.active,false);
  }
});
test('Input files retain explicit ordered responsibilities and one pointer state owner',()=>{
  const files=['input.js.part','class-menu-presentation.mjs','class-menu-controller.mjs','class-menu.js.part','keyboard.js.part','pointer.js.part','touch.js.part'].map(n=>'src/game/player/'+n);
  const first=m.parts.indexOf(files[0]);assert.deepEqual(m.parts.slice(first,first+files.length),files);
  const html=fs.readFileSync(path.join(root,m.output),'utf8');
  assert(!/\b(?:isDraggingLook|prevDragX|prevDragY)\b/.test(html));
  assert(html.includes('const foPointerDrag=createPointerDragState();'));
  assert(readPart(root,m,files[0]).toString('utf8').includes('foPointerDrag.active=false;'));
  assert(readPart(root,m,files[3]).toString('utf8').includes('foPointerDrag.x'));
});

test('Touch state ownership preserves defaults, identity and independent instances',()=>{
  for(const factory of [createTouchState,legacy('src/game/player/pointer-touch-state.mjs').createTouchState]){
    const a=factory(),b=factory(),vec=a.touchMoveVec;
    assert(Object.isFrozen(a));assert.equal(vec.x,0);assert.equal(vec.y,0);
    assert.notEqual(vec,b.touchMoveVec);
    const fields=['touchDroneAlt','moveTouchId','lookTouchId','lastLookTouchX','lastLookTouchY','fireTouchId','upTouchId','downTouchId','objectiveTouchId'];
    const defaults=[0,null,null,0,0,null,null,null,null];
    const values=[1,0,2,90,50,3,4,5,6];
    for(let i=0;i<fields.length;i++){assert.equal(a[fields[i]],defaults[i]);a[fields[i]]=values[i];}
    vec.x=.75;vec.y=-.5;assert.equal(a.touchMoveVec,vec);
    assert.equal(b.touchMoveVec.x,0);assert.equal(b.touchMoveVec.y,0);
    for(let i=0;i<fields.length;i++){assert.equal(a[fields[i]],values[i]);assert.equal(b[fields[i]],defaults[i]);a[fields[i]]=defaults[i];}
    vec.x=0;vec.y=0;
    assert.equal(a.touchMoveVec,vec);
  }
});
test('Touch state has a single runtime owner and explicitly wired consumers',()=>{
  const html=fs.readFileSync(path.join(root,m.output),'utf8');
  const block=readPart(root,m,'src/game/player/pointer-touch-state.mjs').toString('utf8');
  assert(html.includes(block));
  const names='touchMoveVec|touchDroneAlt|moveTouchId|lookTouchId|lastLookTouchX|lastLookTouchY|fireTouchId|upTouchId|downTouchId|objectiveTouchId';
  const outside=html.replace(block,'').replace(new RegExp('\\bfoTouchState\\.(?:'+names+')\\b','g'),'');
  assert(!new RegExp('\\b(?:'+names+')\\b').test(outside));
  for(const p of ['src/game/player/touch.js.part','src/game/player/update.js.part','src/game/equipment/drone.js.part'])
    assert(sourceGroup(p).includes('foTouchState.'),p);
});

test('Keyboard state keeps existing dictionary semantics and clears without replacing it',()=>{
  for(const factory of [createKeyboardState,legacy('src/game/player/keyboard-state.mjs').createKeyboardState]){
    const a=factory(),b=factory(),keys=a.keys;
    assert(Object.isFrozen(a));
    assert.notEqual(keys,b.keys);
    assert.equal(Object.keys(keys).length,0);
    keys.KeyA=true;keys.KeyB=false;keys.Space=true;
    a.clear();
    assert.equal(a.keys,keys);
    assert.deepEqual(json(keys),{KeyA:false,KeyB:false,Space:false});
    assert.equal(Object.keys(b.keys).length,0);
    keys.KeyA=true;
    assert.equal(a.keys.KeyA,true);
    assert.equal(b.keys.KeyA,undefined);
    a.clear();a.clear();
    assert.equal(keys.KeyA,false);
  }
});
test('Keyboard dictionary has one creation site and uses owner reset',()=>{
  const html=fs.readFileSync(path.join(root,m.output),'utf8');
  const block=readPart(root,m,'src/game/player/keyboard-state.mjs').toString('utf8');
  assert(html.includes(block));
  assert(html.includes('const foKeyboardState=createKeyboardState();'));
  assert(html.includes('const keys = foKeyboardState.keys;'));
  assert(!html.replace(block,'').includes('const keys = {};'));
  assert(readPart(root,m,'src/game/player/input.js.part').toString('utf8').includes('foKeyboardState.clear();'));
});
