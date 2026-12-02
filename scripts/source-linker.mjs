import fs from 'node:fs';
import path from 'node:path';
export function readManifest(root) {
  const m=JSON.parse(fs.readFileSync(path.join(root,'src/manifest.json'),'utf8'));
  if(m.version!==3||m.output!=='index.html'||!Array.isArray(m.parts)||!m.parts.length||new Set(m.parts).size!==m.parts.length||!m.moduleExports||typeof m.moduleExports!=='object'||Array.isArray(m.moduleExports))throw Error('Invalid manifest');
  for(const p of m.parts){
    if(typeof p!=='string'||!/^src\/[a-zA-Z0-9/_\-.]+$/.test(p)||p.split('/').some(s=>!s||s==='.'||s==='..'))throw Error('Invalid source path: '+p);
    if(p.endsWith('.mjs')!==Object.hasOwn(m.moduleExports,p))throw Error('Module registration mismatch: '+p);
  }
  for(const [p,names] of Object.entries(m.moduleExports)){
    if(!m.parts.includes(p)||!Array.isArray(names)||!names.length||new Set(names).size!==names.length||names.some(n=>typeof n!=='string'||!/^[A-Za-z_$][\w$]*$/.test(n)))throw Error('Invalid export contract: '+p);
  }
  if(!Array.isArray(m.isolatedModules)||new Set(m.isolatedModules).size!==m.isolatedModules.length||m.isolatedModules.some(p=>!Object.hasOwn(m.moduleExports,p)))throw Error('Invalid isolated module registry');
  return m;
}
export function readPart(root,m,p){
  if(!m.parts.includes(p))throw Error('Unregistered part: '+p);
  const data=fs.readFileSync(path.join(root,p));
  if(!Object.hasOwn(m.moduleExports,p))return data;
  const footer=Buffer.from('export { '+m.moduleExports[p].join(', ')+' };\n','utf8');
  if(!data.subarray(-footer.length).equals(footer))throw Error('Export footer mismatch: '+p);
  const body=data.subarray(0,data.length-footer.length);
  if(!m.isolatedModules.includes(p))return body;
  const names=m.moduleExports[p].join(', ');
  return Buffer.concat([Buffer.from('      // FO_MODULE_SCOPE_BEGIN\n      const { '+names+' } = (() => {\n'),body,Buffer.from('      return { '+names+' };\n      })();\n      // FO_MODULE_SCOPE_END\n')]);
}
