import {trace} from '../character/collision.mjs';

export const autoShoulderDefaults=Object.freeze({autoShoulder:1,shoulderProbe:3,shoulderDelay:.18,shoulderCooldown:.65,shoulderResponse:8.33,aimLean:4});

// Compare the whole camera-to-reticle corridor, not just the rear spring arm.
export function shoulderClearance(center,dir,right,offset,arm,obstacles,range,radius){
  const side=right.map(v=>v*Math.sign(offset));
  const lateral=trace(center,side,Math.abs(offset),obstacles,radius).distance;
  if(lateral<Math.abs(offset)-.01)return 0;
  const pivot=center.map((v,i)=>v+right[i]*offset);
  const back=dir.map(v=>-v);
  const rear=trace(pivot,back,arm,obstacles,radius).distance;
  const origin=pivot.map((v,i)=>v-dir[i]*Math.max(0,rear-.01));
  return Math.min(rear/arm,trace(origin,dir,range+rear,obstacles,.06).distance/(range+rear));
}

export class AutoShoulder {
  constructor(){this.side=1;this.requested=1;this.pending=0;this.lock=0;}
  manual(side,settings){this.side=this.requested=side;this.pending=0;this.lock=settings.shoulderCooldown;return side;}
  update(requested,enabled,scores,settings,dt){
    if(requested!==this.requested)this.manual(requested,settings);
    this.lock=Math.max(0,this.lock-dt);
    if(!enabled||!settings.autoShoulder){this.pending=0;return this.side;}
    const current=scores[this.side],other=scores[-this.side];
    // Only switch for a meaningful, sustained improvement. Keep the chosen
    // shoulder when both sides clear, or when both sides are equally blocked.
    if(this.lock===0&&current<.8&&other>current+.2&&other>.55){
      this.pending+=dt;
      if(this.pending>=settings.shoulderDelay){this.side*=-1;this.pending=0;this.lock=settings.shoulderCooldown;}
    }else this.pending=0;
    return this.side;
  }
}
