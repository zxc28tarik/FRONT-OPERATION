import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {readManifest,readPart,moduleImportPrefix} from './source-linker.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const manifest=readManifest(root);
const args=process.argv.slice(2);
function fail(message){
  console.error(message);
  console.error('Usage: node scripts/locate-source.mjs --list | --symbol NAME | --line N [--area PATH] [--limit N]');
  process.exit(2);
}
let mode=null,value=null,area='',limit=30;
for(let i=0;i<args.length;i++){
  const arg=args[i];
  if(['--list','--symbol','--line'].includes(arg)){
    if(mode)fail('Choose one search mode');
    mode=arg;
    if(arg!=='--list'){value=args[++i];if(!value||value.startsWith('--'))fail('Missing value for '+arg);}
  }else if(arg==='--area'){
    area=args[++i];if(!area||area.startsWith('--'))fail('Missing area');
    area=area.replace(/\\/g,'/').replace(/^\.\/|\/$/g,'');
    if(!area.startsWith('src/'))area='src/game/'+area;
  }else if(arg==='--limit'){
    limit=Number(args[++i]);if(!Number.isSafeInteger(limit)||limit<1||limit>500)fail('Limit must be 1–500');
  }else fail('Unknown argument: '+arg);
}
if(!mode)fail('Choose a search mode');
const countNewlines=s=>(s.match(/\n/g)||[]).length;
let generatedLine=1;
const entries=manifest.parts.map(p=>{
  const text=readPart(root,manifest,p).toString('utf8');
  const raw=fs.readFileSync(path.join(root,p),'utf8');
  const footer=Object.hasOwn(manifest.moduleExports,p)?'export { '+manifest.moduleExports[p].join(', ')+' };\n':'';
  const imports=moduleImportPrefix(manifest,p);
  const body=raw.slice(imports.length,footer?raw.length-footer.length:raw.length);
  const start=generatedLine;
  generatedLine+=countNewlines(text);
  const end=text.length?generatedLine-(text.endsWith('\n')?1:0):start-1;
  return {p,body,start,end,bytes:Buffer.byteLength(body),prefix:manifest.isolatedModules.includes(p)?2:0,importLines:countNewlines(imports)};
});
const selected=entries.filter(e=>!area||e.p===area||e.p.startsWith(area+'/'));
if(!selected.length)fail('No registered source in area '+area);
function show(rows){
  for(const row of rows.slice(0,limit))console.log(row);
  if(rows.length>limit)console.log('… '+(rows.length-limit)+' additional results; narrow --area or increase --limit');
}
if(mode==='--list'){
  show(selected.map(e=>e.p+'\t'+e.bytes+' bytes\tHTML lines '+e.start+'–'+e.end));
}else if(mode==='--line'){
  const n=Number(value);
  if(!Number.isSafeInteger(n)||n<1)fail('Line must be a positive integer');
  const hits=selected.filter(e=>n>=e.start&&n<=e.end);
  if(!hits.length){console.error('No registered part at HTML line '+n);process.exitCode=1;}
  show(hits.map(e=>{
    const sourceLine=n-e.start-e.prefix+1;
    const lines=countNewlines(e.body)+(e.body&&!e.body.endsWith('\n')?1:0);
    return sourceLine>=1&&sourceLine<=lines?e.p+':'+(sourceLine+e.importLines):e.p+' (generated linker boundary)';
  }));
}else{
  if(!/^[A-Za-z_$][\w$]*$/.test(value))fail('Symbol must be a JavaScript identifier');
  const escaped=value.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&');
  const token=new RegExp('(^|[^\\w$])'+escaped+'(?![\\w$])');
  const declaration=new RegExp('\\b(?:function|class|const|let|var)\\s+'+escaped+'(?![\\w$])');
  const hits=[];
  for(const e of selected){
    const lines=e.body.split('\n');
    for(let i=0;i<lines.length;i++){
      if(token.test(lines[i])){
        const definition=declaration.test(lines[i]);
        hits.push({definition,row:e.p+':'+(i+1+e.importLines)+'\t'+(definition?'declaration candidate':'reference candidate')});
      }
    }
  }
  hits.sort((a,b)=>Number(b.definition)-Number(a.definition));
  if(!hits.length){console.error('No textual matches for '+value);process.exitCode=1;}
  show(hits.map(x=>x.row));
}
