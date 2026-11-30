import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {spawnSync,execFileSync} from 'node:child_process';
const base=path.resolve(process.argv[2]||'../recovery-base');
const current=process.cwd();
const pinned="e9e1bbc974211ca512b22ec0b215f79c9c536600";
const head=dir=>execFileSync('git',['rev-parse','HEAD'],{cwd:dir,encoding:'utf8'}).trim();
assert.equal(head(base),pinned,'pinned baseline');
const out=path.resolve('test-artifacts/recovery-history');
fs.mkdirSync(out,{recursive:true});
const checks=[
  [
    "browser-v306-map-surfaces.mjs",
    "V306 historical source preserved under V311 additions"
  ],
  [
    "browser-v311-map-acceptance.mjs",
    "all non-V311 bytes must match V306"
  ],
  [
    "browser-v316-class-equipment.mjs",
    "Milis02 may change only presentation section and factory hook"
  ],
  [
    "browser-v320-mode-presentation.mjs",
    "all non-G source identical"
  ],
  [
    "browser-v324-mode-flow.mjs",
    "non-G324 source exact parity"
  ],
  [
    "browser-v328-performance.mjs",
    "all non-H source bytes unchanged"
  ],
  [
    "browser-v332-effects-stress.mjs",
    "exact V328 source restore"
  ],
  [
    "check-v301-audio-acceptance.mjs",
    "V301 audio source changed after acceptance"
  ]
];
const results=[];
for(const [file,expected] of checks){
  // Run unchanged historic scripts, without patching assertions or source.
  const oldScript=fs.readFileSync(path.join(base,'scripts',file));
  const newScript=fs.readFileSync(path.join(current,'scripts',file));
  assert(oldScript.equals(newScript),'historical test script changed: '+file);
  const pair=[];
  for(const [label,dir] of [['main',base],['candidate',current]]){
    const p=spawnSync(process.execPath,['scripts/'+file],{cwd:dir,encoding:'utf8',timeout:180000,maxBuffer:16*1024*1024});
    const output=(p.stdout||'')+'\n'+(p.stderr||'')+'\n'+(p.error?.message||'');
    fs.writeFileSync(path.join(out,label+'-'+file+'.log'),output);
    const errorLine=output.split(/\r?\n/).find(l=>l.includes('Error')&&l.includes(expected));
    pair.push({label,status:p.status,signal:p.signal,error:p.error?.message||null,historicalAssertion:!!errorLine});
  }
  const [a,b]=pair;
  const classification=a.status===0&&b.status===0?'both-pass':
    a.status!==0&&b.status!==0&&!a.error&&!b.error&&a.historicalAssertion&&b.historicalAssertion?'same-historical-failure':
    'unresolved';
  results.push({file,expected,classification,pair});
  console.log(file,classification,JSON.stringify(pair));
}
const report={baseline:head(base),candidate:head(current),results,notes:'Same historical failure is NOT a passing historical test and does not prove gameplay equivalence.'};
fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(report,null,2));
assert(results.every(x=>x.classification!=='unresolved'),'new or unclassified historical failure; see both raw logs');
