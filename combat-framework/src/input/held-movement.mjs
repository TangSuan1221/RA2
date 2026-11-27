export function eventCode(e){
  if(e.code&&e.code!=='Unidentified')return e.code;
  if(/^[a-z]$/i.test(e.key??''))return 'Key'+e.key.toUpperCase();
  if(e.key==='Shift')return e.location===2?'ShiftRight':'ShiftLeft';
  if(e.key===' ')return 'Space';
  return e.key??'';
}

// Embedded browser hosts can lose keyup when focus leaves the canvas. An
// orphaned key must not remain pressed forever, or be renewed by another key.
export class HeldMovement extends Set {
  deadlines=new Map();
  press(code,repeat,now){
    if(repeat&&!this.has(code))return false;
    const held=this.has(code);this.add(code);
    if(!code.startsWith('Shift'))this.deadlines.set(code,now+(held?450:1150));
    return true;
  }
  delete(code){this.deadlines.delete(code);return super.delete(code);}
  clear(){this.deadlines.clear();super.clear();}
  expire(now){for(const [code,deadline] of this.deadlines)if(now>=deadline)this.delete(code);}
}
