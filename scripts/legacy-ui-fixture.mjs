import {fileURLToPath} from 'node:url';
import {readManifest,readPart} from './source-linker.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const uiModules=[
  "src/game/ui/dom-write.mjs",
  "src/game/ui/clock-format.mjs",
  "src/game/ui/mode-presentation.mjs",
  "src/game/ui/mode-dom-sync.mjs",
  "src/game/ui/rescue-presentation.mjs",
  "src/game/ui/result-presentation.mjs",
  "src/game/ui/hud-context.mjs",
  "src/game/player/class-menu-presentation.mjs",
  "src/game/player/class-menu-controller.mjs",
  "src/game/core/boot-status.mjs",
  "src/game/ui/equipment-view.mjs",
  "src/game/rendering/equipment-presentation.mjs"
];
export function legacyUiFixture(html){
  const m=readManifest(root);
  const unwrapped={...m,isolatedModules:m.isolatedModules.filter(p=>!uiModules.includes(p))};
  let fixture=html;
  for(const p of uiModules){
    if(!m.isolatedModules.includes(p))throw Error('Missing isolated UI module: '+p);
    const block=readPart(root,m,p).toString('utf8');
    const body=readPart(root,unwrapped,p).toString('utf8');
    if(fixture.split(block).length!==2)throw Error('Missing or duplicate runtime UI module: '+p);
    fixture=fixture.replace(block,()=>body);
  }
  return fixture;
}
