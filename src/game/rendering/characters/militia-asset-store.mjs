import { foVisual03RoundedPoint, foVisual04FrontDepth, foVisual04FitMark } from './face-fitting.mjs';
      function createMilitiaAssetStore({THREE,foVisual01WoodSurface}){
      let FO_MILIS02_ASSETS=null;
      function foMilis02Assets(){
        if(FO_MILIS02_ASSETS)return FO_MILIS02_ASSETS;
        // FO_MILIS03: shared fine fabric weave replaces lost textile surfaces.
        // Three tiny maps are created once, reused by all outfits/classes.
        const makeWeave=(kind)=>{
          const N=64,data=new Uint8Array(N*N*4);
          for(let y=0;y<N;y++)for(let x=0;x<N;x++){
            const i=(y*N+x)*4;
            const noise=((x*31+y*17+x*y*7)&15)-7;
            const thread=(x%4===0?3:0)-(y%4===0?2:0);
            const shade=kind==='bump'?125+thread*4+noise*2:
              kind==='rough'?233+Math.abs(noise)+thread:237+thread+noise;
            const value=Math.max(0,Math.min(255,Math.round(shade)));
            data[i]=data[i+1]=data[i+2]=value;data[i+3]=255;
          }
          const tex=new THREE.DataTexture(data,N,N,THREE.RGBAFormat);
          tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
          tex.repeat.set(3,3);
          tex.minFilter=THREE.LinearMipmapLinearFilter;
          tex.magFilter=THREE.LinearFilter;
          tex.generateMipmaps=true;
          tex.needsUpdate=true;
          return tex;
        };
        const weave={map:makeWeave('cloth'),bump:makeWeave('bump'),rough:makeWeave('rough')};
        const mat=color=>{
          const m=new THREE.MeshStandardMaterial({color,roughness:.94,metalness:0,
            map:weave.map,bumpMap:weave.bump,roughnessMap:weave.rough,bumpScale:.007});
          m.name='FO_MILIS03_FABRIC';return m;
        };
        const plain=color=>new THREE.MeshStandardMaterial({color,roughness:.94,metalness:0});
        const box=new THREE.BoxGeometry(1,1,1),
          sphere=new THREE.SphereGeometry(1,10,8),
          beanie=new THREE.SphereGeometry(1,14,9,0,Math.PI*2,0,Math.PI*.56),
          ring=new THREE.CylinderGeometry(1,1,1,12);
        const softPocket=new THREE.BoxGeometry(1,1,1,2,2,2);
        const pp=softPocket.getAttribute('position'),pn=softPocket.getAttribute('normal');
        for(let i=0;i<pp.count;i++){
          const q=foVisual03RoundedPoint(pp.getX(i),pp.getY(i),pp.getZ(i));
          pp.setXYZ(i,q.x,q.y,q.z);pn.setXYZ(i,q.nx,q.ny,q.nz);
        }
        pp.needsUpdate=pn.needsUpdate=true;softPocket.computeBoundingSphere();
        // Merge static accessory shapes once, not once per bot. One mesh per material
        // and group keeps the shared geometry/draw-call budget bounded.
        const piece=(geo,x,y,z,sx,sy,sz,rz=0)=>({geo,x,y,z,sx,sy,sz,rz});
        function packed(parts,depth=null){
          const positions=[],normals=[],uvs=[],indices=[];
          let offset=0;
          const p=new THREE.Vector3(),n=new THREE.Vector3();
          for(const a of parts){
            const m=new THREE.Matrix4().compose(
              new THREE.Vector3(a.x,a.y,a.z),
              new THREE.Quaternion().setFromEuler(new THREE.Euler(0,0,a.rz)),
              new THREE.Vector3(a.sx,a.sy,a.sz)
            );
            const normalMatrix=new THREE.Matrix3().getNormalMatrix(m);
            const pos=a.geo.getAttribute('position'),
              nor=a.geo.getAttribute('normal'),uv=a.geo.getAttribute('uv');
            for(let i=0;i<pos.count;i++){
              p.fromBufferAttribute(pos,i).applyMatrix4(m);
              n.fromBufferAttribute(nor,i).applyMatrix3(normalMatrix).normalize();
              positions.push(...(depth?foVisual04FitMark(depth,p.x,p.y,p.z,a.x,a.y,a.z):[p.x,p.y,p.z]));
              normals.push(n.x,n.y,n.z);
              uvs.push(uv?uv.getX(i):0,uv?uv.getY(i):0);
            }
            if(a.geo.index){
              for(let i=0;i<a.geo.index.count;i++)indices.push(offset+a.geo.index.getX(i));
            }else for(let i=0;i<pos.count;i++)indices.push(offset+i);
            offset+=pos.count;
          }
          const g=new THREE.BufferGeometry();
          g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
          g.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));
          g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
          g.setIndex(indices);
          if(depth)g.computeVertexNormals();
          g.computeBoundingSphere();
          return g;
        }
        // Two outfits, not a separate outfit for every face variant:
        // A = faded charcoal civilian field jacket, B = earth-toned work shirt.
        const outfits=[
          {cloth:mat(0x454c4a),pants:mat(0x383f44),trim:mat(0x272f31),
            detail:mat(0x5c625d),headwear:mat(0x323634)},
          {cloth:mat(0x746b54),pants:mat(0x4d493d),trim:mat(0x4d4538),
            detail:mat(0x95856d),headwear:mat(0x5b5947)}
        ];
        // Keep the approved torso vertex-based seam/contact shading on civilian cloth.
        for(const outfit of outfits){
          for(const garment of ['cloth','pants']){
            const m=outfit[garment].clone();
            m.vertexColors=true;m.needsUpdate=true;
            m.name='FO_MILIS03_FABRIC';outfit[garment+'Contact']=m;
          }
        }
        // FO_MILIS04: let the approved sculpted torso be the actual shirt.
        // The previous two deep rectangular front panels read as body armour.
        // Keep only a thin shirt placket, cloth pockets and soft lower hem.
        const jacketBody=packed([
          piece(softPocket,-.106,.264,.141,.113,.094,.009),
          piece(softPocket,.106,.264,.141,.113,.094,.009),
          piece(box,0,.112,.128,.318,.015,.012)
        ]);
        const jacketTrim=packed([
          piece(box,-.055,.444,.150,.025,.088,.010,-.24),
          piece(box,.055,.444,.150,.025,.088,.010,.24),
          piece(box,0,.132,.145,.300,.011,.010),
          piece(box,-.106,.232,.151,.105,.010,.006),
          piece(box,.106,.232,.151,.105,.010,.006)
        ]);
        const jacketDetail=packed([
          piece(box,0,.312,.154,.008,.138,.005),
          piece(box,-.106,.272,.155,.094,.006,.005),
          piece(box,.106,.272,.155,.094,.006,.005),
          piece(box,-.042,.494,.134,.082,.021,.008,-.20),
          piece(box,.042,.494,.134,.082,.021,.008,.20),
          piece(box,.004,.222,.157,.008,.009,.006),
          piece(box,.004,.176,.152,.008,.009,.006)
        ]);
        const headwear=[
          packed([piece(beanie,0,.078,-.014,.124,.091,.121),
            piece(ring,0,.058,-.014,.129,.029,.128)]),
          packed([piece(beanie,0,.087,-.018,.125,.064,.122),
            piece(ring,0,.057,-.010,.127,.030,.120),
            piece(box,-.107,.018,-.023,.026,.078,.030,-.17),
            piece(box,.108,.022,-.020,.023,.058,.030,.17)]),
          packed([piece(beanie,0,.091,-.026,.113,.042,.110)])
        ];
        // FO_VISUAL02: facial marks use the existing single packed detail mesh.
        // Different headwear/skin variants keep their sculpted skulls and LOD.
        const beardParts=[
          piece(sphere,-.054,-.063,.080,.022,.018,.012),
          piece(sphere,.054,-.063,.080,.022,.018,.012),
          piece(sphere,0,-.083,.080,.052,.012,.018),
          piece(box,0,-.046,.111,.045,.005,.006)
        ];
        const eyeParts=[
          piece(sphere,-.042,.010,.103,.010,.0065,.006),
          piece(sphere,.042,.010,.103,.010,.0065,.006),
          piece(box,-.044,.041,.102,.033,.0045,.005,-.08),
          piece(box,.044,.041,.102,.033,.0045,.005,.08)
        ];
        const eyes=[packed(eyeParts),packed([...eyeParts,
          piece(box,0,-.046,.110,.035,.0035,.004)])];
        const beard=packed(beardParts);
        const faceFitCache=new Map();
        const fitFace=(geometry,v)=>{
          if(faceFitCache.has(geometry))return faceFitCache.get(geometry);
          const depth=foVisual04FrontDepth(geometry);
          if(!depth)return null;
          const marks=v===1?[...eyeParts,piece(box,0,-.046,.110,.035,.0035,.004)]:eyeParts;
          const result={eyes:packed(marks,depth),beard:v===1?null:packed(beardParts,depth)};
          faceFitCache.set(geometry,result);
          return result;
        };
        FO_MILIS02_ASSETS={outfits,jacketBody,jacketTrim,jacketDetail,headwear,eyes,beard,faceFitCache,fitFace,
          faceDark:plain(0x292521),stubble:plain(0x40352d),
          sleevePatch:plain(0x8d4640),civilianFinishes:new Map(),
          weaponWood:new THREE.MeshStandardMaterial({color:0x694632,roughness:.89,metalness:.01,map:foVisual01WoodSurface()}),
          weaponBody:new THREE.MeshStandardMaterial({color:0x515b5b,roughness:.64,metalness:.68}),
          weaponDark:new THREE.MeshStandardMaterial({color:0x394342,roughness:.79,metalness:.46})};
        return FO_MILIS02_ASSETS;
      }
      return foMilis02Assets;
      }

export { createMilitiaAssetStore };
