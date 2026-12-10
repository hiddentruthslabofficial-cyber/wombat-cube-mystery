// Story staging for the basket-rescue short. Every beat is driven by the generated voice timeline.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type BasketP = {p: V3; ry?: number; roll?: number; broken?: boolean; fruit?: number; spin?: number; spilled?: boolean};
export type PhoneP = {p: V3; ry?: number; tilt?: number};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; basket?: BasketP; phones: PhoneP[]};
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
const mix=(a:number,b:number,t:number)=>a+(b-a)*clamp(t);
export function stage(f: number): Stage {
  const s=shotAt(f), lf=s.lf, t=clamp(lf/Math.max(1,s.len)), P:PersonP[]=[], K:CarP[]=[], Mt:MeterP[]=[], phones:PhoneP[]=[];
  let basket:BasketP|undefined;
  const crowd=(ashamed=false,sideSpread=false)=>{
    const zs=sideSpread?[5.6,6.4,7.2]:[5.8,5.8,5.8];
    const people:PersonP[]=[
      {who:'shopper',p:[-2.8,0,zs[0]],...seq(lf,[[0,ashamed?'shrug':'point',ashamed?'happy':'worried']]),gaze:[0,1,7.4]},
      {who:'shopper2',p:[0,0,zs[1]],...seq(lf,[[0,ashamed?'slump':'point','worried']]),gaze:[1,1,7.2]},
      {who:'man',p:[2.8,0,zs[2]],...seq(lf,[[0,ashamed?'shrug':'point',ashamed?'happy':'worried']]),gaze:[2,1,7.4]}
    ];
    P.push(...people);
    phones.push({p:[-2.55,ashamed?0.92:1.25,zs[0]+0.15],ry:-0.16,tilt:ashamed?0.12:-0.22});
    phones.push({p:[3.05,ashamed?0.92:1.25,zs[2]+0.15],ry:0.12,tilt:ashamed?0.12:-0.22});
  };
  switch(s.name){
    case 'hook': {
      P.push({who:'youngman',p:[mix(-1.4,2.0,t),0,8.0],view:'side',...seq(lf,[[0,'run','worried']])});
      P.push({who:'grandma',p:[2.25,0,6.4],basket:lf<26,...seq(lf,[[0,'stumble','worried']])});
      basket=lf<26?undefined:{p:[mix(1.35,2.65,(lf-26)/Math.max(1,s.len-26)),0.12,7.18],ry:0.25,roll:mix(0.05,0.85,t),broken:true,fruit:4,spin:lf*0.09};
      crowd(false,true); break;
    }
    case 'setup': {
      P.push({who:'youngman',p:[mix(1.4,3.2,t),0,mix(7.0,8.4,t)],view:'side',...seq(lf,[[0,'run','worried']])});
      P.push({who:'grandma',p:[5.5,0,6.4],...seq(lf,[[0,'stumble','worried'],[95,'slump','worried']])});
      basket={p:[mix(2.65,4.35,t),0.12,mix(7.18,8.5,t)],ry:mix(0.85,1.4,t),roll:mix(0.85,1.1,t),broken:true,fruit:4,spin:lf*0.1};
      break;
    }
    case 'pressure': {
      P.push({who:'youngman',p:[mix(3.2,4.7,t),0,mix(8.4,9.45,t)],view:'side',...seq(lf,[[0,'run','worried']])});
      P.push({who:'grandma',p:[2.25,0,6.4],...seq(lf,[[0,'lookSide','worried']])});
      basket={p:[mix(4.35,5.05,t),0.12,mix(8.5,10.0,t)],ry:1.4,roll:mix(1.1,1.3,t),broken:true,fruit:4,spin:lf*0.12};
      K.push({p:[mix(9.2,8.2,t),0,mix(11.7,11.3,t)],ry:Math.PI,col:'#b84b3d'});
      crowd(false); break;
    }
    case 'rescue': {
      P.push({who:'youngman',p:[mix(4.7,4.35,t),0,mix(9.45,9.8,t)],view:'side',...seq(lf,[[0,'run','worried'],[74,'slide','worried'],[142,'present','happy']])});
      P.push({who:'grandma',p:[2.25,0,6.4],...seq(lf,[[0,'stumble','worried'],[120,'lookSide','worried']])});
      basket={p:[mix(5.05,4.35,t),0.12,mix(10.0,9.9,t)],ry:1.3,roll:mix(1.3,0.05,t),broken:true,fruit:2,spilled:true,spin:lf*0.16};
      K.push({p:[mix(8.2,7.4,t),0,mix(11.3,10.8,t)],ry:Math.PI,col:'#b84b3d'});
      break;
    }
    case 'reveal': {
      P.push({who:'youngman',p:[mix(4.35,3.8,t),0,6.4],...seq(lf,[[0,'present','worried'],[65,'present','happy']])});
      P.push({who:'grandma',p:[2.25,0,6.4],...seq(lf,[[0,'lookSide','worried'],[70,'cheer','happy']])});
      basket={p:[mix(4.35,2.75,t),0.12,6.4],ry:0,broken:true,fruit:3,spin:lf*0.03};
      crowd(true); break;
    }
    case 'payoff': {
      P.push({who:'youngman',p:[3.8,0,6.4],...seq(lf,[[0,'idle','happy'],[70,'wave','happy']])});
      P.push({who:'grandma',p:[2.25,0,6.4],...seq(lf,[[0,'cheer','happy'],[75,'idle','happy']])});
      basket={p:[2.75,0.12,6.4],ry:0,broken:true,fruit:3};
      crowd(true); break;
    }
    default: {
      P.push({who:'youngman',p:[-0.6,0,7.4],act:'idle',expr:'neutral'});
      P.push({who:'grandma',p:[0.8,0,7.6],act:'idle',expr:'neutral'});
    }
  }
  autoGaze(P,Mt);
  return {people:P,carts:[],extra:[],cars:K,meters:Mt,things:{},clock:9+f/30/120,nStoryCars:K.length,basket,phones};
}
