import {designs,design,b,c,ring} from './designs.mjs';
// Load after catalog/specials/details/variants. Physical structures only; graphics
// are supplied by information-surfaces.mjs through the graphic-face part interface.
function replace(id,recipe,size){const i=designs.findIndex(a=>a.id===id);if(i<0)throw Error('Missing information prop '+id);const old=designs[i];designs.splice(i,1);design(id,old.label,old.group,size||old.size,recipe,old.host);const a=designs.at(-1);a.designIntent=old.designIntent;return a;}
replace('radio',()=>{
 b('chassis','black',0,.45,-.04,1,.82,.86);b('front-bezel','iron',0,.46,.412,.96,.76,.05);
 for(let i=0;i<11;i++)b('speaker-slot','black',-.31+i*.028,.48,.447,.014,.47,.014);
 b('display-recess','black',.17,.65,.447,.43,.25,.016);b('graphic-face','paper',.17,.65,.459,.39,.20,.008);
 for(const x of [.08,.32]){c('rotary-knob','black',x,.29,.47,.09,.23,.085,'z');b('knob-index','white',x,.35,.517,.012,.055,.007);}
 for(const x of [-.40,.40])b('rubber-foot','rubber',x,.03,-.05,.12,.06,.52);
 for(let i=0;i<5;i++)b('top-vent','iron',-.23+i*.11,.865,-.08,.05,.009,.36);
 c('headphone-jack','black',-.02,.28,.47,.038,.09,.03,'z');
});
replace('printer',()=>{
 b('lower-body','gray',0,.30,-.08,.96,.60,.82);b('rear-paper-feed','gray',0,.66,-.36,.91,.60,.23);
 b('scanner-lid','white',0,.91,-.05,1,.16,.84);b('lid-seam','black',0,.82,.11,.95,.014,.47);
 b('output-recess','black',0,.44,.35,.73,.21,.035);b('output-tray','gray',0,.24,.38,.78,.045,.24);
 b('paper-stack','paper',-.03,.275,.36,.52,.02,.25);
 b('control-bezel','black',.28,.68,.34,.32,.19,.045);b('graphic-face','paper',.25,.70,.369,.20,.11,.009);
 for(const x of [.38,.43])c('control-button','iron',x,.66,.38,.034,.06,.02,'z');
 for(const x of [-.40,.40])b('foot','rubber',x,.025,-.08,.12,.05,.62);
});
replace('sockets',()=>{
 b('case-bottom','black',0,.07,0,1,.14,1);for(const x of [-.475,.475])b('case-side','black',x,.34,0,.05,.54,1);for(const z of [-.47,.47])b('case-end','black',0,.34,z,.90,.54,.06);
 for(let row=0;row<2;row++)for(let i=0;i<6;i++){const x=-.37+i*.148,z=-.24+row*.46,w=.075+i*.005,h=.47+row*.12;
 c('socket-body','steel',x,.14+h/2,z,w,h,w*1.5);ring('socket-open-rim','steel',x,.14+h,z,w,.045,w*1.5,'y');c('socket-dark-bore','black',x,.14+h-.012,z,w*.57,.018,w*.85);
 }
 b('ratchet-handle','steel',0,.22,.405,.69,.075,.045);c('ratchet-head','iron',-.34,.25,.40,.12,.16,.16);b('latch','iron',0,.28,.505,.18,.20,.035);
});
replace('stationery',()=>{
 b('tray-base','black',0,.08,0,1,.16,1);for(const x of [-.48,.48])b('tray-side','black',x,.36,0,.04,.56,.96);for(const z of [-.48,.48])b('tray-end','black',0,.36,z,.93,.56,.04);
 b('divider','iron',.17,.31,0,.025,.45,.92);
 for(let i=0;i<3;i++){const z=-.29+i*.18;c('pencil-shaft','oak',-.13,.25,z,.58,.12,.035,'x');c('pencil-ferrule','steel',.15,.25,z,.055,.13,.040,'x');c('eraser','red',.19,.25,z,.035,.12,.04,'x');}
 b('memo-paper','paper',.32,.25,-.14,.20,.18,.42);ring('paper-clip','steel',.31,.39,.26,.13,.035,.25,'y');
});
for(const id of ['photo','family-photo'])replace(id,()=>{
 b('frame-back','oak',0,.5,-.22,1,1,.45);
 for(const x of [-.455,.455])b('frame-side','oak',x,.5,.05,.09,1,.90);
 for(const y of [.045,.955])b('frame-rail','oak',0,y,.05,.82,.09,.90);
 b('mat-board','paper',0,.50,.235,.84,.84,.04);
 b('graphic-face','paper',0,.50,.263,.72,.72,.016);
 // Recess stays behind the frame front; no opaque glazing hides the image.
});
replace('calendar',()=>{
 b('back-board','oak',0,.50,-.20,1,1,.40);b('paper-pad','paper',0,.48,.035,.93,.90,.08);b('graphic-face','paper',0,.48,.083,.90,.86,.016);
 for(let i=0;i<12;i++)ring('binding-loop','iron',-.40+i*.073,.955,0,.028,.05,.75,'x');
},[.26,.32,.026]);
const labels=new Set(['chemical-label','chores','clipboard','name-strip','parts-label','poster','room-id','roster','wayfinding','zone-sign','bay-number','date-label','faded-label','glue','hose-id','id-card','incomplete-form','inspection','job-card','locker-number','magnet','map','pending-tag','restroom-sign','service-tag','exit','menu','plaque','crest']);
for(const a of designs){if(!labels.has(a.id))continue;a.parts=a.parts.filter(p=>!['stripe','line'].includes(p.name));
 const face=a.parts.find(p=>p.name==='log')||a.parts.find(p=>p.name==='lettering')||a.parts.find(p=>p.name==='face')||a.parts.find(p=>p.name==='board')||a.parts.find(p=>p.name==='name');
 if(face)face.name='graphic-face';a.graphicSurface='information-surfaces.mjs';
}
for(const id of ['steel-door','wood-door']){
 const wood=id==='wood-door',a=replace(id,()=>{
  b('door-leaf',wood?'oak':'olive',0,.50,0,1,1,.70);
  b('kick-plate','steel',0,.06,.365,.92,.11,.025);
  b('lock-escutcheon','steel',.34,.42,.37,.055,.065,.025);c('handle-spindle','steel',.34,.42,.41,.025,.012,.08,'z');b('lever','steel',.28,.42,.455,.16,.009,.025);
  for(const y of [.13,.50,.87])c('hinge-knuckle','iron',-.48,y,-.01,.035,.040,.13);
 },[.90,2.50,wood?.048:.055]);
 a.metrics={id:'ARCH-DOOR-01',measurement:'door_leaf_height',leafHeight_mm:2500,netOpeningHeight_mm:null,clearances:'TBD',note:'门扇高2500，不等于整套完成净空；安装间隙另定，不改现关门墙'};
}
const pair=replace('double-door',()=>{
 for(const x of [-.25,.25]){
  b('door-leaf','olive',x,.50,0,.497,1,.65);
  for(const xx of [x-.185,x+.185])b('vision-frame-side','iron',xx,.70,.345,.025,.24,.035);
  for(const y of [.58,.82])b('vision-frame-rail','iron',x,y,.345,.395,.012,.035);
  b('vision-glazing','glass',x,.70,.35,.35,.22,.015);b('kick-plate','steel',x,.06,.345,.46,.11,.025);b('push-plate','steel',x,.42,.37,.29,.018,.045);
 }
},[1.6,2.5,.10]);
pair.metrics={id:'ARCH-DOOR-01',measurement:'paired_leaf_height',leafHeight_mm:2500,netOpeningHeight_mm:null,clearances:'TBD',note:'普通双扇门型，非公众2800门型；1600为本库门扇组合设计宽，不承诺完成净宽'};
const jamb=replace('jamb',()=>{
 const H=2.54;for(const x of [-.47,.47])b('frame-jamb','iron',x/.98,1.25/H,0,.04/.98,2.50/H,1);
 b('frame-head','iron',0,2.52/H,0,1,.04/H,1);
},[.98,2.54,.16]);
jamb.metrics={id:'ARCH-DOOR-01',measurement:'frame_clear_opening',clearHeight_mm:2500,clearWidth_mm:900,headThickness_mm:40,outerHeight_mm:2540,outerWidth_mm:980,clearances:'TBD',note:'40mm下挂横档；有效框下净高2500。门扇装配间隙及实际通行另验'};
