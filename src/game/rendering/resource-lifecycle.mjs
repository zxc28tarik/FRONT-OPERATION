      // Resource ownership is supplied by the caller; shared resources survive release.
      function createOwnedRenderResourceDisposer({isSharedGeometry=()=>false,isSharedMaterial=()=>false}={}){
        const geometries=new Set(),materials=new Set();
        function release(resource,seen,isShared){
          if(!resource||isShared(resource)||seen.has(resource)||typeof resource.dispose!=='function')return;
          seen.add(resource);
          resource.dispose();
        }
        return {
          geometry:resource=>release(resource,geometries,isSharedGeometry),
          material:resource=>release(resource,materials,isSharedMaterial)
        };
      }

export { createOwnedRenderResourceDisposer };
