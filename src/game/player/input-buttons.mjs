      function createInputButtonState(){
        let left=false,right=false;
        return Object.freeze({
          get left(){return left;},set left(value){left=value;},
          get right(){return right;},set right(value){right=value;}
        });
      }

export { createInputButtonState };
