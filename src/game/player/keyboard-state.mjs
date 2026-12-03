      function createKeyboardState(){
        const keys={};
        function clear(){
          Object.keys(keys).forEach(key=>{keys[key]=false;});
        }
        return Object.freeze({get keys(){return keys;},clear});
      }

export { createKeyboardState };
