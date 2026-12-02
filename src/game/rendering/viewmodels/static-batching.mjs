      function createStaticBatcher(THREE){
      function foMilis06BatchStatic(root,refs){
        const protectedMeshes=new Set([
          refs.magazineMesh,refs.slideMesh,refs.boltMesh,...(refs.v287CoverParts||[])
        ].filter(Boolean));
        let mergedSources=0,outputMeshes=0,trianglesBefore=0,trianglesAfter=0;
        const countMeshes=()=>{
          let count=0;
          root.traverse(n=>{if(n.isMesh)count++;});
          return count;
        };
        const meshBefore=countMeshes();
        // Parent groups are already animated; each rigid hand group is batched
        // independently so its draw/sprint/reload animations remain intact.
        const parents=[root,...root.children.filter(n=>n.isGroup&&
          (n.userData.foMilis05Hand||n.userData.v267SupportHand))];
        for(const parent of parents){
          const buckets=new Map();
          for(const mesh of parent.children){
            if(!mesh.isMesh||mesh.children.length||mesh.name||
               Object.keys(mesh.userData||{}).length||protectedMeshes.has(mesh)||
               mesh.isSkinnedMesh||!mesh.visible||mesh.renderOrder||
               Array.isArray(mesh.material)||!mesh.material||
               mesh.material.transparent||mesh.material.opacity!==1||
               !mesh.material.depthWrite||mesh.material.alphaTest>0)continue;
            const g=mesh.geometry;
            if(!g?.attributes?.position||!g.attributes.normal||!g.attributes.uv||
               g.attributes.position.itemSize!==3||
               g.attributes.normal.itemSize!==3||
               g.attributes.uv.itemSize!==2||g.morphAttributes?.position?.length)continue;
            if(!buckets.has(mesh.material))buckets.set(mesh.material,[]);
            buckets.get(mesh.material).push(mesh);
          }
          for(const [material,sources] of buckets){
            if(sources.length<2)continue;
            const pieces=[];
            let vertexCount=0,groupTriangles=0;
            for(const source of sources){
              source.updateMatrix();
              const geometry=source.geometry.index
                ? source.geometry.toNonIndexed() : source.geometry.clone();
              geometry.applyMatrix4(source.matrix);
              const count=geometry.attributes.position.count;
              // Reject exotic geometry rather than silently corrupting its UVs.
              if(geometry.attributes.normal.count!==count||
                 geometry.attributes.uv.count!==count||count%3){
                geometry.dispose();continue;
              }
              pieces.push({source,geometry,count});
              vertexCount+=count;groupTriangles+=count/3;
            }
            if(pieces.length<2){
              for(const p of pieces)p.geometry.dispose();
              continue;
            }
            const position=new Float32Array(vertexCount*3);
            const normal=new Float32Array(vertexCount*3);
            const uv=new Float32Array(vertexCount*2);
            let offset=0;
            for(const p of pieces){
              const g=p.geometry;
              position.set(g.attributes.position.array,offset*3);
              normal.set(g.attributes.normal.array,offset*3);
              uv.set(g.attributes.uv.array,offset*2);
              offset+=p.count;
            }
            const geometry=new THREE.BufferGeometry();
            geometry.setAttribute('position',new THREE.BufferAttribute(position,3));
            geometry.setAttribute('normal',new THREE.BufferAttribute(normal,3));
            geometry.setAttribute('uv',new THREE.BufferAttribute(uv,2));
            geometry.computeBoundingBox();geometry.computeBoundingSphere();
            const batched=new THREE.Mesh(geometry,material);
            batched.name='FO_MILIS06_static_batch';
            // Transparent art, movable references and named optic pieces were
            // explicitly excluded. Geometry is now local to the same parent.
            parent.add(batched);
            for(const p of pieces){
              parent.remove(p.source);
              p.source.geometry.dispose();
              p.geometry.dispose();
            }
            mergedSources+=pieces.length;
            outputMeshes++;
            trianglesBefore+=groupTriangles;
            trianglesAfter+=geometry.attributes.position.count/3;
          }
        }
        root.userData.foMilis06Batch={
          meshBefore,meshAfter:countMeshes(),
          mergedSources,outputMeshes,
          savedDrawCalls:mergedSources-outputMeshes,
          trianglesPreserved:trianglesBefore===trianglesAfter,
          refsIntact:protectedMeshes.size===0||[...protectedMeshes].every(m=>!!m.parent)
        };
        return root.userData.foMilis06Batch;
      }
      // FO_MILIS06_END static viewmodel batching.

      return foMilis06BatchStatic;
      }

export { createStaticBatcher };
