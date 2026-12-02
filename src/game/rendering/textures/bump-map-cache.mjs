      function createBumpMapCache(){
      const foE311Bumps=new Map();
      function foE311ShareBumps(entries){
        for(const [key,set] of entries){
          const t=set.bumpMap,known=foE311Bumps.get(key);
          if(!known){foE311Bumps.set(key,t);continue;}
          if(t===known)continue;
          // Same deterministic factory type, dimensions, repeat and sampler.
          if(t.image.width!==known.image.width||t.image.height!==known.image.height||
            t.repeat.x!==known.repeat.x||t.repeat.y!==known.repeat.y||
            t.wrapS!==known.wrapS||t.wrapT!==known.wrapT||t.anisotropy!==known.anisotropy)
            throw Error('Shared map relief mismatch '+key);
          set.bumpMap=known;t.dispose();
        }
      }
      return { foE311ShareBumps };
      }

export { createBumpMapCache };
