import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { readManifest, readPart, moduleImportPrefix } from './source-linker.mjs';

const require = createRequire(import.meta.url);
const ts = require(process.env.FO_TYPESCRIPT_PATH || 'typescript');
const root = fileURLToPath(new URL('../', import.meta.url));

export function analyze(parts) {
  let offset = 0;
  const ranges = parts.map(({path, text, sourceLineOffset=0}) => {
    const start = offset;
    offset += text.length;
    return {path, text, start, end: offset,sourceLineOffset};
  });
  const code = parts.map(p => p.text).join('');
  const file = '/fo-analysis.js';
  const opts = {allowJs:true, noLib:true, noResolve:true, target:ts.ScriptTarget.ESNext};
  const host = ts.createCompilerHost(opts);
  const original = host.getSourceFile.bind(host);
  host.getSourceFile = (name, version, ...rest) => name === file
    ? ts.createSourceFile(file, code, version, true, ts.ScriptKind.JS)
    : original(name, version, ...rest);
  const program = ts.createProgram([file], opts, host);
  const source = program.getSourceFile(file);
  const errors = program.getSyntacticDiagnostics(source);
  if (errors.length) throw Error(ts.flattenDiagnosticMessageText(errors[0].messageText, '\n'));
  const checker = program.getTypeChecker();
  const unwrap = n => { while(n && ts.isParenthesizedExpression(n)) n = n.expression; return n; };
  const call = unwrap(source.statements[0]?.expression);
  const fn = call && ts.isCallExpression(call) && unwrap(call.expression);
  if(source.statements.length !== 1 || !fn || !ts.isFunctionExpression(fn) || !fn.body)
    throw Error('Expected single legacy IIFE');
  function site(node) {
    const pos = node.getStart(source);
    const p = ranges.find(r => pos >= r.start && pos < r.end);
    if(!p) throw Error('No source range for '+pos);
    return {part:p.path, line:Math.max(1,code.slice(p.start,pos).split('\n').length+p.sourceLineOffset)};
  }
  const symbols = new Map(), declarations = new Set();
  function bind(name, kind) {
    if(!name) return;
    if(ts.isObjectBindingPattern(name)||ts.isArrayBindingPattern(name)) {
      for(const el of name.elements) if(ts.isBindingElement(el)) bind(el.name,kind);
      return;
    }
    if(!ts.isIdentifier(name)) return;
    const sym = checker.getSymbolAtLocation(name);
    if(!sym) throw Error('Missing binding '+name.text);
    declarations.add(name);
    let entry = symbols.get(sym);
    if(!entry) { entry={name:name.text,kind,definitions:[],references:[]}; symbols.set(sym,entry); }
    entry.definitions.push(site(name));
  }
  for(const st of fn.body.statements) {
    if(ts.isVariableStatement(st)) {
      const flags=st.declarationList.flags;
      const kind=flags&ts.NodeFlags.Const?'const':flags&ts.NodeFlags.Let?'let':'var';
      for(const d of st.declarationList.declarations) bind(d.name,kind);
    } else if(ts.isFunctionDeclaration(st)) bind(st.name,'function');
    else if(ts.isClassDeclaration(st)) bind(st.name,'class');
  }
  // Function-scoped var declarations inside blocks are also shared bindings.
  function collectVar(n) {
    if(ts.isFunctionLike(n)||ts.isClassLike(n)) return;
    if(ts.isVariableDeclarationList(n)&&!(n.flags&ts.NodeFlags.BlockScoped)) {
      for(const d of n.declarations) if(!declarations.has(d.name)) bind(d.name,'var');
    }
    ts.forEachChild(n,collectVar);
  }
  for(const st of fn.body.statements) if(!ts.isVariableStatement(st)) collectVar(st);
  function access(n) {
    let top=n;
    while(top.parent && ((ts.isPropertyAccessExpression(top.parent)||ts.isElementAccessExpression(top.parent)) && top.parent.expression===top || ts.isParenthesizedExpression(top.parent))) top=top.parent;
    const p=top.parent;
    if(!p) return 'read';
    const direct=top===n;
    if(ts.isBinaryExpression(p)&&p.left===top && p.operatorToken.kind>=ts.SyntaxKind.FirstAssignment && p.operatorToken.kind<=ts.SyntaxKind.LastAssignment)
      return direct?'binding-write':'member-write';
    if((ts.isPrefixUnaryExpression(p)||ts.isPostfixUnaryExpression(p)) && (p.operator===ts.SyntaxKind.PlusPlusToken||p.operator===ts.SyntaxKind.MinusMinusToken))
      return direct?'binding-write':'member-write';
    if(ts.isDeleteExpression(p)) return 'member-write';
    if(ts.isCallExpression(p)&&p.expression===top) {
      if(direct) return 'call';
      if(ts.isPropertyAccessExpression(top)&&/^(push|pop|shift|unshift|splice|sort|reverse|fill|copyWithin|set|add|delete|clear|dispose|remove|copy)$/.test(top.name.text)) return 'possible-mutating-call';
      return 'member-call';
    }
    return 'read';
  }
  const external=new Map();
  const externalNames=new Set(['window','document','THREE','performance','requestAnimationFrame','cancelAnimationFrame','localStorage','sessionStorage','navigator','setTimeout','clearTimeout','setInterval','clearInterval','AudioContext','WebAudioContext','fetch','location']);
  function visit(n, deferred=false) {
    if(ts.isIdentifier(n)&&!declarations.has(n)) {
      const s=ts.isShorthandPropertyAssignment(n.parent)&&n.parent.name===n
        ? checker.getShorthandAssignmentValueSymbol(n.parent):checker.getSymbolAtLocation(n);
      const entry=symbols.get(s);
      if(entry) entry.references.push({...site(n),access:access(n),phase:deferred?'function-body':'outside-function'});
      else if(!s&&externalNames.has(n.text)&&!(ts.isPropertyAccessExpression(n.parent)&&n.parent.name===n)) {
        const loc=site(n), key=loc.part+'|'+n.text;
        external.set(key,{part:loc.part,name:n.text,count:(external.get(key)?.count||0)+1});
      }
    }
    ts.forEachChild(n,child=>visit(child,deferred||ts.isFunctionLike(n)));
  }
  for(const st of fn.body.statements) visit(st);
  const entries=[...symbols.values()].sort((a,b)=>a.name.localeCompare(b.name));
  const edges=new Map();
  for(const sym of entries) {
    const owners=[...new Set(sym.definitions.map(d=>d.part))];
    if(owners.length!==1) continue;
    for(const ref of sym.references) {
      if(ref.part===owners[0]) continue;
      const key=ref.part+'|'+owners[0];
      let e=edges.get(key);
      if(!e){e={from:ref.part,to:owners[0],symbols:new Set(),references:0,writes:0,possibleMutatingCalls:0,outsideFunction:0};edges.set(key,e);}
      e.symbols.add(sym.name);e.references++;
      if(ref.access==='binding-write'||ref.access==='member-write')e.writes++;
      if(ref.access==='possible-mutating-call')e.possibleMutatingCalls++;
      if(ref.phase==='outside-function')e.outsideFunction++;
    }
  }
  const graph=[...edges.values()].map(e=>({...e,symbols:[...e.symbols].sort()})).sort((a,b)=>(a.from+'|'+a.to).localeCompare(b.from+'|'+b.to));
  const names=parts.map(p=>p.path);
  const reachable = start => {
    const seen=new Set(), todo=[start];
    while(todo.length){const n=todo.pop();if(seen.has(n))continue;seen.add(n);for(const e of graph)if(e.from===n)todo.push(e.to);}
    return seen;
  };
  const reach=new Map(names.map(n=>[n,reachable(n)]));
  const remaining=new Set(names), cycles=[];
  for(const n of names) if(remaining.has(n)){
    const group=names.filter(m=>remaining.has(m)&&reach.get(n).has(m)&&reach.get(m).has(n));
    for(const m of group)remaining.delete(m);
    if(group.length>1)cycles.push(group);
  }
  return {parser:ts.version,parts:names.map(p=>({path:p,bindings:entries.filter(s=>s.definitions.some(d=>d.part===p)).length,outgoing:graph.filter(e=>e.from===p).length,incoming:graph.filter(e=>e.to===p).length})),bindingCount:entries.length,ambiguousOwners:entries.filter(s=>new Set(s.definitions.map(d=>d.part)).size>1).map(s=>s.name),edges:graph,cycles,externalReferences:[...external.values()],symbols:entries};
}

export function analyzeManifest(sourceRoot, manifest=readManifest(sourceRoot)) {
  const parts=manifest.parts.filter(p=>p.endsWith('.js.part')||p.endsWith('.mjs')).map(p=>({
    path:p,
    text:readPart(sourceRoot,manifest,p).toString('utf8'),
    sourceLineOffset:(moduleImportPrefix(manifest,p).match(/\n/g)||[]).length-(manifest.isolatedModules.includes(p)?2:0)
  }));
  return analyze(parts);
}

// Keep the historical standalone CLI and fixture out of imported source-navigation queries.
if(process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const fixture=analyze([{path:'one',text:'(function(){ const state={n:0}; function read(){return state.n;}\n'},{path:'two',text:'function change(){state.n++;return read();} function shadow(state){return state.n;} change();})();'}]);
  assert.equal(fixture.bindingCount,4);
  assert.equal(fixture.edges.length,1);
  assert.deepEqual(fixture.edges[0].symbols,['read','state']);
  assert.equal(fixture.edges[0].references,2);
  assert.equal(fixture.edges[0].writes,1);
  assert.equal(fixture.cycles.length,0);
  
  const result=analyzeManifest(root);
  assert.equal(result.parts.length,readManifest(root).parts.filter(p=>p.endsWith('.js.part')||p.endsWith('.mjs')).length);
  
  assert(result.bindingCount>0 && result.edges.length>0,'Empty dependency inventory');
  const dest=process.argv[2];
  if(!dest) throw Error('Usage: node scripts/analyze-modular-dependencies.mjs OUTPUT.json');
  fs.mkdirSync(path.dirname(path.resolve(dest)),{recursive:true});
  fs.writeFileSync(dest,JSON.stringify(result,null,2)+'\n');
  console.log(JSON.stringify({parts:result.parts.length,bindings:result.bindingCount,edges:result.edges.length,cycles:result.cycles,ambiguousOwners:result.ambiguousOwners,output:dest},null,2));
}
