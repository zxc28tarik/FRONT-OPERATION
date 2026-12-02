      function createViewmodelDisposer(getSharedMaterials){
      function disposeViewmodel(group) {
        if (!group) return;
        const {WEAPON_MATS,V259_DETAIL_MATERIALS,foMilis11MetalCache}=getSharedMaterials();
        const sharedSet = new Set([...Object.values(WEAPON_MATS),...V259_DETAIL_MATERIALS.values()]);
        // FO_MILIS16: cached art materials are not owned by an individual model.
        for(const finishes of foMilis11MetalCache.values())
          for(const material of finishes)sharedSet.add(material);
        // V268: release each unique per-viewmodel resource only once.
        const disposedGeometries=new Set(),disposedMaterials=new Set();
        group.traverse((obj) => {
          if (obj.geometry && !disposedGeometries.has(obj.geometry) && typeof obj.geometry.dispose === 'function') {
            disposedGeometries.add(obj.geometry);obj.geometry.dispose();
          }
          if (obj.material) {
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            mats.forEach((m) => {
              if (m && !sharedSet.has(m) && !disposedMaterials.has(m) && typeof m.dispose === 'function') {
                disposedMaterials.add(m);m.dispose();
              }
            });
          }
        });
      }

      return disposeViewmodel;
      }

export { createViewmodelDisposer };
