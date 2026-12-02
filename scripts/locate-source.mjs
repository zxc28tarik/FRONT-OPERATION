import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {readManifest,readPart,readSourcePart} from './source-linker.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const manifest=readManifest(root);
const args=process.argv.slice(2);
function fail(message){
  console.error(message);
  console.error('Usage: node scripts/locate-source.mjs --list | --summary | --symbol NAME | --text TEXT | --owner NAME | --line N | --deps | --shared [--area PATH] [--definitions] [--context N] [--limit N]');
  process.exit(2);
}
let mode=null,value=null,area='',limit=30,definitionsOnly=false,context=0;
for(let i=0;i<args.length;i++){
  const arg=args[i];
  if(['--list','--summary','--symbol','--text','--owner','--line','--deps','--shared'].includes(arg)){
    if(mode)fail('Choose one search mode');
    mode=arg;
    if(['--symbol','--text','--owner','--line'].includes(arg)){
      value=args[++i];if(!value||value.startsWith('--'))fail('Missing value for '+arg);
    }
  }else if(arg==='--area'){
    area=args[++i];if(!area||area.startsWith('--'))fail('Missing area');
    area=area.replace(/\\/g,'/').replace(/^\.\/|\/$/g,'');
    if(area==='src'){} // All registered source areas.
    else if(area==='ui/styles'||area.startsWith('ui/styles/'))area='src/'+area;
    else if(area==='shell'||area.startsWith('shell/')||area==='game'||area.startsWith('game/'))area='src/'+area;
    else if(area==='styles'||area.startsWith('styles/'))area='src/ui/'+area;
    else if(!area.startsWith('src/'))area='src/game/'+area;
  }else if(arg==='--definitions'){
    definitionsOnly=true;
  }else if(arg==='--context'){
    context=Number(args[++i]);if(!Number.isSafeInteger(context)||context<0||context>10)fail('Context must be 0–10');
  }else if(arg==='--limit'){
    limit=Number(args[++i]);if(!Number.isSafeInteger(limit)||limit<1||limit>500)fail('Limit must be 1–500');
  }else fail('Unknown argument: '+arg);
}
if(!mode)fail('Choose a search mode');
if(definitionsOnly&&mode!=='--symbol')fail('--definitions requires --symbol');
if(context&&!['--symbol','--text'].includes(mode))fail('--context requires --symbol or --text');
const selected=manifest.parts.filter(p=>!area||p===area||p.startsWith(area+'/'));
if(!selected.length)fail('No registered source in area '+area);
const selectedSet=new Set(selected);
const countNewlines=s=>(s.match(/\n/g)||[]).length;
function show(rows){
  for(const row of rows.slice(0,limit))console.log(row);
  if(rows.length>limit)console.log('… '+(rows.length-limit)+' additional results; narrow --area or increase --limit');
}
if(mode==='--list'){
  // File inventory does not need source contents or generated HTML.
  show(selected.map(p=>p+'\t'+fs.statSync(path.join(root,p)).size+' bytes'));
}else if(mode==='--summary'){
  // Compact inventory of active sources only; no archives or generated HTML.
  const groups=new Map();
  for(const p of selected){
    const segments=p.split('/');
    const key=segments[1]==='game'?segments.slice(0,3).join('/'):segments.slice(0,2).join('/');
    const entry=groups.get(key)||{files:0,modules:0,isolated:0,bytes:0};
    entry.files++;
    entry.modules+=Number(Object.hasOwn(manifest.moduleExports,p));
    entry.isolated+=Number(manifest.isolatedModules.includes(p));
    entry.bytes+=fs.statSync(path.join(root,p)).size;
    groups.set(key,entry);
  }
  console.log('area | parts | modules | isolated | source bytes');
  show([...groups].map(([key,e])=>[key,e.files,e.modules,e.isolated,e.bytes].join(' | ')));
  console.log('Selected parts: '+selected.length);
}else if(mode==='--owner'){
  if(!/^[A-Za-z_$][\w$]*$/.test(value))fail('Symbol must be a JavaScript identifier');
  const owners=selected.filter(p=>manifest.moduleExports[p]?.includes(value));
  if(!owners.length){console.error('No declared export in selected area: '+value+'; use --symbol for shared bindings');process.exitCode=1;}
  else show(owners.map(p=>p+'\t'+(manifest.isolatedModules.includes(p)?'isolated':'shared scope')));
}else if(mode==='--text'){
  // Literal search for HTML IDs, selectors, labels and other non-JS identifiers.
  let count=0;
  const rows=[];
  for(const p of selected){
    const lines=fs.readFileSync(path.join(root,p),'utf8').split('\n');
    for(let i=0;i<lines.length;i++)if(lines[i].includes(value)){
      count++;
      if(rows.length>=limit)continue;
      const lo=Math.max(0,i-context),hi=Math.min(lines.length,i+context+1);
      const excerpt=lines.slice(lo,hi).map((line,j)=>'  '+(lo+j+1)+': '+line).join('\n');
      rows.push(p+':'+(i+1)+'\n'+excerpt);
    }
  }
  show(rows);
  if(count>rows.length)console.log('… '+(count-rows.length)+' additional results; narrow --area or increase --limit');
  if(!count){console.error('No literal matches');process.exitCode=1;}
}else if(mode==='--deps'){
  // Manifest-only declared imports and reverse references; not a full call graph.
  const rows=[];
  for(const p of selected){
    const exports=manifest.moduleExports[p];
    if(!exports)continue;
    const imports=(manifest.moduleImports[p]||[]).map(e=>e.from+' ['+e.names.join(', ')+']');
    const consumers=Object.entries(manifest.moduleImports).filter(([,entries])=>entries.some(e=>e.from===p)).map(([name])=>name);
    rows.push(p+'\n  exports: '+exports.join(', ')+'\n  imports: '+(imports.join('; ')||'none declared')+'\n  imported by: '+(consumers.join(', ')||'none declared')+'\n  runtime: '+(manifest.isolatedModules.includes(p)?'isolated':'shared scope'));
  }
  console.log('Declared native-module imports only; shared-scope references and injected dependencies require source inspection.');
  show(rows);
}else if(mode==='--shared'){
  // Parse the actual linked JS, not the generated HTML. Existing TypeScript
  // dependency analysis is loaded only for this opt-in source query.
  let result;
  try{
    const {analyzeManifest}=await import('./analyze-modular-dependencies.mjs');
    result=analyzeManifest(root,manifest);
  }catch(error){
    console.error('Shared-scope lookup unavailable: '+error.message);
    console.error('Use the existing TypeScript analysis dependency or --deps for manifest-only edges.');
    process.exit(1);
  }
  const edges=result.edges.filter(e=>selectedSet.has(e.from)||selectedSet.has(e.to))
    .sort((a,b)=>b.references-a.references||a.from.localeCompare(b.from)||a.to.localeCompare(b.to));
  console.log('Shared binding references (consumer -> owner); not a runtime execution graph.');
  show(edges.map(e=>e.from+' -> '+e.to+'\n  '+e.symbols.join(', ')+' | '+e.references+' refs; '+e.writes+' writes; '+e.outsideFunction+' outside function'));
}else if(mode==='--line'){
  // Only line mapping needs preceding generated source lengths.
  const n=Number(value);
  if(!Number.isSafeInteger(n)||n<1)fail('Line must be a positive integer');
  let start=1,hit=null;
  for(const p of manifest.parts){
    const linked=readPart(root,manifest,p).toString('utf8');
    const next=start+countNewlines(linked);
    const end=linked.length?next-(linked.endsWith('\n')?1:0):start-1;
    if(n>=start&&n<=end&&selectedSet.has(p)){
      const {body:bytes,importLines}=readSourcePart(root,manifest,p);
      const prefix=manifest.isolatedModules.includes(p)?2:0;
      const body=bytes.toString('utf8');
      const sourceLine=n-start-prefix+1;
      const lines=countNewlines(body)+(body&&!body.endsWith('\n')?1:0);
      hit=sourceLine>=1&&sourceLine<=lines?p+':'+(sourceLine+importLines):p+' (generated linker boundary)';
      break;
    }
    start=next;
    if(start>n)break;
  }
  if(hit)console.log(hit);else{console.error('No registered part at HTML line '+n);process.exitCode=1;}
}else{
  if(!/^[A-Za-z_$][\w$]*$/.test(value))fail('Symbol must be a JavaScript identifier');
  const escaped=value.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&');
  const token=new RegExp('(^|[^\\w$])'+escaped+'(?![\\w$])');
  const declaration=new RegExp('(^|[^\\w$])(?:function\\s*\\*?\\s+|class\\s+|(?:const|let|var)\\s+)'+escaped+'(?![\\w$])');
  const destructuring=new RegExp('\\b(?:const|let|var)\\s*[{\\[][^}\\]\\n]*?(?:^|[^\\w$])'+escaped+'(?![\\w$])');
  const hits=[];
  // Exact exported names can locate an owner without scanning unrelated files.
  const owners=selected.filter(p=>manifest.moduleExports[p]?.includes(value));
  const candidates=definitionsOnly&&owners.length?owners:selected;
  for(const p of candidates){
    const lines=fs.readFileSync(path.join(root,p),'utf8').split('\n');
    for(let i=0;i<lines.length;i++)if(token.test(lines[i])){
      const definition=declaration.test(lines[i])||destructuring.test(lines[i]);
      if(!definitionsOnly||definition){
        const row=p+':'+(i+1)+'\t'+(definition?'declaration candidate':'reference candidate');
        const excerpt=context?lines.slice(Math.max(0,i-context),i+context+1)
          .map((line,j)=>'  '+(Math.max(0,i-context)+j+1)+': '+line).join('\n'):'';
        hits.push({definition,row:excerpt?row+'\n'+excerpt:row});
      }
    }
  }
  hits.sort((a,b)=>Number(b.definition)-Number(a.definition));
  if(definitionsOnly&&owners.length&&!hits.length){
    show(owners.map(p=>p+'\tdeclared export; inspect source binding'));
  }else if(!hits.length){console.error('No textual matches for '+value);process.exitCode=1;}
  show(hits.map(x=>x.row));
}
