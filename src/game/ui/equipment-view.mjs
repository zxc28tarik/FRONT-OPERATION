      const FO_F316_IDENTITIES=Object.freeze({
        assault:Object.freeze({label:'Hücum',color:'#c4c9b1'}),
        medic:Object.freeze({label:'Sıhhiye',color:'#c3b4a9'}),
        engineer:Object.freeze({label:'Drone operatörü',color:'#a9c5c8'}),
        sniper:Object.freeze({label:'Keskin nişancı',color:'#b3c3aa'}),
        heavy:Object.freeze({label:'Ağır piyade',color:'#cabd9e'})
      });
      function foF316EquipmentStatus(actor,classes,weapons,droneCharges=0,droneActive=false,factionSlots=null){
        const id=(factionSlots||classes[actor.classId]?.slots)?.[4],w=id&&weapons[id];
        if(!w)return {id:null,label:'—',state:'none',hint:'Bu sınıfta özel ekipman yok',opacity:.35};
        if(w.category==='drone'){
          const max=w.magSize,remaining=Math.max(0,Math.min(max,Number.isFinite(droneCharges)?droneCharges:0));
          return {id,label:droneActive?'AKTİF':remaining>0?remaining+'/'+max:'0/'+max,
            state:droneActive?'active':remaining>0?'ready':'empty',
            hint:droneActive?'Drone aktif':remaining>0?'Drone hazır':'Yeni canda tekrar hazır',opacity:remaining>0||droneActive?1:.68};
        }
        const ammo=actor.ammoState?.[id];
        if(!ammo||!Number.isFinite(ammo.mag)||!Number.isFinite(ammo.reserve))
          return {id,label:'—',state:'unknown',hint:'Ekipman bilgisi hazır değil',opacity:.68};
        const mag=Math.max(0,ammo.mag),reserve=Math.max(0,ammo.reserve);
        if(w.category==='rocket'){
          const loading=actor.slot===4&&actor.reloading;
          const state=loading?'loading':mag>0?'ready':reserve>0?'reload':'empty';
          return {id,label:loading?'DOLUYOR':mag+'+'+reserve,state,
            hint:loading?'Yeniden dolduruluyor':mag>0?'Hazır / yedek mühimmat':reserve>0?'Yeniden doldur':'Mühimmat kalmadı',
            opacity:state==='empty'?.68:1};
        }
        return {id,label:mag+'/'+w.magSize,state:mag>0?'ready':'empty',hint:mag>0?'Kalan ekipman: '+mag:'Ekipman tükendi',opacity:mag>0?1:.68};
      }
      function foF316ApplyHud(actor,classes,weapons,drone,doc,factionSlots=null){
        const badge=doc.getElementById('hud-class-badge'),identity=FO_F316_IDENTITIES[actor.classId];
        if(badge&&identity){
          badge.style.color=identity.color;badge.style.borderColor=identity.color+'66';
          badge.title=identity.label;
        }
        const isDrone=(factionSlots||classes[actor.classId]?.slots)?.[4]==='drone';
        const status=foF316EquipmentStatus(actor,classes,weapons,isDrone?drone.getRemainingCharges('player'):0,isDrone&&drone.isPlayerControlling(),factionSlots);
        const box=doc.getElementById('slot-box-4'),sub=doc.getElementById('slot-sub-4');
        if(!box||!sub)return;
        // Preserve the established drone label and controls; improve other class slots.
        if(!isDrone){
          sub.textContent=status.label;
          sub.style.color=status.state==='empty'||status.state==='reload'||status.state==='loading'?'#d3b786':'';
          sub.className='';
          box.style.opacity=String(status.opacity);
        }else sub.style.color='';
        box.title=status.hint;
      }
export { foF316EquipmentStatus, foF316ApplyHud };
