import { createOwnedRenderResourceDisposer } from '../resource-lifecycle.mjs';
      function createViewmodelDisposer(getSharedMaterials){
      function disposeViewmodel(group) {
        if (!group) return;
        const {WEAPON_MATS,V259_DETAIL_MATERIALS,foMilis11MetalCache}=getSharedMaterials();
        const sharedSet = new Set([...Object.values(WEAPON_MATS),...V259_DETAIL_MATERIALS.values()]);
        // FO_MILIS16: cached art materials are not owned by an individual model.
        for(const finishes of foMilis11MetalCache.values())
          for(const material of finishes)sharedSet.add(material);
        // V268: release each unique per-viewmodel resource only once.
        const dispose=createOwnedRenderResourceDisposer({isSharedMaterial:m=>sharedSet.has(m)});
        group.traverse((obj) => {
          dispose.geometry(obj.geometry);
          if (obj.material) {
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            mats.forEach(dispose.material);
          }
        });
      }

      return disposeViewmodel;
      }

export { createViewmodelDisposer };
