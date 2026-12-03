import { createOwnedRenderResourceDisposer } from '../resource-lifecycle.mjs';
      function foReleaseEquipment(entity,scene){
       if(!entity||!entity.mesh||entity.foReleased)return;
       entity.foReleased=true;
       const root=entity.mesh,geometries=new Set();
       const collect=n=>{if(n.geometry)geometries.add(n.geometry);};
       if(typeof root.traverse==='function')root.traverse(collect);else collect(root);
       scene.remove(root);
       const dispose=createOwnedRenderResourceDisposer({isSharedGeometry:geo=>!!geo.foH332Shared});
       for(const geo of geometries)dispose.geometry(geo);
       for(const mat of new Set(entity.ownedMaterials||[]))dispose.material(mat);
      }

export { foReleaseEquipment };
