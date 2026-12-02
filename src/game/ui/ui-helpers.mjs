      function foG320Write(el,key,value){
        if(el&&el[key]!==value)el[key]=value;
      }
      function foG324Clock(seconds,ceil=false){
        const n=Math.max(0,(ceil?Math.ceil:Math.floor)(Number.isFinite(seconds)?seconds:0));
        return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
      }
export { foG320Write, foG324Clock };
