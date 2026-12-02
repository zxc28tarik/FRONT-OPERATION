      function foReleaseEquipment(entity,scene){
       if(!entity||!entity.mesh||entity.foReleased)return;
       entity.foReleased=true;
       const root=entity.mesh,geometries=new Set();
       const collect=n=>{if(n.geometry)geometries.add(n.geometry);};
       if(typeof root.traverse==='function')root.traverse(collect);else collect(root);
       scene.remove(root);
       for(const geo of geometries)if(!geo.foH332Shared&&typeof geo.dispose==='function')geo.dispose();
       for(const mat of new Set(entity.ownedMaterials||[]))if(typeof mat?.dispose==='function')mat.dispose();
      }

export { foReleaseEquipment };
