import {Shape,ExtrudeGeometry,Vector3,Quaternion,TubeGeometry,CatmullRomCurve3,CylinderGeometry,BufferGeometry,Float32BufferAttribute} from 'three';
import {deflateSync} from 'node:zlib';
import {designs,design,part,palette} from './designs.mjs';

// Existing authored envelopes, metres; not replacements for universal Metrics.
// ART-SNAP-01/02: retain floor / wall / shelf hosts, bottom pivot handled by build.
// WORLD-02: no metre-grid snapping of small props. No FUR/ARCH exceptions introduced.
// Continuous swept curves and closed fracture volumes replace disconnected primitives.
export const decayGeometries=new Map();
// Exporter contract: RGBA PNG as baseColorTexture, alphaMode BLEND, doubleSided.
// Preserve alpha; do not multiply by another opaque base-color texture.
export const decayAlphaMasks=new Map();
const V=p=>new Vector3(...p);
let active,serial=0;
function refine(id,recipe){const i=designs.findIndex(a=>a.id===id);if(i<0)throw Error(`Missing decay target ${id}`);active=designs.splice(i,1)[0];design(active.id,active.label,active.group,active.size,recipe,active.host);}
function emit(name,g,mat){g.computeBoundingBox();const mid=g.boundingBox.getCenter(new Vector3()),s=g.boundingBox.getSize(new Vector3());if(Math.min(s.x,s.y,s.z)<=0)throw Error(`Degenerate ${name}`);g.translate(-mid.x,-mid.y,-mid.z);g.scale(1/s.x,1/s.y,1/s.z);g.computeVertexNormals();const key=`decay-${active.id}-${serial++}`;decayGeometries.set(key,g);part(name,key,mat,mid.x/active.size[0],mid.y/active.size[1],mid.z/active.size[2],s.x/active.size[0],s.y/active.size[1],s.z/active.size[2]);}
function cylinderBetween(name,a,b,r,mat,r2=r){const d=b.clone().sub(a),g=new CylinderGeometry(r2,r,d.length(),16,1,false);g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0,1,0),d.normalize()));g.translate(...a.clone().add(b).multiplyScalar(.5).toArray());emit(name,g,mat);}
for(const id of ['drain-hose','lead','usb','test-hose'])refine(id,()=>{
 const [w,h,d]=active.size,r=id==='usb'?.0017:id==='lead'?.0032:id==='test-hose'?.009:.008;
 // One open, continuous, nonconcentric coil; physical units keep round cross sections.
 const pts=[];for(let i=0;i<=100;i++){const t=i/100,a=t*Math.PI*3.35-.62,rx=w*(.34-.09*t),rz=d*(.36-.09*t);pts.push(new Vector3(Math.cos(a)*rx,r*1.1+Math.sin(t*Math.PI)*Math.min(h*.24,r*1.4),Math.sin(a)*rz));}
 // Lead-outs tangent to the coil so each end remains visibly connected.
 const first=pts[0],last=pts.at(-1),ta=first.clone().sub(pts[1]).normalize(),tb=last.clone().sub(pts.at(-2)).normalize();
 pts.unshift(first.clone().addScaledVector(ta,w*.10));pts.push(last.clone().addScaledVector(tb,w*.12));
 emit('single-continuous-flexible-path',new TubeGeometry(new CatmullRomCurve3(pts),200,r,10,false),id==='drain-hose'?'gray':'rubber');
 for(const [end,near] of [[pts[0],pts[1]],[pts.at(-1),pts.at(-2)]]){const tangent=end.clone().sub(near).normalize(),len=id==='usb'?.009:id==='lead'?.020:.032;
 cylinderBetween('connected-strain-relief',end.clone().addScaledVector(tangent,-r),end.clone().addScaledVector(tangent,len*.48),r*1.35,'rubber');
 cylinderBetween('end-coupling',end.clone().addScaledVector(tangent,len*.42),end.clone().addScaledVector(tangent,len),r*(id==='usb'?1.7:1.65),id==='lead'?'black':'steel');
 // Dark inset bore avoids reading as a solid coin at the hose mouth.
 if(id==='drain-hose'||id==='test-hose')cylinderBetween('coupling-recess',end.clone().addScaledVector(tangent,len*.985),end.clone().addScaledVector(tangent,len*1.005),r*.81,'black');
 }
});

function polygon(points,depth,bevel=.001){const s=new Shape();s.moveTo(...points[0]);for(const p of points.slice(1))s.lineTo(...p);s.closePath();return new ExtrudeGeometry(s,{depth,steps:1,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:1});}
refine('breached-wall',()=>{
 const profile=[[-.58,0],[.57,0],[.57,.22],[.42,.275],[.47,.36],[.31,.40],[.34,.51],[.20,.47],[.12,.61],[-.015,.65],[.04,.76],[-.13,.72],[-.18,.90],[-.29,.85],[-.34,.98],[-.58,.98]];
 const core=polygon(profile,.126,.004);core.translate(0,.005,-.063);emit('closed-masonry-with-jagged-fracture',core,'brick');
 // Plaster retreats from the broken edge, exposing masonry thickness, not identical overlays.
 const plaster=profile.map(([x,y],i)=>[i>2&&i<15?x-.025:x,y]);
 for(const z of [-.074,.065]){const g=polygon(plaster,.009,.001);g.translate(0,.005,z);emit('chipped-plaster-skin',g,'gray');}
});
for(const id of ['drywall-shard','rubble'])refine(id,()=>{
 const pieces=id==='drywall-shard'?[
  {p:[[-.20,-.115],[.06,-.13],[.18,-.035],[.07,.13],[-.10,.095],[-.17,.02]],x:0,z:0,t:.018,a:.035},
  {p:[[-.055,-.05],[.055,-.033],[.02,.055],[-.04,.03]],x:.12,z:.085,t:.012,a:-.12}
 ]:Array.from({length:9},(_,i)=>{const r=.040+(i%3)*.019;return {p:Array.from({length:5+i%3},(_,j)=>{const a=j*Math.PI*2/(5+i%3),s=r*(.78+.22*Math.sin(j*7+i));return [Math.cos(a)*s,Math.sin(a)*s];}),x:(i%3-1)*.17+Math.sin(i*5)*.025,z:(Math.floor(i/3)-1)*.095,t:.027+(i%4)*.019,a:(i%2?1:-1)*(.06+i*.014)};});
 for(const [i,p] of pieces.entries()){const g=polygon(p.p,p.t,.001);g.rotateX(-Math.PI/2);g.rotateZ(p.a);g.computeBoundingBox();g.translate(p.x,-g.boundingBox.min.y+.0005,p.z);emit('angular-closed-fragment-'+i,g,id==='rubble'?(i%3?'gray':'brick'):'white');}
});

function crc32(buf){let c=0xffffffff;for(const b of buf){c^=b;for(let i=0;i<8;i++)c=c&1?0xedb88320^(c>>>1):c>>>1;}return (c^0xffffffff)>>>0;}
function chunk(type,data){const t=Buffer.from(type),b=Buffer.alloc(data.length+12);b.writeUInt32BE(data.length);t.copy(b,4);data.copy(b,8);b.writeUInt32BE(crc32(Buffer.concat([t,data])),data.length+8);return b;}
function png(n,rgba){const head=Buffer.alloc(13);head.writeUInt32BE(n);head.writeUInt32BE(n,4);head[8]=8;head[9]=6;const scan=Buffer.alloc(n*(n*4+1));for(let y=0;y<n;y++)rgba.copy(scan,y*(n*4+1)+1,y*n*4,(y+1)*n*4);return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',head),chunk('IDAT',deflateSync(scan)),chunk('IEND',Buffer.alloc(0))]);}
const clamp=x=>Math.max(0,Math.min(1,x));
const hash=(x,y)=>{const v=Math.sin(x*127.1+y*311.7)*43758.5453;return v-Math.floor(v);};
function noise(x,y){const ix=Math.floor(x),iy=Math.floor(y),a=x-ix,b=y-iy,u=a*a*(3-2*a),v=b*b*(3-2*b);return (hash(ix,iy)*(1-u)+hash(ix+1,iy)*u)*(1-v)+(hash(ix,iy+1)*(1-u)+hash(ix+1,iy+1)*u)*v;}
function mask(id,color){const n=256,data=Buffer.alloc(n*n*4),rgb=color.match(/\w\w/g).map(x=>parseInt(x,16));for(let y=0;y<n;y++)for(let x=0;x<n;x++){
 const u=x/(n-1),v=y/(n-1),px=(u-.5)*2,py=(v-.5)*2;
 const f=noise(u*6+3,v*6+8)*.52+noise(u*19,v*19)*.29+noise(u*57,v*57)*.19;
 let a;
 if(id==='leak'){const streak=Math.exp(-(((px+.16+Math.sin(v*8)*.08)/(.10+.19*v))**2))+.6*Math.exp(-(((px-.34)/(.025+.10*v))**2));a=clamp(streak*(.30+f)*Math.sin(Math.PI*v)**.6);}
 else if(id==='gear-shadow'){const torso=Math.max(Math.abs(px)/(.40+.06*Math.sin(v*9)),Math.abs(py+.05)/.72);const helmet=Math.hypot(px/.34,(py-.67)/.20);a=clamp((1-Math.min(torso,helmet))*7+f-.5)*.38;}
 else {const dist=Math.sqrt((px/.88)**2+(py/.80)**2);a=clamp((1-dist)*2.7+(f-.5)*1.7)*(id==='dust'?.48:.65);}
 // Transparent border guarantees no rectangular tile or opaque ellipse silhouette.
 a*=clamp(Math.min(u,v,1-u,1-v)*18);const k=(y*n+x)*4;for(let c=0;c<3;c++)data[k+c]=Math.round(rgb[c]*(.87+.13*f));data[k+3]=Math.round(a*255);
 }return png(n,data);}
for(const [id,color] of [['dust','b3a28a'],['leak','58604b'],['old-paint','a8a79a'],['gear-shadow','b7ae96']]){
 const mat='decay-'+id;palette[mat]='#'+color;decayAlphaMasks.set(mat,mask(id,color));
 refine(id,()=>{const [w,h,d]=active.size,floor=id==='dust',pos=[],uv=[],ix=[],N=40;
 // Irregular thin fan, entirely within transparent mask perimeter. UVs use unwarped surface coordinates.
 pos.push(0,floor?h*.15:h*.5,0);uv.push(.5,.5);
 for(let i=0;i<N;i++){const a=i/N*Math.PI*2,r=.485+.012*Math.sin(i*7.13),x=Math.cos(a)*r,z=Math.sin(a)*r;pos.push(x*w,floor?h*.15:(z+.5)*h,floor?z*d:0);uv.push(x+.5,z+.5);}
 for(let i=0;i<N;i++)ix.push(0,1+i,1+(i+1)%N);
 // Give sheet a measurable thickness without visible hard rims; rear uses identical alpha.
 const count=pos.length/3;for(let i=0;i<count;i++){pos.push(pos[i*3],pos[i*3+1]+(floor?h*.10:0),pos[i*3+2]+(floor?0:d*.2));uv.push(uv[i*2],uv[i*2+1]);}
 for(let i=0;i<N;i++)ix.push(count,count+1+(i+1)%N,count+1+i);
 const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(pos,3));g.setAttribute('uv',new Float32BufferAttribute(uv,2));g.setIndex(ix);emit('irregular-alpha-surface',g,mat);
 });
}
