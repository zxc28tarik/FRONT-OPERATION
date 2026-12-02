      function createMenuState() {
        let selectedClass='assault',paused=false,scoreboardReturnToPause=false,mapSwitchPending=false,suppressUnlockPauseUntil=0;
        return Object.freeze({
          get selectedClass(){return selectedClass;},set selectedClass(value){selectedClass=value;},
          get paused(){return paused;},set paused(value){paused=value;},
          get scoreboardReturnToPause(){return scoreboardReturnToPause;},set scoreboardReturnToPause(value){scoreboardReturnToPause=value;},
          get mapSwitchPending(){return mapSwitchPending;},set mapSwitchPending(value){mapSwitchPending=value;},
          get suppressUnlockPauseUntil(){return suppressUnlockPauseUntil;},set suppressUnlockPauseUntil(value){suppressUnlockPauseUntil=value;}
        });
      }

export { createMenuState };
