import { foG320Write } from './ui-helpers.mjs';
      function foRenderHealthMeter(doc,actor){
        doc.getElementById('hp-value').textContent = actor.hp;
        const hpBar = doc.getElementById('hp-bar');
        hpBar.style.width = `${Math.max(0, (actor.hp / actor.maxHp) * 100)}%`;
        hpBar.className = actor.hp <= 30
          ? 'h-full bg-gradient-to-r from-rose-600 to-red-400 transition-all duration-100'
          : 'h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-100';
      }

      function foRenderStaminaMeter(doc,actor){
        const spPct = Math.round((actor.sp / actor.maxSp) * 100);
        doc.getElementById('sp-value').textContent = `${spPct}%`;
        doc.getElementById('sp-bar').style.width = `${spPct}%`;
      }

      function foRenderOptionalStatus(el,text){
        el.classList.toggle('hidden',!text);
        if(text)foG320Write(el,'textContent',text);
      }

export { foRenderHealthMeter, foRenderStaminaMeter, foRenderOptionalStatus };
