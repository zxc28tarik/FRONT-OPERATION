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

export { createFrameTimingService };
