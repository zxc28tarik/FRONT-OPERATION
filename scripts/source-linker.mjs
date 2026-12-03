import fs from 'node:fs';
import path from 'node:path';
export function moduleImportPrefix(m,p){
  return (m.moduleImports?.[p]||[]).map(({from,names})=>{
    let relative=path.posix.relative(path.posix.dirname(p),from);
    if(!relative.startsWith('.'))relative='./'+relative;
    return "import { "+names.join(", ")+" } from '"+relative+"';\n";
  }).join('');
}
export function readManifest(root) {
  const m=JSON.parse(fs.readFileSync(path.join(root,'src/manifest.json'),'utf8'));
  if(m.version!==3||m.output!=='index.html'||!Array.isArray(m.parts)||!m.parts.length||new Set(m.parts).size!==m.parts.length||!m.moduleExports||typeof m.moduleExports!=='object'||Array.isArray(m.moduleExports))throw Error('Invalid manifest');
  for(const p of m.parts){
    if(typeof p!=='string'||!/^src\/[a-zA-Z0-9/_\-.]+$/.test(p)||p.split('/').some(s=>!s||s==='.'||s==='..'))throw Error('Invalid source path: '+p);
    if(p.endsWith('.mjs')!==Object.hasOwn(m.moduleExports,p))throw Error('Module registration mismatch: '+p);
  }
  const linkedNames=new Set();
  for(const [p,names] of Object.entries(m.moduleExports)){
    if(!m.parts.includes(p)||!Array.isArray(names)||!names.length||new Set(names).size!==names.length||names.some(n=>typeof n!=='string'||!/^[A-Za-z_$][\w$]*$/.test(n)))throw Error('Invalid export contract: '+p);
    for(const name of names){
      if(linkedNames.has(name))throw Error('Duplicate linked export: '+name+' in '+p);
      linkedNames.add(name);
    }
  }
  if(!Array.isArray(m.isolatedModules)||new Set(m.isolatedModules).size!==m.isolatedModules.length||m.isolatedModules.some(p=>!Object.hasOwn(m.moduleExports,p)))throw Error('Invalid isolated module registry');
  m.moduleImports??={};
  if(typeof m.moduleImports!=='object'||Array.isArray(m.moduleImports))throw Error('Invalid import registry');
  for(const [p,imports] of Object.entries(m.moduleImports)){
    if(!Object.hasOwn(m.moduleExports,p)||!Array.isArray(imports)||!imports.length)throw Error('Invalid imports: '+p);
    const imported=new Set();
    for(const entry of imports){
      if(!entry||typeof entry!=='object')throw Error('Invalid import entry: '+p);
      const {from,names}=entry;
      if(!Object.hasOwn(m.moduleExports,from)||m.parts.indexOf(from)>=m.parts.indexOf(p)||!Array.isArray(names)||!names.length)throw Error('Invalid import order: '+p);
      for(const name of names){
        if(!m.moduleExports[from].includes(name)||imported.has(name)||m.moduleExports[p].includes(name))throw Error('Invalid imported binding: '+p+' '+name);
        imported.add(name);
      }
    }
  }
  return m;
}
export function readSourcePart(root,m,p){
  if(!m.parts.includes(p))throw Error('Unregistered part: '+p);
  const data=fs.readFileSync(path.join(root,p));
  if(!Object.hasOwn(m.moduleExports,p))return {body:data,importLines:0};
  const footer=Buffer.from('export { '+m.moduleExports[p].join(', ')+' };\n','utf8');
  if(!data.subarray(-footer.length).equals(footer))throw Error('Export footer mismatch: '+p);
  const prefix=Buffer.from(moduleImportPrefix(m,p),'utf8');
  if(!data.subarray(0,prefix.length).equals(prefix)||data.length<prefix.length+footer.length)throw Error('Import prefix mismatch: '+p);
  return {body:data.subarray(prefix.length,data.length-footer.length),importLines:(prefix.toString('utf8').match(/\n/g)||[]).length};
}
export function readPart(root,m,p){
  const {body}=readSourcePart(root,m,p);
  if(!m.isolatedModules.includes(p))return body;
  const names=m.moduleExports[p].join(', ');
  const imports=(m.moduleImports[p]||[]).flatMap(entry=>entry.names).join(', ');
  return Buffer.concat([Buffer.from('      // FO_MODULE_SCOPE_BEGIN\n      const { '+names+' } = (('+imports+') => {\n'),body,Buffer.from('      return { '+names+' };\n      })('+imports+');\n      // FO_MODULE_SCOPE_END\n')]);
}
