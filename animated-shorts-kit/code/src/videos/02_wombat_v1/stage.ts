// Sidewalk lost-phone story. Character blocking and prop positions follow the six narration beats.
import {shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export type BasketP = {p: V3; ry?: number; roll?: number; broken?: boolean; fruit?: number; spin?: number; spilled?: boolean};
export type PhoneP = {p: V3; ry?: number; tilt?: number};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; basket?: BasketP; phones: PhoneP[]};
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
const mix=(a:number,b:number,t:number)=>a+(b-a)*clamp(t);
export function stage(f:number):Stage {
 const s=shotAt(f),lf=s.lf,t=clamp(lf/Math.max(1,s.len)),P:PersonP[]=[],phones:PhoneP[]=[];
 // A dropped phone rests on the pavement; only the later pickup/presentation beats lift it.
 const phone=(x:number,z:number,tilt=0,y=0.06)=>phones.push({p:[x,y,z],ry:0.12,tilt});
 switch(s.name){
  case 'hook':
   P.push({who:'shopper',p:[2.2,0,mix(7.1,6.3,t)],pace:0.42,...seq(lf,[[0,'walk','neutral'],[72,'walk','worried']]),gaze:[2,1,8]});
   P.push({who:'youngman',p:[mix(-1.35,-0.75,t),0,10.6],view:'side',pace:0.78,...seq(lf,[[0,'walk','neutral'],[48,'lookSide','worried']]),gaze:[2,1,7]});
   phone(1.4,7.3,0.34); break;
  case 'setup':
   P.push({who:'shopper',p:[2.2,0,mix(6.3,4.8,t)],pace:0.46,...seq(lf,[[0,'walk','neutral'],[60,'walk','neutral']]),gaze:[2,1,8]});
   P.push({who:'youngman',p:[mix(-0.75,-0.5,t),0,mix(10.6,7.8,t)],view:'side',pace:0.82,...seq(lf,[[0,'walk','worried']]),gaze:[2,1,7]});
   phone(mix(1.4,0.1,t),7.3,0.34); break;
  case 'pressure':
   P.push({who:'shopper',p:[2.2,0,mix(4.8,4.2,t)],pace:0.34,...seq(lf,[[0,'walk','neutral']]),gaze:[2,1,8]});
   P.push({who:'youngman',p:[mix(-0.5,-0.55,t),0,7.8],view:'side',pace:0.78,...seq(lf,[[0,'lookSide','worried'],[105,'reach','worried']]),gaze:[1,1,7.2]});
   phone(mix(0.1,-0.8,t),7.3,0.52); break;
  case 'rescue':
   { const lift=clamp((lf-30)/48), held=lf>=78, manX=mix(-0.55,0.1,t);
   P.push({who:'shopper',p:[2.2,0,mix(4.2,3.6,t)],pace:0.38,...seq(lf,[[0,'walk','neutral'],[72,'idle','neutral']]),gaze:[2,1,8]});
   P.push({who:'youngman',p:[manX,0,7.8],view:'side',heldProp:held?'phone':undefined,...seq(lf,[[0,'reach','worried'],[72,'wave','happy']]),gaze:[1,1,7.2]});
   // Keep the loose phone's horizontal path tied to the rescuer's reaching hand.
   // This prevents the prop drifting away from the wrist before it becomes hand-attached.
   if(!held) phone(manX+mix(-0.12,0.28,lift),7.5,mix(0.52,0.12,lift),mix(0.06,1.42,lift));
   }
   break;
  case 'reveal':
   P.push({who:'shopper',p:[mix(2.2,1.1,t),0,mix(3.6,5.2,t)],pace:0.58,...seq(lf,[[0,'lookSide','worried'],[42,'walk','worried'],[68,'cheer','happy']]),gaze:[0.4,1,7.4]});
   P.push({who:'youngman',p:[0.1,0,7.8],heldProp:'phone',...seq(lf,[[0,'wave','happy'],[70,'idle','happy']]),gaze:[1,1,7.2]});
   break;
  case 'payoff':
   { const handedOff=lf>=36;
   P.push({who:'shopper',p:[mix(1.1,0.95,clamp(lf/36)),0,mix(5.2,7.1,clamp(lf/36))],pace:1.08,heldProp:handedOff?'phone':undefined,...seq(lf,[[0,'run','worried'],[36,'wave','happy'],[78,'idle','happy']]),gaze:[0.2,1,7.4]});
   P.push({who:'youngman',p:[mix(0.1,-1.25,clamp((lf-42)/48)),0,mix(7.8,12.2,clamp((lf-42)/48))],heldProp:handedOff?undefined:'phone',pace:0.72,...seq(lf,[[0,'wave','happy'],[42,'walk','happy'],[78,'walk','happy']]),gaze:[1,1,7.2]});
   }
   break;
  default:
   P.push({who:'youngman',p:[0,0,7.5],act:'idle',expr:'neutral'});
   P.push({who:'shopper',p:[1.5,0,7.5],act:'idle',expr:'neutral'});
 }
 const meters:MeterP[]=[];
 autoGaze(P,meters);
 return {people:P,carts:[],extra:[],cars:[],meters,things:{},clock:9+f/30/120,nStoryCars:0,phones};
}