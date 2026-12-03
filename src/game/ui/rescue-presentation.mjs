      function foG324RescuePresentation(state,rescue,rules,actor,context=null){
        const captives=rescue.captives||[],total=captives.length||2;
        let saved=0,carrying=0,knownCarried=0,known=0,ownPickup=null;
        for(const p of captives){
          if(p.saved){saved++;continue;}
          if(p.carrier==='player')carrying++;
          if(p.discovered){known++;if(p.carrier)knownCarried++;}
          if(p.actor==='player')ownPickup=p;
        }
        let action,color='#b9c5ca';
        if(state.ended){action=saved===total?'GÖREV TAMAM':'TUR BİTTİ';}
        else if(!actor.alive){action='TAKIMINI İZLE';}
        else if(carrying){action='TAHLİYEYE DÖN';color='#a9c4b3';}
        else if(ownPickup){
          const pct=Math.max(0,Math.min(100,Math.floor((Number.isFinite(ownPickup.progress)?ownPickup.progress:0)/rules.holdSeconds*100)));
          action='KURTARMA %'+pct;color='#d8c39d';
        }else if(actor.team==='red'){action='ESİRLERİ KORU';}
        else if(context&&context.nearPickupProgress>0){
          const pct=Math.max(0,Math.min(100,Math.floor(context.nearPickupProgress/rules.holdSeconds*100)));
          action='TAKIM KURTARIYOR %'+pct;color='#d8c39d';
        }
        else if(context&&context.nearCaptive&&!context.drone){action=(context.touch?'GÖREVİ':'F')+' BASILI TUT · ESİRİ AL';}
        else if(knownCarried){action='TAKIM TAHLİYEDE';color='#a9c4b3';}
        else if(known){action='ESİRE YAKLAŞ';}
        else action='ESİRLERİ BUL';
        // No hidden room, coordinates, carrier identity or undiscovered enemy data.
        return {label:'ESİR '+saved+'/'+total+' · '+action,color,
          hint:state.ended?(rescue.reason||action):action,saved,total};
      }
export { foG324RescuePresentation };
