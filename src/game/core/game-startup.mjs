      function initializeGame({scene,buildMarienCQCMap,validateGroundNavEdges,FO_MAPS,captureFoMap,refreshFoModeUi,droneSystem,initPlayerLoadout,initBots,updateHUD,renderRadar,foFrameClock,scheduleFrame}){
        const foMapBefore=new Set(scene.children);
        buildMarienCQCMap();
        validateGroundNavEdges();
        FO_MAPS.deathmatch=captureFoMap(foMapBefore);
        refreshFoModeUi();
        droneSystem.grantLifeCharge('player');
        initPlayerLoadout('assault');
        initBots();
        updateHUD();
        renderRadar();
        foFrameClock.resetTimestamp();
        scheduleFrame();
      }

      // The new-round HUD is reset in one place, independent of menu selection.
      function resetNewMatchHud(document){
        document.getElementById('score-blue').textContent = '0';
        document.getElementById('score-red').textContent = '0';
        document.getElementById('match-result-badge').classList.add('hidden');
        document.getElementById('killfeed').innerHTML = '';
        document.getElementById('low-hp-warning').classList.add('hidden');
      }

export { initializeGame, resetNewMatchHud };
