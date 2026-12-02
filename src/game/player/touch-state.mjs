      function createTouchState(){
        const touchMoveVec={x:0,y:0};
        let touchDroneAlt=0,moveTouchId=null,lookTouchId=null,lastLookTouchX=0,lastLookTouchY=0,fireTouchId=null,upTouchId=null,downTouchId=null,objectiveTouchId=null;
        return Object.freeze({
          get touchMoveVec(){return touchMoveVec;},
          get touchDroneAlt(){return touchDroneAlt;},set touchDroneAlt(value){touchDroneAlt=value;},
          get moveTouchId(){return moveTouchId;},set moveTouchId(value){moveTouchId=value;},
          get lookTouchId(){return lookTouchId;},set lookTouchId(value){lookTouchId=value;},
          get lastLookTouchX(){return lastLookTouchX;},set lastLookTouchX(value){lastLookTouchX=value;},
          get lastLookTouchY(){return lastLookTouchY;},set lastLookTouchY(value){lastLookTouchY=value;},
          get fireTouchId(){return fireTouchId;},set fireTouchId(value){fireTouchId=value;},
          get upTouchId(){return upTouchId;},set upTouchId(value){upTouchId=value;},
          get downTouchId(){return downTouchId;},set downTouchId(value){downTouchId=value;},
          get objectiveTouchId(){return objectiveTouchId;},set objectiveTouchId(value){objectiveTouchId=value;}
        });
      }

export { createTouchState };
