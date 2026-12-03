      function createMatchState(MATCH_DURATION_SEC){
        return {
          started: false,
          ended: false,
          mode: 'deathmatch',
          scoreBlue: 0,
          scoreRed: 0,
          timeRemaining: MATCH_DURATION_SEC,
          killStreak: 0
        };
      }

      function isNewMatchRequested(state,menuState){
        return menuState.mapSwitchPending||state.ended||!state.started;
      }

      function prepareNewMatchState(state,mode,duration){
        state.ended=false;
        state.scoreBlue=0;
        state.scoreRed=0;
        state.mode=mode;
        state.timeRemaining=duration;
      }

      function resetMatchPersonalCounters(state,actor){
        state.killStreak=0;
        actor.kills=0;
        actor.deaths=0;
      }

export { createMatchState, isNewMatchRequested, prepareNewMatchState, resetMatchPersonalCounters };
