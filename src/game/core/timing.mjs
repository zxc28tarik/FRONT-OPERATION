      function foMatchElapsed(rawDt,hidden,visibilityChanged){
       return hidden||visibilityChanged?0:Number.isFinite(rawDt)&&rawDt>=0?rawDt:0;
      }

      function foFrameBudget(elapsed,debt){
       const total=Math.max(0,Number.isFinite(elapsed)?elapsed:0)+Math.max(0,Number.isFinite(debt)?debt:0);
       const span=Math.min(total,.5),count=Math.ceil(span/.05-1e-10);
       return {count,dt:count>0?span/count:0,debt:Math.max(0,total-span)};
      }

export { foMatchElapsed, foFrameBudget };
