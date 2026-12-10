// Story staging for the basket-rescue short. Frame ranges are provisional until real narration is generated.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type BasketP = {p: V3; ry?: number; roll?: number; broken?: boolean; fruit?: number; spin?: number};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; basket?: BasketP};
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
const mix=(a:number,b:number,t:number)=>a+(b-a)*clamp(t);
export function stage(f: number): Stage {
  const s=shotAt(f), lf=s.lf, P:PersonP[]=[], K:CarP[]=[], Mt:MeterP[]=[];
  // Background traffic stays behind the action lane.
  K.push({p:[6.75,0,9.45],ry:Math.PI,col:'#2f4f6a'},{p:[-6.75,0,9.45],ry:Math.PI,col:'#a8443a'});
  let basket:BasketP|undefined;
  switch(s.name){
    case 'hook': {
      const t=lf/120;
      P.push({who:'youngman',p:[mix(-3.0,-0.2,t),0,7.0],...seq(lf,[[0,'walk','worried'],[55,'walk','worried'],[95,'lookSide','worried']])});
      P.push({who:'grandma',p:[2.2,0,7.7],...seq(lf,[[0,'tired','worried'],[55,'slump','worried']]),gaze:'youngman'});
      basket={p:[mix(-0.1,0.8,t),0.18,7.2],ry:0.2,fruit:5,spin:lf*0.035};
      break;
    }
    case 'setup': {
      const t=lf/150;
      P.push({who:'youngman',p:[mix(-0.2,-1.3,t),0,7.0],...seq(lf,[[0,'lookSide','worried'],[35,'think','worried'],[105,'point','worried']])});
      P.push({who:'grandma',p:[2.0,0,7.7],...seq(lf,[[0,'slump','worried'],[65,'tired','worried']])});
      basket={p:[mix(0.9,2.8,t),0.12,7.15],ry:mix(0,1.4,t),roll:mix(0,0.45,t),broken:true,fruit:4,spin:lf*0.06};
      break;
    }
    case 'pressure': {
      const t=lf/300;
      P.push({who:'youngman',p:[mix(-1.3,2.1,t),0,mix(7.0,8.1,t)],...seq(lf,[[0,'walk','worried'],[70,'walk','worried'],[210,'tiredWalk','worried']])});
      P.push({who:'grandma',p:[2.0,0,7.7],...seq(lf,[[0,'lookSide','worried'],[80,'think','worried']])});
      basket={p:[mix(2.8,5.0,t),0.12,7.15],ry:1.4,roll:mix(0.45,1.2,t),broken:true,fruit:4,spin:lf*0.09};
      break;
    }
    case 'rescue': {
      const t=lf/210;
      P.push({who:'youngman',p:[mix(2.1,4.1,t),0,mix(8.1,8.8,t)],...seq(lf,[[0,'walk','worried'],[45,'pull','worried'],[90,'slump','worried'],[145,'proud','relieved']])});
      P.push({who:'grandma',p:[2.0,0,7.7],...seq(lf,[[0,'lookSide','worried'],[100,'lookSide','worried']])});
      basket={p:[mix(5.0,4.25,t),0.1,mix(7.15,8.55,t)],ry:1.2,roll:mix(1.2,0.05,t),broken:true,fruit:3,spin:lf*0.12};
      // A story vehicle approaches only in the distant lane; it never intersects the actors.
      K.push({p:[mix(7.2,5.8,t),0,11.8],ry:Math.PI,col:'#b84b3d'});
      break;
    }
    case 'reveal': {
      const t=lf/150;
      P.push({who:'youngman',p:[4.1,0,8.8],...seq(lf,[[0,'present','worried'],[55,'present','happy'],[105,'shrug','happy']])});
      P.push({who:'grandma',p:[2.1,0,7.8],...seq(lf,[[0,'lookSide','worried'],[60,'present','happy'],[110,'cheer','happy']])});
      basket={p:[mix(4.2,2.7,t),0.1,8.55],ry:0,broken:true,fruit:3};
      break;
    }
    case 'payoff': {
      P.push({who:'youngman',p:[3.8,0,8.7],...seq(lf,[[0,'idle','happy'],[65,'wave','happy']])});
      P.push({who:'grandma',p:[2.2,0,7.8],...seq(lf,[[0,'cheer','happy'],[75,'idle','happy']])});
      basket={p:[2.65,0.1,8.55],ry:0,broken:true,fruit:3};
      break;
    }
    default: {
      P.push({who:'youngman',p:[-0.6,0,7.4],act:'idle',expr:'neutral'});
      P.push({who:'grandma',p:[0.8,0,7.6],act:'idle',expr:'neutral'});
    }
  }
  autoGaze(P,Mt);
  return {people:P,carts:[],extra:[],cars:K,meters:Mt,things:{},clock:9+f/30/120,nStoryCars:K.length,basket};
}
