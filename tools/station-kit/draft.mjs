import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {designs,palette} from './designs.mjs';
import './catalog.mjs';
import './specials.mjs';
import './details.mjs';
import './variants.mjs';
import {semanticGeometries} from './semantic-refinements.mjs';
import {decayGeometries} from './decay-refinements.mjs';
import './information-props.mjs';
import {aftermathGeometries} from './aftermath.mjs';
import {referenceMeshes} from './reference-meshes.mjs';
import {softGoodsGeometries} from './soft-goods.mjs';
import {BoxGeometry,CylinderGeometry,SphereGeometry,TorusGeometry,Vector3} from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export const out=resolve(import.meta.dirname,'../../public/assets/station-kit');
const views=['front','right','top'];
const plane={front:['x','y','w','h'],right:['z','y','d','h'],top:['x','z','w','d']};
const scale={x:0,y:1,z:2,w:0,h:1,d:2};
const round=v=>Math.round(v*1e7)/1e7;
// Engineering projections of authored geometry, not independent concept art.
// Geometry is projected BEFORE export; exported GLB renders belong only in review-v2.
const sheetGeometryCache=new Map();
function sheetGeometry(shape){
 if(referenceMeshes.has(shape))return referenceMeshes.get(shape);
 if(aftermathGeometries.has(shape))return aftermathGeometries.get(shape);
 if(softGoodsGeometries.has(shape))return softGoodsGeometries.get(shape);
 if(decayGeometries.has(shape))return decayGeometries.get(shape);
 if(semanticGeometries.has(shape))return semanticGeometries.get(shape);
 if(sheetGeometryCache.has(shape))return sheetGeometryCache.get(shape);
 let g;
 if(shape==='box')g=new RoundedBoxGeometry(1,1,1,1,.025);
 else if(shape==='oval')g=new SphereGeometry(.5,24,16);
 else if(shape.startsWith('ring')){g=new TorusGeometry(.405,.095,10,32);if(shape.endsWith('x'))g.rotateY(Math.PI/2);if(shape.endsWith('y'))g.rotateX(Math.PI/2);}
 else {g=new CylinderGeometry(.5,.5,1,32);if(shape.endsWith('x'))g.rotateZ(Math.PI/2);if(shape.endsWith('z'))g.rotateX(Math.PI/2);}
 g.computeBoundingBox();const size=g.boundingBox.getSize(new Vector3());g.scale(1/size.x,1/size.y,1/size.z);g.computeBoundingBox();sheetGeometryCache.set(shape,g);return g;
}
export function sheet(plan){
 const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
 const authored=plan.parts.map(p=>{
  const g=sheetGeometry(p.shape),pos=g.attributes.position,idx=g.index;
  const [x,y,w,h]=p.front,[z,,d]=p.right,c=Math.cos(p.angle||0),s=Math.sin(p.angle||0),vertices=[];
  for(let i=0;i<pos.count;i++){const px=pos.getX(i)*w,py=pos.getY(i)*h;vertices.push([x+px*c-py*s,y+px*s+py*c,z+pos.getZ(i)*d]);}
  return {p,vertices,indices:idx?Array.from(idx.array):vertices.map((_,i)=>i)};
 });
 const mins=[Infinity,Infinity,Infinity],maxs=[-Infinity,-Infinity,-Infinity];
 for(const a of authored)for(const v of a.vertices)for(let k=0;k<3;k++){mins[k]=Math.min(mins[k],v[k]);maxs[k]=Math.max(maxs[k],v[k]);}
 const actual=maxs.map((v,k)=>v-mins[k]),factor=260/Math.max(...actual),mid=mins.map((v,k)=>(v+maxs[k])/2);
 const project=(v,i)=>i===0?[v[0]-mid[0],-(v[1]-mid[1])]:i===1?[-(v[2]-mid[2]),-(v[1]-mid[1])]:[v[0]-mid[0],v[2]-mid[2]];
 const cells=views.map((view,i)=>{
  const depthAxis=[2,0,1][i];
  const ordered=[...authored].sort((a,b)=>a.vertices.reduce((s,v)=>s+v[depthAxis],0)/a.vertices.length-b.vertices.reduce((s,v)=>s+v[depthAxis],0)/b.vertices.length);
  const shapes=ordered.map(({p,vertices,indices})=>{
   // Collect boundaries of facing triangles. Internal triangle edges cancel by
   // projected endpoints, preserving real holes and thick Voronoi cut outlines.
   const edges=new Map(),key=v=>v.map(x=>Math.round(x*1e7)).join(',');
   const projected=vertices.map(v=>project(v,i));
   for(let t=0;t<indices.length;t+=3){
    let tri=[projected[indices[t]],projected[indices[t+1]],projected[indices[t+2]]];
    const area=(tri[1][0]-tri[0][0])*(tri[2][1]-tri[0][1])-(tri[1][1]-tri[0][1])*(tri[2][0]-tri[0][0]);
    if(area>=-1e-12)continue;
    for(let j=0;j<3;j++){const a=tri[j],b=tri[(j+1)%3],ka=key(a),kb=key(b),edge=ka<kb?ka+'|'+kb:kb+'|'+ka;if(edges.has(edge))edges.delete(edge);else edges.set(edge,{a,b,ka,kb});}
   }
   const outgoing=new Map();for(const e of edges.values()){if(!outgoing.has(e.ka))outgoing.set(e.ka,[]);outgoing.get(e.ka).push(e);}
   const remaining=new Set(edges.values()),paths=[];
   const point=v=>(180+v[0]*factor).toFixed(2)+' '+(155+v[1]*factor).toFixed(2);
   while(remaining.size){const start=remaining.values().next().value;let edge=start;const loop=['M'+point(edge.a)];let guard=0;
    while(edge&&remaining.has(edge)&&guard++<=edges.size){remaining.delete(edge);loop.push('L'+point(edge.b));if(edge.kb===start.ka)break;edge=(outgoing.get(edge.kb)||[]).find(e=>remaining.has(e));}
    if(edge?.kb===start.ka)loop.push('Z');paths.push(loop.join(' '));
   }
   const fill=p.material==='glass'?'#aec8ca':palette[p.material]||'#747970';
   return '<path data-part="'+escape(p.part)+'" data-shape="'+escape(p.shape)+'" d="'+paths.join(' ')+'" fill="'+fill+'" fill-rule="evenodd" stroke="#343d38" stroke-width=".55" stroke-linejoin="round"/>';
  }).join('');
  return '<g transform="translate('+i*360+' 0)"><path d="M0 0V330" stroke="#b1b8ae"/>'+shapes+'<text x="180" y="320" text-anchor="middle">'+['正视 FRONT','右视 RIGHT','俯视 TOP'][i]+'</text></g>';
 }).join('');
 return '<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="390" viewBox="0 0 1080 390"><rect width="1080" height="390" fill="#e8e7e1"/><g font-family="sans-serif" font-size="13" fill="#263132">'+cells+'<text x="16" y="354">'+escape(plan.label)+' / '+escape(plan.id)+' · authored W/H/D '+plan.size.map(v=>Math.round(v*1000)).join(' / ')+' mm</text><text x="16" y="378">Geometry envelope W/H/D '+actual.map(v=>Math.round(v*1000)).join(' / ')+' mm · common scale · engineering design, not model acceptance</text></g></svg>';
}

export function draft({write=true}={}){
 const ids=new Set(),plans=[];
 for(const sub of ['views','models'])mkdirSync(join(out,sub),{recursive:true});
 for(const {parts,...asset} of designs){
  if(ids.has(asset.id))throw Error('duplicate '+asset.id);ids.add(asset.id);
  const plan={...asset,parts:parts.map(p=>{
   const result={part:p.name,shape:p.shape,material:p.mat,angle:p.angle};
   for(const view of views)result[view]=plane[view].map(key=>round(p[key]*asset.size[scale[key]]));
   return result;
  })};plans.push(plan);
  if(write)writeFileSync(join(out,'views',asset.id+'.svg'),sheet(plan));
 }
 if(write)writeFileSync(join(out,'projections.json'),JSON.stringify(plans));return plans;
}


