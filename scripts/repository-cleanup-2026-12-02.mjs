import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync,spawnSync} from 'node:child_process';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:16*1024*1024}).trim();
const shaOK=s=>/^[0-9a-f]{40}$/.test(s);
const refs=(...args)=>new Map(git('ls-remote',...args,'origin').split('\n').filter(Boolean).map(l=>{const [sha,ref]=l.split('\t');assert(shaOK(sha)&&ref);return [ref,sha];}));
const ancestor=(a,b)=>{const r=spawnSync('git',['merge-base','--is-ancestor',a,b]);assert(r.status===0||r.status===1,'ancestry check failed');return r.status===0;};
const m=JSON.parse(fs.readFileSync(process.argv[2]||'docs/repository-cleanup-2026-12-02.json','utf8')), apply=process.argv.includes('--apply');
assert(m.repository==='zxc28tarik/FRONT-OPERATION'&&m.date==='2026-12-02'&&shaOK(m.baseline));
assert(m.rows.length===151&&m.rows.filter(r=>r.archive).length===8);
const expected=new Map();
for(const row of m.rows){
 const ref='refs/heads/'+row.branch;
 assert(row.branch!=='main'&&row.branch!==m.excludedActiveBranch&&shaOK(row.sha)&&!expected.has(ref));
 git('check-ref-format',ref);
 if(row.archive){assert(row.archive==='refs/tags/archive/2026-12-02/'+row.branch);git('check-ref-format',row.archive);}
 else assert(row.decision==='reachable-from-main');
 expected.set(ref,row);
}
const head=git('rev-parse','HEAD'), heads=refs('--heads'), tags=refs('--tags','--refs');
assert(ancestor(m.baseline,head)&&heads.get('refs/heads/main')===head,'main moved or incorrect checkout');
const leases=[],updates=[];
for(const [ref,row] of expected){
 if(heads.has(ref))assert.equal(heads.get(ref),row.sha,'audited branch moved: '+ref);
 if(!row.archive)assert(ancestor(row.sha,head),'not in main: '+ref);
 if(row.archive){
   if(tags.has(row.archive))assert.equal(tags.get(row.archive),row.sha,'archive collision: '+row.archive);
   else {assert.equal(heads.get(ref),row.sha,'unique branch absent before backup: '+ref);updates.push(row.sha+':'+row.archive);}
 }
 if(heads.has(ref)){leases.push('--force-with-lease='+ref+':'+row.sha);updates.push(':'+ref);}
}
const out='test-artifacts/repository-cleanup';fs.mkdirSync(out,{recursive:true});
const report={baseline:m.baseline,main:head,apply,before:heads.size,plannedDeletes:leases.length,archives:m.rows.filter(r=>r.archive).map(r=>({branch:r.branch,sha:r.sha,tag:r.archive})),excluded:m.excludedActiveBranch,status:'planned'};
const save=()=>{fs.writeFileSync(out+'/report.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));};save();
if(apply){
 assert(process.env.GITHUB_ACTIONS==='true'&&process.env.GITHUB_REPOSITORY===m.repository&&process.env.GITHUB_REF==='refs/heads/main'&&process.env.GITHUB_SHA===head,'apply requires exact repository main workflow');
 const token=process.env.GH_TOKEN;assert(token,'missing scoped token');
 async function get(path){const res=await fetch('https://api.github.com/repos/'+m.repository+path,{headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'}});assert(res.ok,'GitHub API check failed: '+res.status);return res.json();}
 async function checkPR(){const p=await get('/pulls?state=open&per_page=100');assert(p.length<100,'too many open PRs');assert(!p.some(x=>expected.has('refs/heads/'+x.head.ref)||expected.has('refs/heads/'+x.base.ref)),'open PR uses audited branch');return p.map(x=>x.number);}
 await checkPR();
 for(const status of ['queued','in_progress']){const r=await get('/actions/runs?status='+status+'&per_page=100');assert(r.total_count<=100,'active run list exceeds page');assert(!r.workflow_runs.some(w=>expected.has('refs/heads/'+w.head_branch)),'active audited branch workflow; no deletion');}
 if(updates.length){git('push','--atomic','--dry-run',...leases,'origin',...updates);git('push','--atomic',...leases,'origin',...updates);}
 const after=refs('--heads'), afterTags=refs('--tags','--refs');
 assert.equal(after.get('refs/heads/main'),head,'main changed during operation');
 for(const [ref,row] of expected){assert(!after.has(ref),'audited branch remains: '+ref);if(row.archive)assert.equal(afterTags.get(row.archive),row.sha,'missing archive');}
 report.after=after.size;report.remaining=[...after.keys()];report.openPRs=await checkPR();report.status='verified';save();
}
