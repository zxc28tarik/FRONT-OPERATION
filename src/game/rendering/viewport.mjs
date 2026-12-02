      function resizeViewport(window,camera,renderer,currentViewmodelMesh,foMilis07ApplyPortraitFit){
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        // FO_MILIS07: recompute the art-only offset on portrait rotation.
        if(currentViewmodelMesh?.userData?.foMilisModelId)
          foMilis07ApplyPortraitFit(
            currentViewmodelMesh,currentViewmodelMesh.userData.foMilisModelId);
      }

export { resizeViewport };
