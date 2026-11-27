import {Shape,ExtrudeGeometry,Vector3,BufferGeometry,Float32BufferAttribute,TubeGeometry,CatmullRomCurve3,LatheGeometry,Vector2} from 'three';
import {design,designs,b,c,e,ring,part} from './designs.mjs';

// Authored design envelopes (W,H,D), metres; art direction values, not standards.
// References read: three-pinata/lib/src/fracture/VoronoiCell.ts (bisector half-spaces,
// thick closed cut faces), VoronoiFracture.ts (seeded repeatability); apex/dirt.js
// (material-specific wear). This is a small static 2D fracture implementation, not
// a claim to run the reference project's 3D physics or a copy of its code.
export const aftermathSpecs=[
 ['ruined-crate','开裂补给木箱',[.60,.42,.45],'open cavity, missing front slat, nail heads, broken timber lip'],
 ['damp-records','散落受潮值勤文件',[.65,.028,.45],'six differently rotated curled thin sheets on the floor and water-swollen bound ledger'],
 ['plaster-fall','脱落抹灰残片',[.80,.25,.60],'seven Voronoi-cut closed chunks with real edge thickness'],
 ['brick-fall','墙脚碎砖',[.70,.14,.45],'five separate broken masonry solids and fine mortar'],
 ['empty-aid-tray','拆封急救补给托盘',[.44,.11,.32],'open metal tray, dividers, empty dressing rolls and loose wrapper'],
 ['dead-generator','断电便携机组',[.70,.55,.48],'tubular protection frame, engine fins, fuel tank, gauge and disconnected lead'],
 ['loose-hose','解开的消防水带',[.80,.18,.65],'three flattened hose loops, free tail, two metal couplings'],
 ['leak-bucket','接漏水的旧桶',[.34,.38,.34],'open tapered body with rim, handle and shallow dark water'],
 ['abandoned-duffel','遗留布包',[.52,.28,.32],'compressed sewn bag, handle loops, zipper and reinforcing straps'],
 ['floor-bedroll','临时地铺',[.75,.13,1.85],'thin lumpy sleeping mat, stitched blanket and pillow, no bed frame'],
 ['stripped-parts','拆卸的设备零件',[.58,.16,.40],'pump flange, detached coupling, bolts, gasket and oily cloth'],
 ['rotten-planks','朽木板束',[.90,.09,.35],'three irregular split boards, cross-grain end cuts, exposed nails'],
 ['scba-reserve','备用呼吸器瓶架',[1.20,1.00,.45],'three individually retained cylinders, curved shoulders, valves and open rack'],
];
export const aftermathGeometries=new Map();
function normalize(g){g.computeBoundingBox();const mid=g.boundingBox.getCenter(new Vector3()),sz=g.boundingBox.getSize(new Vector3());g.translate(-mid.x,-mid.y,-mid.z);g.scale(1/sz.x,1/sz.y,1/sz.z);g.computeVertexNormals();g.computeBoundingBox();return g;}
// Convex Voronoi half-space clipping gives closed solids, never sawtooth paper triangles.
const seeds=[[-.31,-.31],[.13,-.36],[.39,-.1],[-.39,.11],[-.04,.03],[.22,.26],[-.17,.38]];
function cell(i){let poly=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]];const a=seeds[i];
 for(let j=0;j<seeds.length;j++){if(i===j)continue;const q=seeds[j],n=[q[0]-a[0],q[1]-a[1]],m=[(a[0]+q[0])/2,(a[1]+q[1])/2],dot=p=>(p[0]-m[0])*n[0]+(p[1]-m[1])*n[1],next=[];
 for(let k=0;k<poly.length;k++){const p=poly[k],r=poly[(k+1)%poly.length],dp=dot(p),dr=dot(r);if(dp<=0)next.push(p);if((dp<=0)!==(dr<=0)){const t=dp/(dp-dr);next.push([p[0]+(r[0]-p[0])*t,p[1]+(r[1]-p[1])*t]);}}poly=next;
 }return poly;
}
for(let i=0;i<7;i++){const pts=cell(i),s=new Shape();s.moveTo(...pts[0]);for(const p of pts.slice(1))s.lineTo(...p);s.closePath();const g=new ExtrudeGeometry(s,{depth:.18,bevelEnabled:true,bevelThickness:.012,bevelSize:.009,bevelSegments:1,steps:1});g.rotateX(-Math.PI/2);g.rotateZ([.17,-.29,.36,-.15,.42,-.32,.21][i]);g.rotateX([.12,.22,-.19,.31,-.28,.15,-.11][i]);aftermathGeometries.set('aft-fragment-'+i,normalize(g));}
// A thick folded cloth shell. Top/bottom, side walls and all normal/UV attributes.
function cloth(){const pos=[],uv=[],idx=[],N=18,M=12;for(let layer=0;layer<2;layer++)for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){
 const x=i/N-.5,z=j/M-.5,y=.055*Math.sin(i*.88+j*.23)+.022*Math.cos(j*1.7-i*.4)+(layer===0?.012:-.012);pos.push(x,y,z);uv.push(i/N,j/M);
 }const n=(N+1)*(M+1);for(let l=0;l<2;l++)for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=l*n+j*(N+1)+i,b=a+1,c=a+N+1,d=c+1;idx.push(...(l?[a,b,c,b,d,c]:[a,c,b,b,c,d]));}
 const edge=[];for(let i=0;i<=N;i++)edge.push(i);for(let j=1;j<=M;j++)edge.push(j*(N+1)+N);for(let i=N-1;i>=0;i--)edge.push(M*(N+1)+i);for(let j=M-1;j>0;j--)edge.push(j*(N+1));for(let i=0;i<edge.length;i++){const a=edge[i],b=edge[(i+1)%edge.length];idx.push(a,b,a+n,b,b+n,a+n);}
 const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(pos,3));g.setAttribute('uv',new Float32BufferAttribute(uv,2));g.setIndex(idx);return normalize(g);
}
aftermathGeometries.set('aft-cloth',cloth());
const hoseCurve=new CatmullRomCurve3([new Vector3(.06,.50,0),new Vector3(-.11,.35,0),new Vector3(-.17,-.20,0),new Vector3(-.06,-.50,0),new Vector3(.12,-.35,0),new Vector3(.16,.25,0)]);
aftermathGeometries.set('aft-thin-hose',normalize(new TubeGeometry(hoseCurve,36,.006,8,false)));
const bucketProfile=[[0,0],[.39,0],[.49,.85],[.455,.85],[.355,.085],[0,.085]].map(p=>new Vector2(...p));
aftermathGeometries.set('aft-bucket',normalize(new LatheGeometry(bucketProfile,48)));
const archPoints=Array.from({length:21},(_,i)=>{const a=i/20*Math.PI;return new Vector3(Math.cos(a)*.5,Math.sin(a)*.5,0)});
aftermathGeometries.set('aft-thin-arch',normalize(new TubeGeometry(new CatmullRomCurve3(archPoints),32,.012,8,false)));
const coilPoints=Array.from({length:100},(_,i)=>{const t=i/99,a=t*Math.PI*5,r=.40-.25*t;return new Vector3(Math.cos(a)*r,.025+t*.065,Math.sin(a)*r)});
coilPoints.unshift(new Vector3(.48,.025,-.24),new Vector3(.44,.025,-.12));
aftermathGeometries.set('aft-continuous-coil',normalize(new TubeGeometry(new CatmullRomCurve3(coilPoints),160,.024,10,false)));

// V2-15: rolled paper stays in XZ. Y deformation is only real edge curl,
// with a closed thin shell and a ground-contact lower face (no Z-axis tilt).
function curledPaper(seed){
 const N=16,M=20,pos=[],uv=[],indices=[],theta=[-.23,.17,-.11,.31,-.28,.09][seed],cs=Math.cos(theta),sn=Math.sin(theta);
 for(let l=0;l<2;l++)for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){
  const x=i/N-.5,z=j/M-.5,edge=Math.max(0,(seed%2?x:-x)-.20),corner=Math.max(0,z+.16),curl=edge*edge*(.45+corner*.9)+.0018*Math.sin(x*14+seed)*Math.sin(z*9);
  pos.push(x*cs-z*sn,curl+(l===0?.00055:-.00055),x*sn+z*cs);uv.push(i/N,j/M);
 }
 const n=(N+1)*(M+1);for(let l=0;l<2;l++)for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=l*n+j*(N+1)+i,b=a+1,c=a+N+1,d=c+1;indices.push(...(l?[a,b,c,b,d,c]:[a,c,b,b,c,d]));}
 const edge=[];for(let i=0;i<=N;i++)edge.push(i);for(let j=1;j<=M;j++)edge.push(j*(N+1)+N);for(let i=N-1;i>=0;i--)edge.push(M*(N+1)+i);for(let j=M-1;j>0;j--)edge.push(j*(N+1));
 for(let i=0;i<edge.length;i++){const a=edge[i],b=edge[(i+1)%edge.length];indices.push(a,b,a+n,b,b+n,a+n);}
 const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(pos,3));g.setAttribute('uv',new Float32BufferAttribute(uv,2));g.setIndex(indices);return normalize(g);
}
for(let i=0;i<6;i++)aftermathGeometries.set('aft-paper-'+i,curledPaper(i));
// Split wood has irregular longitudinal fibre ends, closed extrusion and bevelled
// thickness. Fibres have unequal lengths; this is not a regular sawtooth triangle.
function splitTimber(seed,vertical=false){
 const right=[.48,.31,.46,.24,.50,.35,.42,.19,.45,.28,.47],left=[-.47,-.35,-.43,-.26,-.48,-.39,-.50,-.32,-.45,-.40,-.49],shape=new Shape();
 shape.moveTo(left[0],-.5);shape.lineTo(right[0],-.5);
 for(let i=1;i<right.length;i++)shape.lineTo(right[(i+seed)%right.length],-.5+i/(right.length-1));
 shape.lineTo(left.at(-1),.5);for(let i=left.length-2;i>=0;i--)shape.lineTo(left[(i+seed)%left.length],-.5+i/(left.length-1));shape.closePath();
 const g=new ExtrudeGeometry(shape,{depth:.15,bevelEnabled:true,bevelThickness:.004,bevelSize:.004,bevelSegments:1,steps:1});
 if(!vertical)g.rotateX(-Math.PI/2);return normalize(g);
}
for(let i=0;i<3;i++){aftermathGeometries.set('aft-split-board-'+i,splitTimber(i));aftermathGeometries.set('aft-split-slat-'+i,splitTimber(i,true));}


for(const [id,label,size,description] of aftermathSpecs){design(id,label,'末日遗留',size,()=>{
 if(id==='ruined-crate'){
  for(const z of [-.41,0,.41])b('bottom-board','oak',0,.055,z,.98,.11,.17);
  for(const x of [-.455,.455]){b('corner-post','oak',x,.5,-.44,.09,.98,.10);b('corner-post','oak',x,.5,.44,.09,.98,.10);for(const y of [.22,.51,.82])b('side-slat','oak',x,y,0,.08,.20,.94);}
  for(const y of [.22,.51,.82])b('back-slat','oak',0,y,-.45,.97,.20,.08);
  b('front-lower-slat','oak',0,.22,.45,.97,.20,.08);part('split-front-left','aft-split-slat-0','oak',-.31,.61,.45,.32,.16,.08,.05);part('split-front-right','aft-split-slat-1','oak',.33,.76,.45,.30,.16,.08,-.06);
  for(const x of [-.44,.44])for(const y of [.22,.51,.82])c('exposed-nail','iron',x,y,.499,.024,.034,.012,'z');
 }else if(id==='damp-records'){
  const p=[[-.25,-.22,.34,.37],[-.03,.04,.39,.42],[.23,-.19,.35,.43],[-.22,.24,.38,.40],[.23,.24,.36,.38],[.02,-.1,.39,.43]];
  p.forEach(([x,z,w,d],i)=>{const h=.09+i*.013;part('curled-paper-'+i,'aft-paper-'+i,'paper',x,h/2,z,w,h,d);});
  b('swollen-ledger-pages','paper',-.03,.395,.05,.37,.79,.41);
  for(let i=0;i<5;i++)b('ledger-page-seam','gray',-.03,.12+i*.12,.255,.35,.009,.002);
  b('bound-cover','olive',-.03,.815,.05,.40,.05,.44);
  part('curled-cover-sheet','aft-paper-3','paper',-.03,.8682,.05,.35,.0564,.39);

 }else if(id==='plaster-fall'||id==='brick-fall'){
  // One compact fall cone with fractured interior faces and many small aggregate chunks.
  const large=[[-.16,-.10,.43,.95,.48],[.17,-.06,.43,.58,.41],[-.27,.18,.32,.30,.35],[.17,.26,.34,.24,.30],[.33,-.24,.25,.22,.24],[-.33,-.27,.26,.20,.23],[.00,.32,.30,.18,.23]];
  for(let i=0;i<large.length;i++){const [x,z,w,h,d]=large[i],hh=id==='plaster-fall'?h:h*.72;part('closed-cut-fragment-'+i,'aft-fragment-'+i,id==='plaster-fall'?(i%3?'white':'gray'):'brick',x,hh/2,z,w,hh,d,0);}
  for(let i=0;i<29;i++){const t=i*2.39996,r=.23+(i%5)*.045,x=Math.cos(t)*r,z=Math.sin(t)*r,h=.045+(i%4)*.018,w=.055+(i%5)*.018;part('mortar-aggregate-'+i,'aft-fragment-'+(i%7),i%4===0?'brick':'gray',x,h/2,z,w,h,w*.85);}

 }else if(id==='empty-aid-tray'){
  b('tray-bottom','steel',0,.035,0,1,.07,1);for(const x of [-.47,.47])b('rolled-edge','steel',x,.47,0,.06,.94,1);for(const z of [-.47,.47])b('rolled-edge','steel',0,.47,z,.88,.94,.06);
  b('divider','steel',-.1,.30,0,.025,.55,.90);for(const x of [-.30,.17])ring('spent-gauze-core','paper',x,.24,.18,.20,.34,.26,'y');b('torn-wrapper','paper',.20,.09,-.18,.30,.04,.32);
 }else if(id==='dead-generator'){
  for(const x of [-.45,.45]){for(const z of [-.43,.43])c('cage-post','iron',x,.49,z,.055,.90,.075);c('cage-crossbar','iron',x,.93,0,.05,.07,.90,'z');}
  for(const z of [-.43,.43])c('cage-rail','iron',0,.075,z,.95,.07,.07,'x');
  c('alternator','olive',-.10,.42,0,.48,.47,.58,'x');for(let i=0;i<9;i++)b('cooling-fin','iron',.18,.27+i*.038,0,.22,.021,.48);
  b('fuel-tank','red',0,.78,0,.72,.22,.72);c('fuel-cap','iron',-.2,.91,0,.09,.055,.12);b('control-panel','black',-.08,.50,.33,.54,.25,.04);
  c('gauge','paper',-.20,.53,.36,.10,.12,.015,'z');for(const x of [.02,.14])c('socket','black',x,.47,.36,.06,.08,.02,'z');
  for(let i=0;i<6;i++)e('disconnected-lead','rubber',.30+i*.02,.13,.12-i*.06,.035,.045,.10);
 }else if(id==='loose-hose'){
  part('continuous-woven-hose','aft-continuous-coil','cloth',0,.35,0,.96,.60,.96);
  c('brass-coupling','brass',.43,.18,-.28,.13,.25,.18,'z');c('second-coupling','brass',-.12,.60,0,.12,.20,.20,'x');

 }else if(id==='leak-bucket'){
  part('continuous-bucket-wall','aft-bucket','olive',0,.435,0,.94,.87,.94);c('water','black',0,.12,0,.68,.018,.68);
  part('bail-handle','aft-thin-arch','iron',0,.76,0,.88,.48,.025);
  for(const x of [-.44,.44])c('handle-rivet','steel',x,.60,0,.04,.045,.045,'x');

 }else if(id==='abandoned-duffel'){
  part('compressed-canvas','soft-seat','fabric-olive',0,.35,0,.98,.70,.96);
  for(const x of [-.31,.31]){b('reinforced-webbing','rubber',x,.43,.46,.045,.43,.026);part('carry-handle','aft-thin-arch','cloth',x,.78,0,.25,.44,.022);}
  b('zipper','iron',0,.70,.06,.78,.017,.025);b('zip-pull','brass',.33,.72,.06,.035,.045,.018);

 }else if(id==='floor-bedroll'){
  part('sleep-mat','soft-seat','fabric-olive',0,.15,0,.98,.30,.98);
  part('creased-blanket','aft-cloth','cloth',0,.435,.11,.94,.25,.72);
  part('pillow','soft-seat','fabric-white',0,.56,-.36,.74,.50,.22);
  for(const x of [-.46,.46])for(let i=0;i<13;i++)b('edge-stitch','oak',x,.44,-.21+i*.05,.01,.025,.02);

 }else if(id==='stripped-parts'){
  part('oil-cloth','aft-cloth','cloth',0,.12,0,.95,.20,.95);ring('pump-flange','iron',-.22,.29,-.15,.43,.34,.55,'y');c('detached-coupling','steel',.24,.37,.04,.29,.56,.30,'x');ring('rubber-gasket','rubber',.01,.27,.24,.26,.06,.26,'y');
  for(const [i,x,z,a] of [[0,-.35,.33,.7],[1,-.18,.25,-.4],[2,.02,-.22,1.1],[3,.31,.30,-.8],[4,.37,-.29,.2]]){part('loose-bolt-'+i,'cylx','steel',x,.20,z,.20,.045,.045,a);part('bolt-head-'+i,'cylx','iron',x+.09*Math.cos(a),.20+.09*Math.sin(a),z,.025,.09,.085,a);}
 }else if(id==='rotten-planks'){
  for(let i=0;i<3;i++){part('weathered-board','aft-split-board-'+i,'oak',(i-1)*.025,.17+i*.25,(i-1)*.28,.90-i*.04,.22,.24);part('fractured-board-end','aft-split-board-'+i,'oak',.45-i*.04,.17+i*.25,(i-1)*.28,.10,.22,.24);}
  for(const x of [-.32,.29])c('exposed-nail','iron',x,.91,-.01,.014,.16,.025);
 }else if(id==='scba-reserve'){
  for(const x of [-.46,.46])for(const z of [-.43,.43])b('rack-post','iron',x,.5,z,.055,1,.055);
  for(const y of [.04,.33,.68]){for(const z of [-.43,.43])b('cross-rail','red',0,y,z,.95,.04,.045);b('cylinder-shelf','steel',0,y,0,.89,.025,.87);}
  for(const x of [-.29,0,.29]){c('bottle-body','amber',x,.47,0,.22,.57,.40);e('bottle-shoulder','amber',x,.765,0,.22,.09,.40);e('bottle-base','amber',x,.19,0,.22,.09,.40);c('valve','brass',x,.86,0,.065,.10,.09);c('valve-wheel','iron',x,.91,0,.12,.025,.16);c('gauge-rim','iron',x,.95,.10,.09,.10,.05,'z');c('gauge-face','paper',x,.95,.13,.07,.08,.012,'z');part('regulator-hose','aft-thin-hose','rubber',x+.065,.59,.23,.23,.56,.027);c('hose-fitting','brass',x+.07,.87,.23,.032,.045,.04);b('bottle-band','white',x,.64,.205,.21,.045,.015);b('retaining-strap','rubber',x,.55,.21,.23,.035,.035);}
 }
 });
 const d=designs.find(x=>x.id===id);d.designIntent=description;d.referenceClass='authored-art-design';
}
