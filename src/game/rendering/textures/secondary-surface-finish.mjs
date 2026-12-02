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
        const source=base.map,image=document.createElement('canvas');
        image.width=source.image.width;image.height=source.image.height;
        image.getContext('2d').drawImage(source.image,0,0);
        const oldRandom=Math.random;let seed=0xE311;
        for(const ch of style)seed=Math.imul(seed^ch.charCodeAt(0),16777619)>>>0;
        let tex,mat;
        try{
          Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
          tex=source.clone();mat=base.clone();
        }finally{Math.random=oldRandom;}
        tex.image=image;foE311Paint(tex,style);
        if(style==='prison-interior-slab')tex.repeat.set(2,3);
        mat.name='FO_E311:'+style;mat.map=tex;mat.needsUpdate=true;return mat;
      }
      return { foE311Paint, foE311PrisonFinish, foE311PrisonVariant };
      }

export { createSecondarySurfaceFinish };
