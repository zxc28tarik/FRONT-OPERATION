      function createFrameTimingService({matchElapsed,frameBudget}) {
        if(typeof matchElapsed!=='function'||typeof frameBudget!=='function')
          throw new TypeError('Frame timing dependencies must be functions');
        function prepare({rawDt,hidden,visibilityChanged,started,ended,paused,debt}) {
          const elapsed=matchElapsed(rawDt,hidden,visibilityChanged);
          const active=started&&!ended&&!paused&&!hidden&&!visibilityChanged;
          const budget=active?frameBudget(elapsed,debt):frameBudget(0,0);
          return {elapsed,active,budget,renderDt:Math.min(.05,elapsed)};
        }
        return Object.freeze({prepare});
      }

      function createFrameClock({now,prepare,initialTime}) {
        if(typeof now!=='function'||typeof prepare!=='function')
          throw new TypeError('Frame clock dependencies must be functions');
        let lastFrameTime=initialTime,foTimeDebt=0,foClockVisibilityChanged=false,hudSyncTimer=0;
        function beginFrame(timestamp,{hidden,started,ended,paused}) {
          const rawDt=(timestamp-lastFrameTime)/1000;
          lastFrameTime=timestamp;
          const result=prepare({rawDt,hidden,visibilityChanged:foClockVisibilityChanged,
            started,ended,paused,debt:foTimeDebt});
          foClockVisibilityChanged=false;
          foTimeDebt=result.budget.debt;
          return {...result,rawDt};
        }
        function markVisibilityChanged(){foClockVisibilityChanged=true;}
        function clearDebt(){foTimeDebt=0;}
        function resetTimestamp(){lastFrameTime=now();}
        function resetTiming(){clearDebt();resetTimestamp();}
        function advanceHud(dt){hudSyncTimer+=dt;}
        function consumeHudSync(){
          if(hudSyncTimer>=.12){hudSyncTimer%=.12;return true;}
          return false;
        }
        return Object.freeze({beginFrame,markVisibilityChanged,clearDebt,resetTimestamp,resetTiming,advanceHud,consumeHudSync});
      }

export { createFrameTimingService, createFrameClock };
