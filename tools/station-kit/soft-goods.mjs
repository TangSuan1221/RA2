import {Vector2,Vector3,BufferGeometry,Float32BufferAttribute,LatheGeometry} from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
// Closed, normalized authored shapes. Real thickness survives GLB export.
export const softGoodsGeometries=new Map();
function normalize(g){g.computeBoundingBox();const c=g.boundingBox.getCenter(new Vector3()),s=g.boundingBox.getSize(new Vector3());g.translate(-c.x,-c.y,-c.z);g.scale(1/s.x,1/s.y,1/s.z);g.computeVertexNormals();g.computeBoundingBox();return g;}
function cushion(seed){const g=new RoundedBoxGeometry(1,1,1,4,.105),p=g.attributes.position;
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),top=Math.max(0,y*2),interior=Math.max(0,1-(x*x+z*z)*2);
  // Broad load-bearing top with a shallow compression hollow, not an ellipsoid.
  p.setY(i,y-top*interior*.055+Math.sin(x*5+seed)*Math.cos(z*4-seed)*.012);
 }return normalize(g);}
function quilt(){const positions=[],uv=[],indices=[],N=36,M=32;
 for(let layer=0;layer<2;layer++)for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){
  const x=i/N-.5,z=j/M-.5;
  const y=.045*Math.sin(x*13+z*2)+.018*Math.sin(z*17-x*5)+.008*Math.cos(x*31+z*13)+(layer===0?.018:-.018);
  positions.push(x,y,z);uv.push(i/N,j/M);
 }
 const n=(N+1)*(M+1);
 for(let l=0;l<2;l++)for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=l*n+j*(N+1)+i,b=a+1,c=a+N+1,d=c+1;indices.push(...(l?[a,b,c,b,d,c]:[a,c,b,b,c,d]));}
 const rim=[];for(let i=0;i<=N;i++)rim.push(i);for(let j=1;j<=M;j++)rim.push(j*(N+1)+N);for(let i=N-1;i>=0;i--)rim.push(M*(N+1)+i);for(let j=M-1;j>0;j--)rim.push(j*(N+1));
 for(let i=0;i<rim.length;i++){const a=rim[i],b=rim[(i+1)%rim.length];indices.push(a,b,a+n,b,b+n,a+n);}
 const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(positions,3));g.setAttribute('uv',new Float32BufferAttribute(uv,2));g.setIndex(indices);return normalize(g);
}
softGoodsGeometries.set('soft-seat',cushion(1));
softGoodsGeometries.set('soft-back',cushion(4));
softGoodsGeometries.set('soft-quilt',quilt());

// Container profiles travel along outer wall, rounded rim, inner wall, and thick base.
// The opening is geometric: never a dark disk placed on a sealed cylinder.
function vessel(points,square=false){const g=new LatheGeometry(points.map(p=>new Vector2(...p)),64);
 if(square){const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),r=Math.hypot(x,z);if(r<1e-8)continue;const a=Math.atan2(z,x),c=Math.cos(a),s=Math.sin(a);p.setXYZ(i,Math.sign(c)*Math.pow(Math.abs(c),.45)*r,p.getY(i),Math.sign(s)*Math.pow(Math.abs(s),.45)*r);}}
 return normalize(g);
}
softGoodsGeometries.set('container-cup',vessel([[0,0],[.39,0],[.445,.035],[.465,.11],[.50,.95],[.498,.99],[.48,1],[.457,.987],[.451,.95],[.415,.15],[.39,.105],[0,.105],[0,0]]));
softGoodsGeometries.set('container-bowl',vessel([[0,0],[.20,0],[.26,.035],[.33,.15],[.405,.38],[.465,.68],[.50,.94],[.495,.99],[.478,1],[.461,.97],[.435,.73],[.38,.42],[.305,.20],[.23,.12],[0,.12],[0,0]]));
// Rounded-square sink: exterior, rim, sloped interior, and a real through-drain.
softGoodsGeometries.set('container-sink',vessel([[.035,0],[.335,0],[.39,.08],[.45,.72],[.50,.94],[.50,1],[.44,1],[.427,.92],[.385,.29],[.32,.16],[.035,.16],[.035,0]],true));
