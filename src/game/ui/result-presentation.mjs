import { foG320DefaultSpectatorHint } from './mode-presentation.mjs';
import { foG320Write, foG324Clock, foSyncSpectatorView } from './ui-helpers.mjs';
import { foG324RescuePresentation } from './rescue-presentation.mjs';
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
        foSyncSpectatorView(doc,spectator,watching,foG320DefaultSpectatorHint);
      }
      function foG324RefreshStart(state,bomb,doc){
        const planted=state.mode==='bomb'&&bomb.phase==='planted';
        const t=doc.getElementById('match-timer');
        if(t){t.textContent=foG324Clock(planted?bomb.seconds:state.timeRemaining,planted);t.style.color=planted?(bomb.seconds<=10?'#e2b3a2':'#d8c39d'):'';}
        const rule=doc.getElementById('fo-score-rule');
        if(rule)rule.title=state.mode==='deathmatch'?'50 eleme hedefi':state.mode==='bomb'?'Bomba görevi · tek can':'Kurtarma görevi · tek can';
      }

export { foG324ResultPresentation, foG324SyncModePresentation, foG324RefreshStart };
