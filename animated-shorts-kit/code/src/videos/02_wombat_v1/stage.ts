// Street-crossing rescue. All character and vehicle paths are keyed to the six narration beats.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export type BasketP = {p: V3; ry?: number; roll?: number; broken?: boolean; fruit?: number; spin?: number; spilled?: boolean};
export type PhoneP = {p: V3; ry?: number; tilt?: number};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; basket?: BasketP; phones: PhoneP[]};
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
const mix=(a:number,b:number,t:number)=>a+(b-a)*clamp(t);
export function stage(f: number): Stage {
  const s=shotAt(f), lf=s.lf, t=clamp(lf/Math.max(1,s.len)), P:PersonP[]=[], K:CarP[]=[], Mt:MeterP[]=[], phones:PhoneP[]=[];
  const crowd=(ashamed=false,sideSpread=false)=>{
    const zs=sideSpread?[5.6,6.4,7.2]:[5.8,5.8,5.8];
    P.push(
      {who:'shopper',p:[-2.8,0,zs[0]],...seq(lf,[[0,ashamed?'shrug':'point',ashamed?'happy':'worried']]),gaze:[3,1,8]},
      {who:'shopper2',p:[0,0,zs[1]],...seq(lf,[[0,ashamed?'slump':'point','worried']]),gaze:[3.5,1,8]},
      {who:'man',p:[2.8,0,zs[2]],...seq(lf,[[0,ashamed?'shrug':'point',ashamed?'happy':'worried']]),gaze:[4,1,8]}
    );
    phones.push({p:[-2.55,ashamed?0.92:1.25,zs[0]+0.15],ry:-0.16,tilt:ashamed?0.12:-0.22});
    phones.push({p:[3.05,ashamed?0.92:1.25,zs[2]+0.15],ry:0.12,tilt:ashamed?0.12:-0.22});
  };
  switch(s.name){
    case 'hook': {
      P.push({who:'youngman',p:[mix(-1.4,0.3,t),0,mix(8.0,7.7,t)],view:'side',pace:0.8,...seq(lf,[[0,'run','worried']]),gaze:[3.2,1,8]});
      P.push({who:'grandma',p:[2.25,0,6.4],...seq(lf,[[0,'lookSide','worried']]),gaze:[8,1,11]});
      crowd(false,true); break;
    }
    case 'setup': {
      P.push({who:'youngman',p:[mix(0.3,2.4,t),0,mix(7.7,8.2,t)],view:'side',pace:0.75,...seq(lf,[[0,'run','worried']]),gaze:[4,1,8]});
      P.push({who:'grandma',p:[mix(2.25,3.25,t),0,mix(6.4,7.5,t)],...seq(lf,[[0,'stumble','worried'],[85,'lookSide','worried']]),gaze:[8,1,11]});
      K.push({p:[9.2,0,11.7],ry:Math.PI,col:'#b84b3d'}); crowd(false); break;
    }
    case 'pressure': {
      P.push({who:'youngman',p:[mix(2.4,4.0,t),0,mix(8.2,8.9,t)],view:'side',pace:0.78,...seq(lf,[[0,'run','worried']]),gaze:[4.2,1,8]});
      P.push({who:'grandma',p:[mix(3.25,4.0,t),0,mix(7.5,8.0,t)],...seq(lf,[[0,'stumble','worried']]),gaze:[8,1,11]});
      K.push({p:[mix(9.2,8.2,t),0,mix(11.7,11.2,t)],ry:Math.PI,col:'#b84b3d'}); crowd(false); break;
    }
    case 'rescue': {
      P.push({who:'youngman',p:[mix(4.0,4.3,t),0,mix(8.9,8.4,t)],view:'side',pace:0.72,...seq(lf,[[0,'run','worried'],[72,'push','worried'],[142,'present','happy']]),gaze:[4.0,1,7.8]});
      P.push({who:'grandma',p:[mix(4.0,3.4,t),0,mix(8.0,7.4,t)],...seq(lf,[[0,'stumble','worried'],[105,'lookSide','worried']]),gaze:[4.2,1,8.3]});
      K.push({p:[mix(8.2,7.4,t),0,mix(11.2,10.8,t)],ry:Math.PI,col:'#b84b3d'}); break;
    }
    case 'reveal': {
      P.push({who:'youngman',p:[mix(4.3,4.8,t),0,mix(8.4,7.6,t)],...seq(lf,[[0,'present','worried'],[65,'proud','happy']]),gaze:[3.5,1,7.4]});
      P.push({who:'grandma',p:[3.4,0,7.4],...seq(lf,[[0,'lookSide','worried'],[70,'cheer','happy']]),gaze:[4.8,1,7.6]});
      K.push({p:[7.4,0,10.8],ry:Math.PI,col:'#b84b3d'}); crowd(true); break;
    }
    case 'payoff': {
      P.push({who:'youngman',p:[4.8,0,7.6],...seq(lf,[[0,'idle','happy'],[70,'wave','happy']]),gaze:[3.4,1,7.4]});
      P.push({who:'grandma',p:[3.4,0,7.4],...seq(lf,[[0,'cheer','happy'],[75,'idle','happy']]),gaze:[4.8,1,7.6]});
      K.push({p:[7.4,0,10.8],ry:Math.PI,col:'#b84b3d'}); crowd(true); break;
    }
    default: {
      P.push({who:'youngman',p:[-0.6,0,7.4],act:'idle',expr:'neutral'});
      P.push({who:'grandma',p:[0.8,0,7.6],act:'idle',expr:'neutral'});
    }
  }
  autoGaze(P,Mt);
  return {people:P,carts:[],extra:[],cars:K,meters:Mt,things:{},clock:9+f/30/120,nStoryCars:K.length,phones};
}
