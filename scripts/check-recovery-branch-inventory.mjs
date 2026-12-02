import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:16*1024*1024}).trim();
const baseline=git('rev-parse','refs/remotes/origin/main');
const decisions=JSON.parse(fs.readFileSync('docs/recovery-branch-decisions.json','utf8'));
const rows=[];
for(const line of git('for-each-ref','--format=%(refname)%09%(objectname)%09%(symref)','refs/remotes/origin').split('\n')){
  if(!line)continue;
  const [ref,sha,symref]=line.split('\t');
  if(symref||ref==='refs/remotes/origin/HEAD'||ref==='refs/remotes/origin/main')continue;
  assert(/^[0-9a-f]{40}$/.test(sha),'invalid object id');
  const [behind,ahead]=git('rev-list','--left-right','--count',baseline+'...'+sha).split(/\s+/).map(Number);
  assert(Number.isSafeInteger(behind)&&Number.isSafeInteger(ahead),'invalid branch counts');
  const decision=decisions[sha];
  const classification=ahead===0?'reachable-from-main':decision?.status||'review-required';
  rows.push({branch:ref.replace('refs/remotes/origin/',''),sha,ahead,behind,classification,reason:ahead===0?'Head is in main history; this does not prove no later revert.':decision?.reason||'Unreviewed exact head; inspect before merging or discarding.'});
}
// Zero development branches is the intended clean state; origin/main was verified above.
rows.sort((a,b)=>a.branch.localeCompare(b.branch));
const summary=Object.create(null);
for(const row of rows)summary[row.classification]=(summary[row.classification]||0)+1;
const report={baseline,branches:rows.length,summary,rows,notes:'Read-only inventory, not a merge or quality gate. Review decisions are pinned to exact commit IDs. Reachability is not current feature equivalence.'};
const out=path.resolve('test-artifacts/recovery-branch-inventory');
fs.mkdirSync(out,{recursive:true});
fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({baseline,branches:rows.length,summary},null,2));
for(const row of rows.filter(x=>x.classification!=='reachable-from-main'))console.log(row.classification,row.branch,row.sha,'ahead='+row.ahead,'behind='+row.behind);
