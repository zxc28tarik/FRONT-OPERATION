      function createCharacterAnimationPresentation({botVisualStance,botVisualCrouchV292}){
      function botVisualFootPlants(previous,phase,speed,forward,side,crouch,turnRate,dt,role){
        const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,Number.isFinite(v)?v:0));
        const t=clamp(dt,0,.10),move=clamp(speed/1.2),c=clamp(crouch);
        const a=Math.sin(phase),leftContact=clamp((a+.10)/.60),rightContact=clamp((-a+.10)/.60);
        const stopped=1-move;
        const turn=clamp(turnRate/4.5,-1,1),strafe=clamp(side,-1,1);
        const load=role==='heavy'?.82:role==='sniper'?.90:1;
        const leftTarget=clamp(.86*stopped+move*(.18+.82*leftContact));
        const rightTarget=clamp(.86*stopped+move*(.18+.82*rightContact));
        const oldL=Number.isFinite(previous?.left)?previous.left:leftTarget;
        const oldR=Number.isFinite(previous?.right)?previous.right:rightTarget;
        const filter=1-Math.exp(-t*17);
        const left=clamp(oldL+(leftTarget-oldL)*filter),right=clamp(oldR+(rightTarget-oldR)*filter);
        const turnMove=turn*(.45+.55*move);
        const bankTarget=clamp((-strafe*.020*move-turnMove*.017)*load*(1-c*.60),-.040,.040);
        const forwardTarget=clamp(move*Math.max(0,forward)*.016*load*(1-c*.70),0,.020);
        const oldBank=Number.isFinite(previous?.bank)?previous.bank:0;
        const oldLean=Number.isFinite(previous?.lean)?previous.lean:0;
        const slow=1-Math.exp(-t*10);
        return {left,right,bank:oldBank+(bankTarget-oldBank)*slow,
          lean:oldLean+(forwardTarget-oldLean)*slow,turn,move};
      }
      // V189–V195: visual-only contact fitting and direction/stance smoothing.
      function botVisualLegContact(hip,knee,rootOffset,floorDelta,weight){
        const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
        const a=.37,b=.36;
        const w=clamp(Number.isFinite(weight)?weight:0,0,1);
        if(!w)return {hip,knee,foot:0};
        const z=-a*Math.sin(hip)-b*Math.sin(hip+knee);
        const y=clamp(-.73+(Number.isFinite(rootOffset)?rootOffset:0)+(Number.isFinite(floorDelta)?floorDelta:0),-.73,-.39);
        const reach=clamp(Math.hypot(y,z),.43,.729);
        const k=Math.acos(clamp((reach*reach-a*a-b*b)/(2*a*b),-1,1));
        const h=Math.atan2(-z,-y)-Math.atan2(b*Math.sin(k),a+b*Math.cos(k));
        const nextHip=hip+(clamp(h,-1.15,1.05)-hip)*w;
        const nextKnee=knee+(clamp(k,0,1.85)-knee)*w;
        return {hip:nextHip,knee:nextKnee,foot:clamp(-(nextHip+nextKnee),-.48,.48)*w};
      }
      function botVisualDirection(previous,forward,side,dt){
        const a=1-Math.exp(-Math.max(0,Math.min(.12,dt||0))*14);
        const f=Number.isFinite(previous?.forward)?previous.forward:forward;
        const s=Number.isFinite(previous?.side)?previous.side:side;
        return {forward:f+(forward-f)*a,side:s+(side-s)*a};
      }
      function botVisualCombatPose(muzzleTimer,reloadLeft,reloadDuration,role){
        const phase=reloadDuration>0?Math.max(0,Math.min(1,1-reloadLeft/reloadDuration)):0;
        const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
        // V254: hands acquire the magazine, hold it briefly, then seat it.
        // All timing is derived from the existing reload counter; ammo and
        // fire mechanics remain unchanged.
        const pickup=smooth((phase-.09)/.18);
        const returnSeat=smooth((.87-phase)/.17);
        const reload=reloadDuration>0?smooth(phase/.15)*smooth((1-phase)/.18):0;
        const swap=reloadDuration>0?pickup*returnSeat:0;
        const scale=role==='sniper'?1:role==='heavy'?.72:.52;
        const kick=Math.max(0,Math.min(1,(muzzleTimer||0)/.055))*scale;
        return {kick,reload,swap};
      }
      function botVisualFall(progress,side,role='assault',crouch=0){
        // V254: preserve the actual death-start pose; the recovery animation
        // bends the trailing knee later and separates the two leg weights.
        const t=Math.max(0,Math.min(1,Number.isFinite(progress)?progress:0));
        const ease=t*t*(3-2*t),rollSide=side<0?-1:1;
        const heavy=role==='heavy',c=Math.max(0,Math.min(1,crouch||0));
        const base=Math.sin(t*Math.PI)*(heavy?.58:.72);
        const crouchShift=c*.12*Math.sin(t*Math.PI);
        const kneeLeft=base*(rollSide<0?1:.62)+crouchShift;
        const kneeRight=base*(rollSide>0?1:.62)+crouchShift;
        return {pitch:ease*Math.PI*(heavy?.43:.48),roll:ease*rollSide*(heavy?.24:.31),
          drop:ease*(heavy?.43:.45),knee:base,head:Math.sin(t*Math.PI)*.28,
          leftHip:-kneeLeft*.30,rightHip:-kneeRight*.24,
          leftKnee:kneeLeft,rightKnee:kneeRight,
          leftFoot:-.12*ease,rightFoot:.13*ease};
      }
      // FO_AI_VISUAL05_FINAL_BEGIN — visual pose refinement only
      function foVisual05Stance(role,phase,speed,crouch,turnRate,quiet){
        const s=botVisualStance(role,phase,speed,crouch,turnRate,quiet);
        const clamp=x=>Math.max(0,Math.min(1,x));
        const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
        const c=clamp(crouch||0),move=smooth(speed/.85),turn=Math.max(-1,Math.min(1,turnRate/4));
        const planted=(1-move)*(1-.65*c);
        const weight=role==='heavy'?.82:role==='sniper'?.92:1;
        const step=smooth(Math.abs(turn))*planted*.20*weight;
        s.turnLeft=step*(turn<0?1:.25);
        s.turnRight=step*(turn>0?1:.25);
        s.stanceWidth*=1+.14*c;
        s.breath*=1-.60*c;
        return s;
      }
      function foVisual05Crouch(crouch,speed,role){
        const p=botVisualCrouchV292(crouch,speed,role);
        const c=Math.max(0,Math.min(1,Number.isFinite(crouch)?crouch:0));
        // Flex the hips in opposition to knee flex; preserve full crouch height.
        const blend=c*c*(3-2*c);
        const weight=role==='heavy'?.88:role==='sniper'?.94:1;
        return {flex:p.flex,spread:p.spread+.012*blend*weight,hip:-.085*blend*weight};
      }
      function foVisual05Carry(previous,target,dt,quiet){
        if(!quiet)return 0; // never delay combat-ready pose
        const a=Math.max(0,Math.min(1,Number.isFinite(previous)?previous:0));
        const b=Math.max(0,Math.min(1,Number.isFinite(target)?target:0));
        return a+(b-a)*(1-Math.exp(-Math.max(0,Math.min(.12,dt||0))*(b<a?15:7)));
      }
      function foVisual05Fall(progress,side,role,crouch){
        const t=Math.max(0,Math.min(1,Number.isFinite(progress)?progress:0));
        const f=botVisualFall(t,side,role,crouch);
        // Preserve start/end world displacement; flex and settle with separate envelopes.
        const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
        const settle=smooth((t-.15)/.85);
        const peak=smooth(t/.36)*(1-smooth((t-.46)/.54));
        const old=Math.sin(t*Math.PI);
        const scale=old>1e-8?peak/old:0;
        f.leftKnee*=scale;f.rightKnee*=scale;f.leftHip*=scale;f.rightHip*=scale;f.knee*=scale;
        f.head=.25*peak;
        f.leftFoot=-.12*settle;f.rightFoot=.13*settle;
        return f;
      }
      // FO_AI_VISUAL05_FINAL_END
      return { botVisualFootPlants, botVisualLegContact, botVisualDirection, botVisualCombatPose, botVisualFall, foVisual05Stance, foVisual05Crouch, foVisual05Carry, foVisual05Fall };
      }

export { createCharacterAnimationPresentation };
