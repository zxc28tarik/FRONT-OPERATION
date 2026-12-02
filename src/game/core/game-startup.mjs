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

export { initializeGame };
