import {design,b,c,e,ring,legs,shelves,cabinet,part} from './designs.mjs';
const soft=(name,shape,mat,x,y,z,w,h,d)=>part(name,shape,mat,x,y,z,w,h,d);
const fabric=m=>['blue','black','white','green','gray','olive'].includes(m)?'fabric-'+m:m;
const forms={
 slab(m){b('panel',m,0,.5,0,1,1,1)},
 trim(m){b('web',m,0,.5,-.37,1,1,.26);b('return',m,0,.08,0,1,.16,1)},
 frame(m){for(const x of [-.47,.47])b('jamb',m,x,.5,0,.06,1,1);b('head',m,0,.97,0,.94,.06,1);},
 glass(m){forms.frame('iron');b('glazing',m,0,.50,0,.88,.88,.16);b('sill','steel',0,.03,0,1,.06,1)},
 door(m){b('leaf',m,0,.50,0,.98,1,.54);b('kick','steel',0,.08,.28,.94,.14,.05);b('lever','steel',.32,.48,.39,.18,.025,.20);},
 grid(m){b('rim',m,0,.25,0,1,.50,1);for(let i=0;i<11;i++)b('slat','iron',-.46+i*.092,.74,0,.036,.49,.91)},
 duct(m){b('duct',m,0,.5,0,.96,.84,.98);for(const x of [-.48,.48])b('flange','iron',x,.5,0,.035,1,1)},
 pipe(m){c('barrel',m,0,.5,0,.96,.8,.8,'x');for(const x of [-.47,.47])c('flange','steel',x,.5,0,.06,1,1,'x')},
 tube(m){c('tube',m,0,.5,0,.76,.94,.76);c('base','iron',0,.03,0,1,.06,1)},
 disk(m){c('rim','iron',0,.5,0,1,1,.7,'z');c('face',m,0,.5,.38,.90,.9,.16,'z')},
 ring(m){ring('loop',m,0,.5,0,1,1,1)},
 panel(m){b('back','iron',0,.50,-.2,1,1,.55);b('face',m,0,.50,.14,.94,.89,.19);for(const x of [-.43,.43])for(const y of [.1,.90])c('pin','steel',x,y,.28,.032,.032,.09,'z')},
 lamp(m){b('housing','iron',0,.70,0,1,.60,1);b('diffuser',m,0,.29,0,.94,.57,.9)},
 shelf(m){shelves(4,m)},cab(m){cabinet(m)},table(m){legs(.94);b('top',m,0,.97,0,1,.06,1);for(const z of [-.43,.43])b('apron','iron',0,.90,z,.87,.07,.03);for(const x of [-.43,.43])for(const z of [-.43,.43])c('top-fastener','steel',x,.998,z,.012,.004,.018)},
 chair(m){legs(.44);b('seat',m,0,.47,0,.99,.1,1);b('back',m,0,.76,-.43,.99,.48,.12)},
 couch(m){m=fabric(m);
  for(const x of [-.39,.39])for(const z of [-.34,.34])b('foot','oak',x,.065,z,.067,.13,.075);
  b('webbed-frame','oak',0,.19,0,.88,.17,.84);
  soft('back-upholstery','soft-back',m,0,.65,-.36,.98,.70,.26);
  for(const x of [-.445,.445]){soft('rounded-arm','soft-back',m,x,.45,.0,.115,.57,.98);c('front-piping','cloth',x,.47,.445,.013,.46,.016);}
  for(const [x,y] of [[-.225,.37],[.225,.355]]){soft('compressed-seat','soft-seat',m,x,y,.06,.46,.24,.83);b('seat-piping','cloth',x,y-.04,.442,.42,.012,.016);soft('back-cushion','soft-back',m,x,.68,-.205,.45,.48,.19);}
  for(const x of [-.225,.225])for(const y of [.60,.76])e('tuft-button','cloth',x,y,-.102,.019,.025,.014);
 },
 bed(m){m=fabric(m);
  for(const x of [-.44,.44])for(const z of [-.45,.45])b('bed-leg','iron',x,.18,z,.055,.36,.028);
  for(const x of [-.46,.46])b('side-rail','iron',x,.37,0,.05,.12,1);
  for(const z of [-.47,.47])b('end-rail','iron',0,.37,z,.97,.12,.035);
  for(let i=0;i<13;i++)b('bed-slat','oak',0,.40,-.44+i*.073,.90,.028,.045);
  soft('mattress','soft-seat','cloth',0,.56,0,.97,.26,.99);
  for(const x of [-.466,.466])b('mattress-welt','cloth',x,.59,0,.016,.023,.93);
  // One connected closed cloth shell; no separate pointed fold primitives.
  soft('continuous-quilt','soft-quilt',m,0,.725,.135,.98,.105,.70);
  soft('pillow','soft-seat','fabric-white',-.045,.80,-.34,.73,.21,.25);b('pillow-seam','cloth',-.045,.80,-.459,.62,.012,.006);
 },
 tray(m){b('bottom',m,0,.055,0,1,.11,1);for(const x of [-.475,.475])b('side',m,x,.5,0,.05,1,1);for(const z of [-.475,.475])b('edge',m,0,.5,z,.9,1,.05)},
 bin(m){forms.tray(m);b('lid',m,0,.97,0,1,.06,1);b('grip','black',0,.84,.51,.35,.06,.05)},
 sink(m){m=m==='white'?'ceramic':m;
  soft('basin-shell','container-sink',m,0,.5,0,1,1,1);
  ring('drain-flange','steel',0,.165,0,.091,.024,.112,'y');
  c('drain-throat','black',0,.035,0,.065,.018,.080);
  c('spout-post','steel',.3,1.18,-.43,.05,.39,.06);b('spout','steel',.3,1.36,-.28,.05,.05,.33);
 },
 reel(m){for(const x of [-.46,.46])c('cheek','red',x,.5,0,.075,1,1,'x');for(let i=0;i<10;i++)c('wrap',m,-.4+i*.089,.5,0,.085,.88,.88,'x')},
 machine(m){b('case',m,0,.5,0,1,1,.88);c('hatch','iron',0,.44,.45,.68,.62,.09,'z');c('window','glass',0,.44,.51,.48,.46,.05,'z');b('control','black',-.17,.85,.46,.46,.09,.04);c('dial','steel',.34,.85,.47,.10,.09,.05,'z')},
 appliance(m){b('case',m,0,.5,0,1,1,.9);b('front',m,0,.46,.46,.93,.84,.03);b('pull','iron',-.35,.58,.50,.044,.41,.05);b('display','black',.18,.86,.49,.32,.075,.04)},
 bottle(m){c('body',m,0,.40,0,1,.80,1);e('shoulder',m,0,.78,0,1,.24,1);c('neck',m,0,.91,0,.37,.15,.37);c('cap','black',0,.98,0,.43,.04,.43)},
 can(m){c('shell',m,0,.50,0,.96,.96,.96);for(const y of [.025,.975])c('rim','steel',0,y,0,1,.05,1)},
 air(m){e('tank',m,0,.51,0,1,.98,1);c('valve','brass',0,.96,0,.27,.08,.32);c('band','iron',0,.4,0,1,.09,1)},
 bag(m){e('soft-body',m,0,.42,0,1,.84,1);b('zip','black',0,.64,.39,.69,.038,.09);ring('strap','rubber',0,.81,0,.48,.37,.18)},
 folded(m){m=fabric(m);for(let i=0;i<4;i++)b('fold',m,(i%2)*.015,(i+.5)/4,0,.97,.24,.96-i*.014)},
 book(m){b('pages','paper',0,.50,0,.96,.88,.97);for(const y of [.035,.965])b('cover',m,0,y,0,1,.07,1);b('spine',m,-.475,.5,0,.05,1,1)},
 tool(m){b('shaft','steel',0,.52,0,.23,.75,.40);e('grip',m,0,.23,0,.47,.46,.72);b('head','steel',0,.92,0,1,.16,1)},
 hook(m){b('foot',m,0,.73,-.4,.7,.54,.2);b('arm',m,0,.32,0,.23,.2,.85);b('lip',m,0,.47,.39,.23,.49,.21)},
 screen(m){b('bezel','black',0,.66,0,1,.66,.19);b('screen',m,0,.66,.1,.93,.57,.02);b('neck','iron',0,.26,0,.13,.36,.14);b('foot','iron',0,.045,0,.55,.09,.66)},
 gear(m){e('garment',m,0,.51,0,.70,.92,.91);for(const x of [-.38,.38]){e('sleeve',m,x,.53,0,.24,.72,.65);b('reflector','amber',x,.29,.22,.18,.065,.08)}b('hem-stripe','amber',0,.26,.40,.56,.065,.08);b('zip','black',0,.56,.46,.025,.66,.06)},
 boots(m){for(const x of [-.255,.255]){e('toe',m,x,.21,.08,.49,.42,.85);c('upper',m,x,.55,-.18,.44,.90,.55);c('collar','cloth',x,.96,-.18,.46,.08,.58)}},
 helmet(m){e('crown',m,0,.53,0,.85,.87,.86);e('brim',m,0,.14,0,1,.15,1);b('shield','brass',0,.55,.4,.32,.4,.08)},
 clock(m){forms.disk(m);b('hour','black',.09,.52,.48,.23,.035,.04);b('minute','black',0,.66,.48,.025,.33,.04)},
 trolley(m){for(const x of [-.45,.45])for(const z of [-.35,.35])c('caster','rubber',x,.12,z,.1,.24,.22,'x');b('deck',m,0,.28,0,1,.1,1);for(const x of [-.43,.43])b('upright','steel',x,.64,-.42,.045,.7,.05);b('handle','rubber',0,.97,-.42,.89,.06,.08)},
 light(m){c('case',m,0,.5,0,.72,.76,.72);c('rim','iron',0,.85,0,1,.25,1);c('lens','white',0,.98,0,.89,.04,.89)},
 cloth(m){m=fabric(m);e('fabric',m,0,.48,0,1,.94,1)},
 sign(m){b('board',m,0,.5,0,1,1,.62);b('stripe','iron',0,.64,.34,.75,.045,.06);b('line','iron',-.12,.44,.34,.51,.035,.06)},
};
export function batch(group,form,material,size,items,host='floor'){
 for(const entry of items.split('|')){const [id,label]=entry.split(':');design(id,label,group,size,()=>forms[form](material),host);}
}
export {forms};
