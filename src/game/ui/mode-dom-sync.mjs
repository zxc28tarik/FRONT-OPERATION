import { foG320DeathmatchPresentation, foG320BombPresentation, foG320DefaultSpectatorHint } from './mode-presentation.mjs';
import { foG320Write } from './ui-helpers.mjs';
      function foG320SyncModePresentation(state,bomb,rules,target,actor,teamBots,spectator,doc,context=null){
        const status=doc.getElementById('fo-bomb-status'),timer=doc.getElementById('match-timer');
        if(!status||!timer)return;
        const mode=state.mode,owned=mode==='deathmatch'||mode==='bomb';
        if(owned){
          let p;
          if(mode==='deathmatch')p=foG320DeathmatchPresentation(state,target,actor.team);
          else{
            // RD-014: the human may belong to either faction.
            let blue=actor.alive&&actor.team==='blue'?1:0,red=actor.alive&&actor.team==='red'?1:0;
            for(const b of teamBots)if(b.alive){if(b.team==='blue')blue++;else if(b.team==='red')red++;}
            p=foG320BombPresentation(bomb,rules,blue,red,context);
          }
          const show=state.started||mode==='bomb';
          status.classList.toggle('hidden',!show);
          foG320Write(status,'textContent',show?p.label:'');
          foG320Write(status,'title',p.hint);
          foG320Write(status.style,'color',p.color);
          foG320Write(status.dataset,'foG320Owned','1');
          foG320Write(status.dataset,'foG320Last',show?p.label:'');
          foG320Write(timer.style,'color',p.planted?p.color:'');
          foG320Write(timer,'title',p.planted?'Bombanın kalan süresi':'Maçın kalan süresi');
          if(p.planted){
            const t=p.seconds;
            foG320Write(timer,'textContent',String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0'));
          }
        }else if(status.dataset.foG320Owned==='1'){
          // Leave rescue's own live text alone; clear only our stale text/styles.
          if(status.textContent===status.dataset.foG320Last)status.textContent='';
          status.style.color='';status.title='';timer.style.color='';timer.title='';
          delete status.dataset.foG320Owned;delete status.dataset.foG320Last;
        }
        const watching=mode==='bomb'&&state.started&&!state.ended&&!actor.alive;
        const hud=doc.getElementById('hud'),spectatorHud=doc.getElementById('fo-spectator-hud');
        const hint=spectatorHud?.lastElementChild;
        if(hud){
          const panels=[hud.querySelector('.fo-status-panel'),doc.getElementById('slot-bar'),hud.querySelector('.fo-ammo-panel')];
          // Avoid showing the eliminated player's stale ammo/health while watching.
          for(const el of panels)if(el){
            if(watching&&el.dataset.foG320Hidden!=='1'){el.dataset.foG320Hidden='1';el.dataset.foG320Prior=el.style.visibility;el.style.visibility='hidden';}
            else if(!watching&&el.dataset.foG320Hidden==='1'){el.style.visibility=el.dataset.foG320Prior||'';delete el.dataset.foG320Hidden;delete el.dataset.foG320Prior;}
          }
        }
        if(hint&&watching){
          const text=spectator.mode==='free'?'[C] Takım takibi · WASD / Space / Ctrl · Shift: hızlı':'[C] Serbest kamera · [Sol/Sağ tık] Önceki / sonraki';
          foG320Write(hint,'textContent',text);hint.dataset.foG320Hint='1';
        }else if(hint?.dataset.foG320Hint==='1'){
          hint.textContent=foG320DefaultSpectatorHint;delete hint.dataset.foG320Hint;
        }
      }

export { foG320SyncModePresentation };
