      function foG320DeathmatchPresentation(state,target,team){
        const own=team==='red'?state.scoreRed:state.scoreBlue,other=team==='red'?state.scoreBlue:state.scoreRed;
        const diff=own-other,remaining=Math.max(0,target-own);
        const lead=diff>0?'ÖNDE +'+diff:diff<0?'GERİDE '+Math.abs(diff):'BERABERE';
        const label=state.ended?'MAÇ BİTTİ':remaining<=5&&remaining>0?lead+' · '+remaining+' KALDI':lead;
        return {label,remaining,color:diff>0?'#a9c4b3':diff<0?'#d1b6a0':'#b9c5ca',
          hint:'Takımının hedefe kalan elemesi: '+remaining+' / '+target};
      }
      function foG320BombPresentation(bomb,rules,blue,red,context=null){
        const alive=blue+'–'+red+' CANLI';
        if(bomb.phase==='ended')return {label:alive+' · TUR BİTTİ',hint:bomb.reason||'Tur bitti',color:'#b9c5ca',planted:false,seconds:null};
        const planted=bomb.phase==='planted',site=bomb.site?.id||'',actionSite=bomb.actionSite||'';
        const limit=planted?rules.defuseSeconds:rules.plantSeconds;
        const pct=Math.max(0,Math.min(100,Math.floor((Number.isFinite(bomb.progress)?bomb.progress:0)/limit*100)));
        const secs=planted?Math.max(0,Math.ceil(bomb.seconds)):null;
        let action=planted?(bomb.actor?'ÇÖZME %'+pct:'BOMBA '+site):bomb.actor?'KURMA '+actionSite+' %'+pct:'A / B · BÖLGEDE DUR';
        if(context){
          const hold=context.touch?'GÖREVİ BASILI TUT':'F BASILI TUT';
          if(!context.alive)action=planted||bomb.actor?action+' · TAKIMINI İZLE':'TAKIMINI İZLE';
          else if(bomb.actor&&bomb.actor!=='player'&&context.team===(planted?'red':'blue'))action='TAKIM '+action;
          else if(!bomb.actor){
            if(planted)action=context.team==='blue'?'BOMBA '+site+' · BOMBAYI KORU':context.atSite&&!context.drone?'BOMBA '+site+' · '+hold+' · ÇÖZ':'BOMBA '+site+' · BOMBAYI ÇÖZ';
            else action=context.team==='red'?'A / B · BÖLGELERİ SAVUN':context.atSite&&!context.drone?hold+' · BOMBA KUR':'A / B BÖLGESİNE GİT';
          }
        }
        const label=alive+' · '+action;
        const hint=context?action:planted?'Bomba '+site+' · '+secs+' sn kaldı'+(bomb.actor?' · Çözme %'+pct:''):bomb.actor?'Bomba '+actionSite+' kuruluyor: %'+pct:'A veya B bölgesine gir ve dur';
        return {label,hint,planted,seconds:secs,color:planted&&secs<=10?'#e2b3a2':planted?'#d8c39d':'#b9c5ca'};
      }
      const foG320DefaultSpectatorHint='[C] Serbest / Takım · [Sol/Sağ tık] Önceki / Sonraki · WASD / Space / Ctrl';
export { foG320DeathmatchPresentation, foG320BombPresentation, foG320DefaultSpectatorHint };
