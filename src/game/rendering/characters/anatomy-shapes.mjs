      // FO_AI_VISUAL04_BEGIN: render-only anatomy, same mesh and rig budgets.
      function foVisual04Head(x,y,z,px,py,pz){
        const g=(a,b,c,d)=>Math.exp(-Math.pow((a-b)/c,2)-Math.pow((y-d)/.23,2));
        const front=Math.max(0,z);
        const jaw=Math.exp(-Math.pow((y+.57)/.32,2));
        const temple=Math.exp(-Math.pow((y-.40)/.32,2));
        const bridge=g(x,0,.20,.37),tip=g(x,0,.24,.12);
        const socket=g(Math.abs(x),.43,.22,.19);
        const cheek=g(Math.abs(x),.55,.27,-.09);
        const lip=g(x,0,.33,-.43),chin=g(x,0,.32,-.73);
        const forehead=g(x,0,.68,.65);
        const width=1+.040*jaw-.025*temple;
        const relief=front*(.0028*bridge+.0034*tip-.0030*socket+.0025*cheek+.0022*lip+.0020*chin+.0022*forehead);
        return [px*width,py,pz+relief];
      }
      function foVisual04Body(x,y,z,kind,h){
        if(!(h>0))return [x,y,z];
        const t=Math.max(-1,Math.min(1,y/h));
        const w=(1-t*t)**2;
        const a=Math.atan2(z,x),front=Math.max(0,Math.sin(a)),back=Math.max(0,-Math.sin(a));
        const peak=(c,r)=>Math.exp(-Math.pow((t-c)/r,2));
        const p={
          chest:[.035*peak(.38,.58)-.025*peak(-.58,.42),.040*peak(.20,.62)*front+.025*peak(.35,.6)*back],
          abdomen:[-.035*peak(.05,.70),.025*peak(-.20,.55)*front],
          pelvis:[.025*peak(-.24,.62),.020*peak(-.24,.70)*back],
          thigh:[.032*peak(.12,.70),.040*peak(.12,.65)*front+.026*back],
          shin:[.026*peak(.35,.42),.065*peak(.32,.45)*back],
          upperArm:[.035*peak(.30,.58),.045*peak(.23,.55)*front+.025*back],
          forearm:[.025*peak(.30,.48),.035*peak(.30,.52)*front+.020*back]
        }[kind]||[0,0];
        return [x*(1+w*p[0]),y,z*(1+w*p[1])];
      }
      // FO_AI_VISUAL04_END
      // FO_VISUAL04_TRANSITIONS_BEGIN
      function foVisual04TransitionRows(kind,rows){
        // Preserve row count and topology. Extend only the internal overlaps.
        const profiles={
          neck:[[0,-.056],[.070,-.056],[.069,-.034],[.060,-.010],[.053,.026],[.049,.062],[0,.062]],
          abdomen:[[0,-.108],[.130,-.108],[.143,-.083],[.145,-.042],[.142,.003],[.151,.044],[.157,.075],[.145,.09],[0,.09]],
          chest:[[0,-.184],[.145,-.184],[.158,-.159],[.170,-.110],[.181,-.045],[.191,.023],[.198,.078],[.188,.116],[.169,.149],[.120,.174],[.085,.18],[0,.18]],
          hip:[[0,-.082],[.046,-.078],[.071,-.049],[.080,-.012],[.080,.027],[.065,.061],[.034,.078],[0,.080]],
          shoulder:[[0,-.082],[.040,-.079],[.062,-.052],[.075,-.012],[.078,.029],[.063,.060],[.034,.078],[0,.080]]
        };
        const p=profiles[kind];
        return p&&p.length===rows.length?p:rows;
      }
      // FO_VISUAL04_TRANSITIONS_END
      // FO_VISUAL04_EXTREMITIES_BEGIN
      function foVisual04Extremity(kind,x,y,z){
        const clamp=v=>Math.max(-1,Math.min(1,v));
        if(kind==='palm'){
          const t=clamp(z/.039),wrist=Math.max(0,-t),tip=Math.max(0,t);
          const center=Math.max(0,1-(x/.0325)**2);
          return [x*(1-.12*wrist-.035*tip),y-.004*tip+.0018*center*Math.max(0,y/.029)*(1-wrist),z];
        }
        if(kind==='ankle'){
          const t=clamp(y/.0475),front=Math.max(0,clamp(z/.0725));
          return [x*(1-.055*Math.max(0,-t)+.035*Math.max(0,t)),y,z*(1-.065*Math.max(0,t)*front)];
        }
        if(kind==='sole'){
          const t=clamp(z/.1175),heel=Math.max(0,-t),tip=Math.max(0,t);
          const arch=Math.exp(-Math.pow((t+.24)/.36,2));
          return [x*(1-.10*heel-.07*arch+.025*tip),y,z];
        }
        if(kind==='toe'){
          const front=Math.max(0,z),side=Math.min(1,Math.abs(x));
          return [x*(1-.08*front),y<0?Math.max(-.76,y*.80):y*(1-.28*front-.045*side),z];
        }
        return [x,y,z];
      }
      function foVisual04Finger(j){
        const lengths=[.93,1.04,1,.82],splay=[-.002,-.0005,.0005,.002];
        return {x:(j-1.5)*.014+splay[j],length:lengths[j],
          knuckleY:[.020,.023,.022,.018][j],curl:[-.49,-.43,-.47,-.56][j]};
      }
      // FO_VISUAL04_EXTREMITIES_END
export { foVisual04Head, foVisual04Body, foVisual04TransitionRows, foVisual04Extremity, foVisual04Finger };
