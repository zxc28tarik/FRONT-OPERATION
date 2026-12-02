      function createSharedWoodSurface(THREE){
      // FO_VISUAL01: one small, deterministic artwork texture shared by both perspectives.
      let foVisual01WoodCache=null;
      function foVisual01WoodSurface(){
        if(foVisual01WoodCache)return foVisual01WoodCache;
        const w=64,h=32,data=new Uint8Array(w*h*4);
        for(let y=0;y<h;y++)for(let x=0;x<w;x++){
          const u=x/w*Math.PI*2,v=y/h*Math.PI*2;
          const contour=Math.sin(3*v+.34*Math.sin(u)+.21*Math.sin(2*u-v));
          const grain=Math.sin(11*v+.55*Math.sin(u+v));
          const value=Math.round(235+9*contour+5*grain+3*Math.cos(2*u+v));
          const i=(y*w+x)*4;data[i]=value;data[i+1]=Math.max(0,value-3);data[i+2]=Math.max(0,value-5);data[i+3]=255;
        }
        const texture=new THREE.DataTexture(data,w,h,THREE.RGBAFormat);
        texture.wrapS=texture.wrapT=THREE.RepeatWrapping;
        texture.magFilter=THREE.LinearFilter;texture.minFilter=THREE.LinearMipmapLinearFilter;
        texture.generateMipmaps=true;texture.needsUpdate=true;texture.name='FO_VISUAL01_wood_surface_shared';
        foVisual01WoodCache=texture;return texture;
      }
      // FO_VISUAL01_END wood surface.

      return foVisual01WoodSurface;
      }

export { createSharedWoodSurface };
