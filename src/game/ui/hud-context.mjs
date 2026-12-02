import { foG320Write } from './ui-helpers.mjs';
      function foSyncClassAvailability(state,doc){
        const available=state.mode==='deathmatch';
        const shortcut=doc.getElementById('fo-class-shortcut'),touch=doc.getElementById('btn-touch-class');
        if(shortcut)shortcut.classList.toggle('hidden',!available);
        if(touch){touch.classList.toggle('hidden',!available);touch.disabled=!available;}
      }
      function foMedkitUiContext(actor,kits,reachable){
        if(!actor.alive||actor.hp>30||!actor.pos)return '';
        let nearby=false;
        for(const kit of kits){
          if(kit.team!==actor.team||kit.life<=0)continue;
          if(Math.hypot(actor.pos.x-kit.pos.x,actor.pos.z-kit.pos.z)>2.5)continue;
          nearby=true;if(reachable(kit.pos,actor.pos))return 'TEDAVİ ALANINDASIN';
        }
        return nearby?'TEDAVİ İÇİN ENGELİ / KAT FARKINI AŞ':'';
      }
      function foCriticalHealthText(actor,slots,weapons,medkitContext=''){
        if(!actor.alive||actor.hp>30)return '';
        const id=slots?.[4],kit=id&&weapons[id];
        const canHeal=kit?.category==='medkit'&&actor.ammoState?.[id]?.mag>0;
        return 'KRİTİK CAN!'+(medkitContext?' · '+medkitContext:canHeal?' · MEDKIT HAZIR':'');
      }
      function foSyncHudPriority(state,team,doc){
        const board=doc.getElementById('fo-live-scoreboard');
        const objective=state.mode==='bomb'||state.mode==='rescue';
        if(board)board.dataset.objective=objective?'1':'0';
        const rule=doc.getElementById('fo-score-rule');
        if(rule)foG320Write(rule,'textContent',objective?(state.mode==='bomb'?'BOMBA · TEK CAN':'ESİR · TEK CAN'):'HEDEF: 50');
        for(const [id,label] of [['blue','ASKER'],['red','MİLİS']]){
          const el=doc.getElementById('fo-live-team-'+id);
          if(el){
            foG320Write(el,'textContent',label+(team===id?' · BİZ':''));
            foG320Write(el,'title',team===id?'Senin takımın':'Rakip takım');
          }
          const score=doc.getElementById('score-'+id);
          if(score)foG320Write(score,'title',objective?'Eleme sayısı · görev sonucunu belirlemez':'Eleme sayısı');
        }
      }
export { foSyncClassAvailability, foMedkitUiContext, foCriticalHealthText, foSyncHudPriority };
