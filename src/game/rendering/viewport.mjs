      function resizeViewport(window,camera,renderer,currentViewmodelMesh,foMilis07ApplyPortraitFit){
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        // FO_MILIS07: recompute the art-only offset on portrait rotation.
        if(currentViewmodelMesh?.userData?.foMilisModelId)
          foMilis07ApplyPortraitFit(
            currentViewmodelMesh,currentViewmodelMesh.userData.foMilisModelId);
      }

      function bindViewportResize({window,camera,renderer,getCurrentViewmodel,applyPortraitFit}){
        window.addEventListener('resize',()=>{
          resizeViewport(window,camera,renderer,getCurrentViewmodel(),applyPortraitFit);
        });
      }

export { resizeViewport, bindViewportResize };
