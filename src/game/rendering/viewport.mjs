import { rendererViewportAspect, resizeRendererSurface } from './scene-setup.mjs';
      function resizeViewport(window,camera,renderer,currentViewmodelMesh,foMilis07ApplyPortraitFit){
        camera.aspect = rendererViewportAspect(window);
        camera.updateProjectionMatrix();
        resizeRendererSurface(renderer,window);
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
