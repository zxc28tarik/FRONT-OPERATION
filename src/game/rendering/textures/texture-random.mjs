      function createTextureRandom(type){
    // Deterministic seed per texture type so surfaces are consistent & reproducible
    let seed = 2166136261;
    for (let i = 0; i < type.length; i++) {
      seed ^= type.charCodeAt(i);
      seed = Math.imul(seed, 16777619);
    }
    const rand = () => {
      seed = (seed + 0x6D2B79F5) >>> 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    return rand;
      }

    const textureHash2D = (ix, iy, sOff = 0) => {
      let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(sOff, 1442695041);
      n = (n ^ (n >>> 13)) >>> 0;
      n = Math.imul(n, 1274126177) >>> 0;
      return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
    };

      // Legacy surface-finishing stream; deliberately separate from texture noise.
      function createSurfaceRandom(seed){
        return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
      }

export { createTextureRandom, textureHash2D, createSurfaceRandom };
