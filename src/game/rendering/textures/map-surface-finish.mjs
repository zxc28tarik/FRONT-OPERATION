      // Clone visual resources without consuming the simulation RNG.
      // The caller retains its original style seed calculation.
      function cloneSurfaceResources(document,base,source,seedForStyle){
        const image=document.createElement('canvas');
        image.width=source.image.width;image.height=source.image.height;
        image.getContext('2d').drawImage(source.image,0,0);
        const oldRandom=Math.random;
        let seed=seedForStyle(),tex,mat;
        try{
          Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
          tex=source.clone();mat=base.clone();
        }finally{Math.random=oldRandom;}
        tex.image=image;
        return {tex,mat};
      }

      function createMapSurfaceFinish({document}){
      // FO_E306_BEGIN helper
      // V303–V306: bake detail into existing UV maps; no geometry, lights or random draws.
      function foE306PaintSurface(tex, style) {
        const c=tex.image,ctx=c.getContext('2d'),w=c.width,h=c.height;
        let seed=0x306;
        for(let i=0;i<style.length;i++)seed=Math.imul(seed^style.charCodeAt(i),16777619)>>>0;
        const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
        const box=(x,y,a,b,color)=>{ctx.fillStyle=color;ctx.fillRect(x*w,y*h,a*w,b*h);};
        const line=(x,y,x2,y2,color,width=1)=>{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x*w,y*h);ctx.lineTo(x2*w,y2*h);ctx.stroke();};
        const dot=(x,y,r,color)=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc(x*w,y*h,r*w,0,Math.PI*2);ctx.fill();};
        ctx.save();
        if(style==='marien-road'||style==='depot-road'){
          const depot=style==='depot-road';
          for(let i=0;i<32;i++){
            const x=rand(),y=rand(),rx=.012+rand()*.045,ry=.009+rand()*.025;
            const grad=ctx.createRadialGradient(x*w,y*h,0,x*w,y*h,rx*w);
            grad.addColorStop(0,depot?'rgba(57,45,30,.18)':'rgba(24,28,32,.18)');grad.addColorStop(1,'rgba(20,20,20,0)');
            ctx.fillStyle=grad;ctx.beginPath();ctx.ellipse(x*w,y*h,rx*w,ry*h,0,0,Math.PI*2);ctx.fill();
          }
          for(let i=0;i<12;i++){
            const x=.06+rand()*.86,y=.06+rand()*.84;
            line(x,y,x+.012+rand()*.023,y+.025,'rgba(17,20,23,.24)',1.1);
            line(x+.01,y+.018,x-.012,y+.035,'rgba(22,25,27,.16)',.7);
          }
        }else if(style==='marien-wall'||style==='depot-wall'){
          const depot=style==='depot-wall';
          for(const y of [.03,.53]){
            box(.012,y,.476,.009,'rgba(16,22,26,.12)');box(.512,y,.476,.009,'rgba(16,22,26,.12)');
          }
          for(let i=0;i<28;i++){
            const x=.025+rand()*.95,y=.05+rand()*.78,len=.025+rand()*.12,wide=.004+rand()*.012;
            const gr=ctx.createLinearGradient(0,y*h,0,(y+len)*h);
            gr.addColorStop(0,depot?'rgba(85,57,32,.23)':'rgba(37,48,53,.23)');gr.addColorStop(1,'rgba(35,35,35,0)');
            ctx.fillStyle=gr;ctx.fillRect(x*w,y*h,wide*w,len*h);
          }
          for(let i=0;i<24;i++){const x=.03+rand()*.94,y=.03+rand()*.94;dot(x,y,.002+rand()*.003,'rgba(29,32,34,.17)');}
        }else if(style==='marien-metal'||style==='depot-metal'||style==='cargo'){
          const cargo=style==='cargo';
          for(let i=0;i<30;i++){
            const x=.015+rand()*.95,y=.015+rand()*.95,len=.014+rand()*.075;
            line(x,y,Math.min(.995,x+len),y+.002,'rgba(196,197,181,.14)',.9);
            if(i%3===0)line(x,y+.005,Math.min(.995,x+len*.7),y+.006,'rgba(25,24,21,.22)',1.2);
          }
          for(const y of [.04,.96]){
            box(0,y,.999,.008,'rgba(24,27,27,.20)');
            for(let i=1;i<=8;i++){const x=i/9;dot(x,y+.012,.004,'rgba(21,25,26,.32)');dot(x-.001,y+.010,.0018,'rgba(207,210,200,.30)');}
          }
          if(cargo)for(let i=0;i<15;i++){const x=.02+rand()*.94,y=.12+rand()*.65;box(x,y,.005,.025+rand()*.06,'rgba(82,42,23,.18)');}
        }else if(style==='marien-machine'||style==='depot-machine'){
          const depot=style==='depot-machine';
          for(const [x,y] of [[.04,.07],[.54,.07],[.04,.57],[.54,.57]]){
            box(x,y,.42,.36,'rgba(17,24,27,.31)');box(x+.009,y+.009,.402,.342,'rgba(158,170,166,.17)');
            box(x+.026,y+.025,.368,.31,'rgba(30,37,38,.26)');
            for(const dx of [.022,.398])for(const dy of [.02,.34]){dot(x+dx,y+dy,.006,'rgba(16,20,21,.65)');dot(x+dx-.002,y+dy-.002,.0025,'rgba(212,214,199,.55)');}
            if(depot){
              for(let i=0;i<7;i++)box(x+.045,y+.06+i*.035,.24,.012,'rgba(15,20,21,.47)');
              box(x+.31,y+.07,.056,.052,'rgba(183,145,77,.42)');
              box(x+.32,y+.085,.014,.012,'rgba(35,40,34,.65)');
            }else{
              box(x+.055,y+.065,.30,.15,'rgba(22,29,33,.34)');
              for(let i=0;i<5;i++)box(x+.067+i*.055,y+.075,.015,.13,'rgba(15,21,24,.49)');
              box(x+.14,y+.255,.14,.026,'rgba(177,183,174,.38)');
              box(x+.158,y+.261,.105,.009,'rgba(29,33,34,.56)');
            }
          }
        }else if(style==='marien-storage'||style==='depot-storage'){
          for(const x of [.045,.91]){
            box(x,0,.045,1,'rgba(38,31,22,.36)');box(x+.006,0,.006,1,'rgba(203,177,128,.23)');
            for(let i=1;i<8;i++){dot(x+.021,i/8,.005,'rgba(28,27,22,.50)');dot(x+.019,i/8-.002,.002,'rgba(194,180,151,.40)');}
          }
          for(const y of [.08,.55]){
            box(.26,y,.48,.26,'rgba(29,25,19,.24)');box(.27,y+.012,.46,.235,'rgba(168,154,118,.15)');
            box(.40,y+.07,.20,.036,'rgba(36,34,27,.51)');box(.405,y+.104,.19,.009,'rgba(190,174,142,.23)');
          }
        }else if(style==='depot-interior-floor'){
          for(let i=0;i<4;i++){
            const p=i/4;
            box(p,0,.003,1,'rgba(15,19,20,.30)');box(0,p,1,.003,'rgba(15,19,20,.30)');
            box(p+.004,0,.002,1,'rgba(205,202,177,.15)');box(0,p+.004,1,.002,'rgba(205,202,177,.15)');
          }
          for(let i=0;i<28;i++){const x=rand()*.94,y=rand()*.98;line(x,y,x+.025,y+.006,'rgba(30,32,31,.24)',1.4);}
        }else throw Error('Unknown map finish '+style);
        ctx.restore();tex.needsUpdate=true;return tex;
      }

      function foE306FinishSet(set,style){
        foE306PaintSurface(set.map,style);return set;
      }
      function foE306InteriorMaterial(base,style,source=base.map){
        const {tex,mat}=cloneSurfaceResources(document,base,source,()=>{
          let seed=0xE306;
          for(let i=0;i<style.length;i++)seed=Math.imul(seed^style.charCodeAt(i),16777619)>>>0;
          return seed;
        });
        foE306PaintSurface(tex,style);
        if(style==='depot-interior-floor')tex.repeat.set(2,3);
        mat.name='FO_E306:'+style;mat.map=tex;mat.needsUpdate=true;return mat;
      }
      function foE306UseInterior(meshes,base,replacement,accept){
        let count=0;
        for(const mesh of meshes)if(mesh.material===base&&mesh.isMesh&&accept(mesh)){
          mesh.material=replacement;count++;
        }
        return count;
      }

      // FO_E306_END helper
      return { foE306PaintSurface, foE306FinishSet, foE306InteriorMaterial, foE306UseInterior };
      }

      function createSecondarySurfaceFinish({document}){
      function foE311Paint(tex,style){
        const c=tex.image,ctx=c.getContext('2d'),w=c.width,h=c.height;
        let seed=0x311;
        for(const ch of style)seed=Math.imul(seed^ch.charCodeAt(0),16777619)>>>0;
        const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
        const rect=(x,y,a,b,color)=>{ctx.fillStyle=color;ctx.fillRect(x*w,y*h,a*w,b*h);};
        const stroke=(x,y,X,Y,color,width)=>{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x*w,y*h);ctx.lineTo(X*w,Y*h);ctx.stroke();};
        const rivet=(x,y,r,color)=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc(x*w,y*h,r*w,0,Math.PI*2);ctx.fill();};
        ctx.save();
        if(style==='prison-concrete'){
          for(let i=0;i<34;i++){
            const x=.025+rand()*.95,y=.035+rand()*.72,dy=.03+rand()*.18;
            const g=ctx.createLinearGradient(0,y*h,0,(y+dy)*h);
            g.addColorStop(0,'rgba(40,49,44,.22)');g.addColorStop(1,'rgba(40,49,44,0)');
            ctx.fillStyle=g;ctx.fillRect(x*w,y*h,(.004+rand()*.016)*w,dy*h);
          }
          for(const y of [.035,.535]){
            rect(.012,y,.476,.007,'rgba(46,54,50,.22)');rect(.512,y,.476,.007,'rgba(46,54,50,.22)');
            rect(.012,y+.007,.476,.002,'rgba(207,210,192,.15)');rect(.512,y+.007,.476,.002,'rgba(207,210,192,.15)');
          }
          for(let i=0;i<20;i++){const x=.04+rand()*.91,y=.04+rand()*.9;stroke(x,y,x+.018,y+.036,'rgba(30,36,35,.16)',.85);}
        }else if(style==='prison-steel'){
          for(let i=0;i<42;i++){const x=.02+rand()*.89,y=.02+rand()*.96;stroke(x,y,Math.min(.99,x+.025+rand()*.06),y+.001,'rgba(198,205,192,.17)',.8);}
          for(const y of [.04,.94]){
            rect(0,y,.999,.012,'rgba(29,35,34,.22)');
            for(let k=1;k<9;k++){rivet(k/9,y+.021,.004,'rgba(20,27,26,.45)');rivet(k/9-.001,y+.019,.0018,'rgba(200,209,194,.40)');}
          }
        }else if(style==='prison-interior-wall'){
          // Subdued painted dado in the lower part of each existing UV panel.
          for(const y of [.36,.86]){
            rect(.012,y,.976,.115,'rgba(82,91,78,.26)');
            rect(.012,y,.976,.008,'rgba(31,41,37,.35)');
            rect(.012,y+.112,.976,.003,'rgba(193,199,180,.25)');
          }
          for(let i=0;i<22;i++){const x=.02+rand()*.94,y=.38+Math.floor(rand()*2)*.5+rand()*.07;stroke(x,y,Math.min(.99,x+.02),y+.005,'rgba(202,200,181,.20)',1);}
        }else if(style==='prison-interior-crate'){
          for(const [x,y] of [[.05,.06],[.55,.06],[.05,.56],[.55,.56]]){
            rect(x,y,.40,.36,'rgba(25,31,29,.42)');rect(x+.012,y+.013,.376,.334,'rgba(143,156,143,.22)');
            for(let k=0;k<5;k++)rect(x+.035+k*.063,y+.055,.027,.23,'rgba(30,38,34,.36)');
            rect(x+.11,y+.282,.18,.026,'rgba(25,30,28,.57)');
            for(const dx of [.025,.375])for(const dy of [.028,.33])rivet(x+dx,y+dy,.005,'rgba(21,26,24,.55)');
          }
        }else if(style==='prison-interior-slab'){
          for(let i=0;i<4;i++){
            const t=i/4;rect(t,0,.004,1,'rgba(29,36,32,.28)');rect(0,t,1,.004,'rgba(29,36,32,.28)');
            rect(t+.004,0,.002,1,'rgba(200,206,186,.18)');rect(0,t+.004,1,.002,'rgba(200,206,186,.18)');
          }
          for(let i=0;i<28;i++){const x=rand()*.95,y=rand()*.98;stroke(x,y,x+.035,y+.004,'rgba(36,43,39,.20)',1);}
        }else throw Error('Unknown prison finish '+style);
        ctx.restore();tex.needsUpdate=true;return tex;
      }
      function foE311PrisonFinish(concrete,steel){
        foE311Paint(concrete.map,'prison-concrete');
        foE311Paint(steel.map,'prison-steel');
      }
      function foE311PrisonVariant(base,style){
        const {tex,mat}=cloneSurfaceResources(document,base,base.map,()=>{
          let seed=0xE311;
          for(const ch of style)seed=Math.imul(seed^ch.charCodeAt(0),16777619)>>>0;
          return seed;
        });
        foE311Paint(tex,style);
        if(style==='prison-interior-slab')tex.repeat.set(2,3);
        mat.name='FO_E311:'+style;mat.map=tex;mat.needsUpdate=true;return mat;
      }
      return { foE311Paint, foE311PrisonFinish, foE311PrisonVariant };
      }

export { createMapSurfaceFinish, createSecondarySurfaceFinish };
