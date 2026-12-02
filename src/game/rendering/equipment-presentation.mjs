      const foF316RenderRestore=[];
      function foF316BeginEquipmentRender(actor,refs,medkits,drone){
        if(foF316RenderRestore.length)foF316RestoreEquipmentRender();
        // Existing local controller bar only; no drone geometry or collision changes.
        const bar=refs?.foF316DroneStatus;
        if(bar&&actor.alive&&actor.classId==='engineer'&&actor.slot===4){
          const available=drone.getRemainingCharges('player')>0;
          foF316RenderRestore.push([bar.scale,'x',bar.scale.x]);
          bar.scale.x*=available?1:.16;
        }
        // Existing friendly healing ring fades near expiration but remains readable.
        for(const kit of medkits){
          const mat=kit.ring?.material;
          if(!mat||kit.team!==actor.team||!Number.isFinite(kit.life))continue;
          const factor=.45+.55*Math.max(0,Math.min(1,kit.life/4));
          if(factor===1)continue;
          foF316RenderRestore.push([mat,'opacity',mat.opacity]);mat.opacity*=factor;
        }
      }
      function foF316RestoreEquipmentRender(){
        for(let i=foF316RenderRestore.length-1;i>=0;i--){
          const [obj,key,value]=foF316RenderRestore[i];obj[key]=value;
        }
        foF316RenderRestore.length=0;
      }

export { foF316BeginEquipmentRender, foF316RestoreEquipmentRender };
