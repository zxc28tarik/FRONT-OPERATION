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
export { foG320Write, foG324Clock, formatClockParts };
