      function createTextureMaps({THREE,renderer,diffCanvas,bumpCanvas,repeatX,repeatY}){
    const maxAniso = (typeof renderer !== 'undefined' && renderer.capabilities)
      ? Math.min(8, renderer.capabilities.getMaxAnisotropy())
      : 4;

    const map = new THREE.CanvasTexture(diffCanvas);
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(repeatX, repeatY);
    map.anisotropy = maxAniso;
    map.needsUpdate = true;

    const bumpMap = new THREE.CanvasTexture(bumpCanvas);
    bumpMap.wrapS = THREE.RepeatWrapping;
    bumpMap.wrapT = THREE.RepeatWrapping;
    bumpMap.repeat.set(repeatX, repeatY);
    bumpMap.anisotropy = maxAniso;
    bumpMap.needsUpdate = true;

    return { map, bumpMap };
      }

export { createTextureMaps };
