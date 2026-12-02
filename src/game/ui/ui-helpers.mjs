      function foG320Write(el,key,value){
        if(el&&el[key]!==value)el[key]=value;
      }
      function formatClockParts(minutes,seconds){
        return String(minutes).padStart(2,'0')+':'+String(seconds).padStart(2,'0');
      }
      function foG324Clock(seconds,ceil=false){
        const n=Math.max(0,(ceil?Math.ceil:Math.floor)(Number.isFinite(seconds)?seconds:0));
        return formatClockParts(Math.floor(n/60),n%60);
      }
      function foSyncSpectatorView(doc,spectator,watching,defaultHint){
        const hud=doc.getElementById('hud'),hint=doc.getElementById('fo-spectator-hud')?.lastElementChild;
        if(hud){
          const panels=[hud.querySelector('.fo-status-panel'),doc.getElementById('slot-bar'),hud.querySelector('.fo-ammo-panel')];
          // Both objective modes use the same ownership token and restore rule.
          for(const el of panels)if(el){
            if(watching&&el.dataset.foG320Hidden!=='1'){el.dataset.foG320Hidden='1';el.dataset.foG320Prior=el.style.visibility;el.style.visibility='hidden';}
            else if(!watching&&el.dataset.foG320Hidden==='1'){el.style.visibility=el.dataset.foG320Prior||'';delete el.dataset.foG320Hidden;delete el.dataset.foG320Prior;}
          }
        }
        if(hint&&watching){
          const text=spectator.mode==='free'?'[C] Takım takibi · WASD / Space / Ctrl · Shift: hızlı':'[C] Serbest kamera · [Sol/Sağ tık] Önceki / sonraki';
          foG320Write(hint,'textContent',text);hint.dataset.foG320Hint='1';
        }else if(hint?.dataset.foG320Hint==='1'){
          hint.textContent=defaultHint;delete hint.dataset.foG320Hint;
        }
      }
      function foWriteMatchScoreSummary(doc,state,prefix){
        doc.getElementById(prefix+'-blue-score').textContent=state.scoreBlue;
        doc.getElementById(prefix+'-red-score').textContent=state.scoreRed;
        doc.getElementById(prefix+'-timer').textContent=doc.getElementById('match-timer').textContent;
      }
export { foG320Write, foG324Clock, formatClockParts, foSyncSpectatorView, foWriteMatchScoreSummary };
