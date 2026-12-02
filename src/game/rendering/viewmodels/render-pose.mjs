      function createViewmodelRenderPose({V287_POSES,FO_FACTION_WEAPON_BASE}){
      const FO_MILIS07_DRAW_SET=new Set(['akm','uzi','svd','pkm','tt33','rpg7','molotov']);
      // FO_MILIS10_BEGIN: render-only reload profiles. No timer or ammo changes.
      const FO_MILIS10_RELOAD_VISUAL=Object.freeze({
        akm:Object.freeze({depth:.013,tilt:.16,hand:.012,roll:.052}),
        uzi:Object.freeze({depth:.006,tilt:-.09,hand:.008,roll:-.030}),
        svd:Object.freeze({depth:.011,tilt:.105,hand:.012,roll:.044}),
        pkm:Object.freeze({depth:.005,tilt:.035,hand:.015,roll:.035}),
        tt33:Object.freeze({depth:.003,tilt:.055,hand:0,roll:0})
      });
      // FO_MILIS10_END reload profiles.
      const v287Clamp=x=>Number.isFinite(x)?Math.max(0,Math.min(1,x)):0;
      function v287Ease(x){x=v287Clamp(x);return x*x*(3-2*x);}
      function v287Window(t,a,b,c,d){return v287Ease((t-a)/(b-a))*(1-v287Ease((t-c)/(d-c)));}
      function initV287RenderPose(refs,group,root,id){
        const support=root.children.find(n=>n.userData.v267SupportHand);
        const nodes=[...new Set([group,root,refs.magazineMesh,support,refs.slideMesh,
          refs.boltMesh,...(refs.v287CoverParts||[])].filter(Boolean))];
        refs.v287Pose={id,group,root,support,active:false,sprint:0,
          entries:nodes.map(n=>({node:n,position:n.position.clone(),rotation:n.rotation.clone(),
            restPosition:n.position.clone(),restRotation:n.rotation.clone()}))};
      }
      function restoreV287RenderPose(refs){
        const pose=refs?.v287Pose;if(!pose?.active)return;
        for(const e of pose.entries){e.node.position.copy(e.position);e.node.rotation.copy(e.rotation);}
        pose.active=false;
        pose.group.updateMatrixWorld(true);
      }
      function beginV287RenderPose(refs,actor,dt,flashActive=false){
        const pose=refs?.v287Pose;if(!pose||pose.active)return false;
        const profile=V287_POSES[pose.id]||V287_POSES[FO_FACTION_WEAPON_BASE[pose.id]]||V287_POSES.knife;
        const group=pose.group,root=pose.root;
        if(!actor.alive||!root.visible||!group.visible){pose.sprint=0;return false;}
        const step=Math.max(0,Math.min(.05,Number.isFinite(dt)?dt:0));
        const aiming=!!actor.ads,shooting=flashActive||actor.fireCooldown>0;
        const sprintTarget=actor.sprinting&&!aiming?1:0;
        pose.sprint=aiming||shooting?sprintTarget:pose.sprint+(sprintTarget-pose.sprint)*(1-Math.exp(-step*(sprintTarget?12:17)));
        for(const e of pose.entries){e.position.copy(e.node.position);e.rotation.copy(e.node.rotation);}
        pose.active=true;
        const draw=v287Clamp(actor.switchAnim),easeDraw=v287Ease(draw);
        // V282: the incoming model follows a distinct soft presentation curve;
        // the actual slot switch and previous model disposal remain immediate.
        if(!aiming&&!shooting){
          // FO_MILIS07_BEGIN draw transition: a lowered incoming militia gun
          // rises monotonically instead of appearing at rest, dipping, then
          // returning. Pure render pose; actual slot timing is unchanged.
          const milisDraw=FO_MILIS07_DRAW_SET.has(pose.id);
          if(milisDraw){
            const arrival=.86*easeDraw+.14*draw;
            group.position.y-=profile.draw*.94*arrival;
            group.rotation.x-=profile.tilt*.78*arrival;
            group.rotation.z-=profile.tilt*.15*Math.sin(Math.PI*draw);
            group.position.x+=profile.side*.52*arrival;
          }else{
            const arc=Math.sin(Math.PI*draw);
            group.position.y+=profile.draw*(draw-easeDraw)-profile.draw*.35*arc;
            group.rotation.x+=profile.tilt*(draw-easeDraw)-profile.tilt*.35*arc;
            group.rotation.z-=profile.tilt*.20*arc;
          }
          // FO_MILIS07_END draw transition
          // V286: soften existing sprint orientation at transition boundaries.
          // Preserve the original ADS alignment and all recoil transforms.
          const delta=pose.sprint-sprintTarget;
          group.rotation.x-=.22*delta;group.rotation.y+=.34*delta;
          group.position.y-=.009*profile.heft*pose.sprint;
        }
        const t=actor.reloading?v287Clamp(1-actor.reloadTimer/Math.max(.01,actor.reloadDuration)):0;
        const mag=refs.magazineMesh,rest=refs.magazineRest,support=pose.support;
        const out=v287Window(t,.13,.34,.58,.83),reach=v287Window(t,.05,.25,.67,.93);
        // V283: separate stylized hand and magazine arcs per visual model.
        // V285: pistol profiles use shorter arcs than long guns.
        if(actor.reloading&&mag&&rest){
          mag.position.copy(rest.position);mag.rotation.copy(rest.rotation);
          mag.position.y-=out*profile.drop;mag.position.x-=out*profile.side;
          mag.rotation.z+=out*profile.turn;
          if(support&&refs.supportRest){
            support.position.copy(refs.supportRest.position);support.rotation.copy(refs.supportRest.rotation);
            support.position.y-=reach*profile.hand;
            support.position.x-=reach*profile.side*.8;
            support.rotation.z+=reach*profile.turn*.7;
          }
          // FO_MILIS10: distinct magazine extraction arcs, pure render pose.
          const visual=FO_MILIS10_RELOAD_VISUAL[pose.id];
          if(visual){
            const cant=v287Window(t,.14,.34,.53,.83);
            mag.position.z+=out*visual.depth;
            mag.rotation.x-=cant*visual.tilt;
            if(support&&refs.supportRest){
              support.position.z-=reach*visual.hand;
              support.rotation.x+=reach*visual.roll;
            }
          }
        }else if(actor.reloading&&support&&profile.hand){
          // Existing two-hand utility/launcher model, compact visual shift only.
          support.position.y-=reach*profile.hand;
          support.rotation.z+=reach*profile.turn;
          if(pose.id==='rpg7'){
            support.position.z-=reach*.012;
            support.rotation.x+=reach*.048;
          }
        }
        // FO_MILIS10: settled running grip; ADS and reload remain untouched.
        if(!actor.reloading&&!aiming&&!shooting&&support&&
           FO_MILIS07_DRAW_SET.has(pose.id)){
          const settle=v287Ease(pose.sprint);
          support.position.y-=settle*.006*profile.heft;
          support.rotation.x+=settle*.032;
          support.rotation.z-=settle*.018;
        }
        // V285: use the already existing knife swing phase for a small
        // wrist follow-through. Single-use gear keeps its immediate slot switch.
        if(pose.id==='knife'&&actor.knifeSwingTimer>0){
          const swing=Math.sin(Math.PI*v287Clamp(1-actor.knifeSwingTimer/.24));
          root.rotation.z-=swing*.075;root.position.y-=swing*.009;
        }
        // V284: refine the existing MRAD bolt and Minimi cover as stylized
        // model animation, with no modification of the actual firing state.
        if(refs.boltMesh){
          const bt=actor.boltAnimTimer>0?v287Clamp(1-actor.boltAnimTimer/.52):0;
          const amount=v287Window(bt,0,.23,.51,1);
          const e=pose.entries.find(e=>e.node===refs.boltMesh);
          refs.boltMesh.position.z=e.restPosition.z+amount*.042;
          refs.boltMesh.rotation.z=e.restRotation.z+amount*.52;
        }
        if(refs.v287CoverParts?.length){
          const lift=actor.reloading?v287Window(t,.08,.24,.68,.90):0;
          for(const part of refs.v287CoverParts){
            part.position.y+=lift*.012;
            part.rotation.x-=lift*.13;
          }
        }
        if(refs.slideMesh){
          const e=pose.entries.find(e=>e.node===refs.slideMesh);
          const kick=v287Clamp(actor.slideKick);
          const amount=v287Ease(kick);
          refs.slideMesh.position.z=e.restPosition.z+amount*(pose.id==='glock18c'?.029:.032);
        }
        return true;
      }

      return { initV287RenderPose, restoreV287RenderPose, beginV287RenderPose };
      }

export { createViewmodelRenderPose };
