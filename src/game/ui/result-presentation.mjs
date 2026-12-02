import { foG320DefaultSpectatorHint } from './mode-presentation.mjs';
import { foG320Write } from './dom-write.mjs';
import { foG324RescuePresentation } from './rescue-presentation.mjs';
import { foG324Clock } from './clock-format.mjs';
      function foG324ResultPresentation(state,winner,bomb,rescue,actor,target){
        const name=winner==='blue'?'ASKER KAZANDI':winner==='red'?'MİLİS KAZANDI':'BERABERE';
        const score=state.scoreBlue+' – '+state.scoreRed;
        const mode=state.mode;
        let reason,modeName;
        if(mode==='bomb'){modeName='BOMBA';reason=bomb.reason||'Tur tamamlandı';}
        else if(mode==='rescue'){modeName='KURTARMA';reason=rescue.reason||'Tur tamamlandı';}
        else{modeName='ÖLÜM MAÇI';reason=Math.max(state.scoreBlue,state.scoreRed)>=target?'Hedefe ulaşıldı':'Maç süresi doldu';}
        const personal='Sen: '+actor.kills+' eleme / '+actor.deaths+' ölüm';
        const objective=mode==='bomb'?'Görev: '+reason+' · ':mode==='rescue'?'Kurtarılan esir: '+(rescue.captives||[]).filter(p=>p.saved).length+'/'+((rescue.captives||[]).length||2)+' · ':'';
        return {title:modeName+' TAMAMLANDI',result:name+' · '+reason,
          summary:objective+'Asker – Milis eleme: '+score+' · '+personal,
          score,modeName};
      }
      function foG324SyncModePresentation(state,rescue,rules,actor,spectator,doc,bomb,context=null){
        const status=doc.getElementById('fo-bomb-status'),timer=doc.getElementById('match-timer');
        if(!status||!timer)return;
        if(state.mode==='rescue'){
          const p=foG324RescuePresentation(state,rescue,rules,actor,context);
          status.classList.toggle('hidden',false);
          foG320Write(status,'textContent',p.label);foG320Write(status,'title',p.hint);
          foG320Write(status.style,'color',p.color);
          status.dataset.foG324Owned='1';
          foG320Write(timer.style,'color','');foG320Write(timer,'title','Kurtarma süresi');
          foG320Write(timer,'textContent',foG324Clock(state.timeRemaining));
        }else if(status.dataset.foG324Owned==='1'){
          // G320 has already written the new mode's status and timer style.
          delete status.dataset.foG324Owned;
        }
        if(state.mode==='bomb'&&state.ended&&state.started){
          // Once the planted phase ends, preserve the actual objective clock
          // rather than falling back to the earlier round countdown.
          const hadPlant=!!bomb?.site;
          foG320Write(timer,'textContent',foG324Clock(hadPlant?bomb.seconds:state.timeRemaining,hadPlant));
          foG320Write(timer,'title',hadPlant?'Bomba süresi (tur sonu)':'Maç süresi (tur sonu)');
        }
        if(state.mode!=='rescue')return;
        const watching=state.started&&!state.ended&&!actor.alive;
        const hud=doc.getElementById('hud'),hint=doc.getElementById('fo-spectator-hud')?.lastElementChild;
        if(hud)for(const el of [hud.querySelector('.fo-status-panel'),doc.getElementById('slot-bar'),hud.querySelector('.fo-ammo-panel')])if(el){
          // Same ownership token as G320; no double restore on mode change.
          if(watching&&el.dataset.foG320Hidden!=='1'){el.dataset.foG320Hidden='1';el.dataset.foG320Prior=el.style.visibility;el.style.visibility='hidden';}
          else if(!watching&&el.dataset.foG320Hidden==='1'){el.style.visibility=el.dataset.foG320Prior||'';delete el.dataset.foG320Hidden;delete el.dataset.foG320Prior;}
        }
        if(hint&&watching){
          foG320Write(hint,'textContent',spectator.mode==='free'?'[C] Takım takibi · WASD / Space / Ctrl · Shift: hızlı':'[C] Serbest kamera · [Sol/Sağ tık] Önceki / sonraki');
          hint.dataset.foG320Hint='1';
        }else if(hint?.dataset.foG320Hint==='1'){hint.textContent=foG320DefaultSpectatorHint;delete hint.dataset.foG320Hint;}
      }
      function foG324RefreshStart(state,bomb,doc){
        const planted=state.mode==='bomb'&&bomb.phase==='planted';
        const t=doc.getElementById('match-timer');
        if(t){t.textContent=foG324Clock(planted?bomb.seconds:state.timeRemaining,planted);t.style.color=planted?(bomb.seconds<=10?'#e2b3a2':'#d8c39d'):'';}
        const rule=doc.getElementById('fo-score-rule');
        if(rule)rule.title=state.mode==='deathmatch'?'50 eleme hedefi':state.mode==='bomb'?'Bomba görevi · tek can':'Kurtarma görevi · tek can';
      }

export { foG324ResultPresentation, foG324SyncModePresentation, foG324RefreshStart };
