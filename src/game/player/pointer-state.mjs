      function createPointerDragState(){
        let active=false,x=0,y=0;
        return Object.freeze({
          get active(){return active;},set active(value){active=value;},
          get x(){return x;},set x(value){x=value;},
          get y(){return y;},set y(value){y=value;}
        });
      }

export { createPointerDragState };
