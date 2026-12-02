      function createInputButtonState(){
        let left=false,right=false;
        function clear(){left=false;right=false;}
        return Object.freeze({
          clear,
          get left(){return left;},set left(value){left=value;},
          get right(){return right;},set right(value){right=value;}
        });
      }

export { createInputButtonState };
