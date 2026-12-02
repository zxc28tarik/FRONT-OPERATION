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

export { createMatchState };
