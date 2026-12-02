'use strict';
const assert=require('node:assert/strict');

// Evaluate the complete generated runtime module, not a partial function slice.
// This helper is test-only; it must never execute the whole game or its boot code.
function readRuntimeTiming(html){
  const begin='      // FO_MODULE_SCOPE_BEGIN\n';
  const end='      // FO_MODULE_SCOPE_END\n';
  const declaration='      const { foMatchElapsed, foFrameBudget } = (() => {\n';
  const expectedEnd='      return { foMatchElapsed, foFrameBudget };\n      })();\n';
  const opening=begin+declaration;
  const i=html.indexOf(opening);
  assert(i>=0,'Missing generated timing module');
  assert.equal(html.indexOf(opening,i+opening.length),-1,'Duplicate timing module');
  const j=html.indexOf(end,i+opening.length);
  assert(j>i,'Unterminated timing module');
  const block=html.slice(i+begin.length,j);
  assert(block.endsWith(expectedEnd),'Unexpected timing module export boundary');
  const api=new Function('"use strict";\n'+block+'\nreturn {foMatchElapsed,foFrameBudget};')();
  assert.equal(typeof api.foMatchElapsed,'function');
  assert.equal(typeof api.foFrameBudget,'function');
  return api;
}
module.exports={readRuntimeTiming};
