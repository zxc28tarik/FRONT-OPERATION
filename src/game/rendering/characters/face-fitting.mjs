      function foVisual03RoundedPoint(x,y,z,r=.14){
        const core=.5-r,clamp=v=>Math.max(-core,Math.min(core,v));
        const bx=clamp(x),by=clamp(y),bz=clamp(z);
        const dx=x-bx,dy=y-by,dz=z-bz,len=Math.hypot(dx,dy,dz);
        if(len<1e-8)return {x,y,z,nx:0,ny:0,nz:1};
        const nx=dx/len,ny=dy/len,nz=dz/len;
        return {x:bx+r*nx,y:by+r*ny,z:bz+r*nz,nx,ny,nz};
      }
      // FO_VISUAL04_FACE_FIT_BEGIN: sample the actual triangulated skull once.
      function foVisual04FrontDepth(geometry){
        const p=geometry?.getAttribute?.('position'),index=geometry?.index;
        if(!p||!index)return null;
        const tris=[];
        for(let i=0;i<index.count;i+=3){
          const a=index.getX(i),b=index.getX(i+1),c=index.getX(i+2);
          const x=p.getX(a),y=p.getY(a),z=p.getZ(a);
          const dx=p.getX(b)-x,dy=p.getY(b)-y,dz=p.getZ(b)-z;
          const ex=p.getX(c)-x,ey=p.getY(c)-y,ez=p.getZ(c)-z;
          const det=dx*ey-dy*ex;
          if(Math.abs(det)<1e-12)continue;
          tris.push({x,y,z,dx,dy,dz,ex,ey,ez,det,
            minX:Math.min(x,x+dx,x+ex),maxX:Math.max(x,x+dx,x+ex),
            minY:Math.min(y,y+dy,y+ey),maxY:Math.max(y,y+dy,y+ey)});
        }
        return (x,y)=>{
          let front=-Infinity;
          for(const t of tris){
            if(x<t.minX-1e-8||x>t.maxX+1e-8||y<t.minY-1e-8||y>t.maxY+1e-8)continue;
            const u=((x-t.x)*t.ey-(y-t.y)*t.ex)/t.det;
            const v=(t.dx*(y-t.y)-t.dy*(x-t.x))/t.det;
            if(u>=-1e-6&&v>=-1e-6&&u+v<=1+1e-6)front=Math.max(front,t.z+u*t.dz+v*t.ez);
          }
          return Number.isFinite(front)?front:null;
        };
      }
      function foVisual04FitMark(depth,x,y,z,cx,cy,cz){
        let d=depth(x,y);
        // Trim only unsupported edge vertices toward their feature's center.
        for(let i=0;d===null&&i<8;i++){
          x=(x+cx)*.5;y=(y+cy)*.5;d=depth(x,y);
        }
        if(d===null)return [x,y,z];
        return [x,y,d+(z-cz)*.70-.0008];
      }
      // FO_VISUAL04_FACE_FIT_END
export { foVisual03RoundedPoint, foVisual04FrontDepth, foVisual04FitMark };
