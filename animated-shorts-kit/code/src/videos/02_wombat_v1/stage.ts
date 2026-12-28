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
   // The woman keeps walking after the drop; do not leave her frozen during the loss beat.
   P.push({who:'shopper',p:[mix(2.2,2.8,t),0,mix(7.1,7.5,t)],...seq(lf,[[0,'walk','neutral'],[72,'walk','worried']]),gaze:[2,1,8]});
   P.push({who:'youngman',p:[mix(-1.35,-0.75,t),0,8.2],view:'side',pace:0.78,...seq(lf,[[0,'walk','neutral'],[48,'lookSide','worried']]),gaze:[2,1,7]});
   phone(1.4,7.3,0.34); break;
  case 'setup':
   // Continue the same screen-space departure established in the hook.
   P.push({who:'shopper',p:[mix(2.8,3.6,t),0,mix(7.5,8.0,t)],...seq(lf,[[0,'walk','neutral'],[60,'walk','neutral']]),gaze:[2,1,8]});
   P.push({who:'youngman',p:[mix(-0.75,-0.5,t),0,mix(8.2,7.8,t)],view:'side',pace:0.82,...seq(lf,[[0,'walk','worried']]),gaze:[2,1,7]});
   phone(mix(1.4,0.1,t),7.3,0.34); break;
  case 'pressure':
   // She is now visibly several steps ahead while the young man reaches the phone.
   P.push({who:'shopper',p:[mix(3.6,4.0,t),0,mix(8.0,8.3,t)],...seq(lf,[[0,'walk','neutral'],[105,'walk','neutral']]),gaze:[2,1,8]});
   P.push({who:'youngman',p:[mix(-0.5,-0.55,t),0,7.8],view:'side',pace:0.78,...seq(lf,[[0,'lookSide','worried'],[105,'reach','worried']]),gaze:[1,1,7.2]});
   phone(mix(0.1,-0.8,t),7.3,0.52); break;
  case 'rescue':
   // Hold her at the pressure-beat endpoint until she turns back in the reveal.
   P.push({who:'shopper',p:[4.0,0,8.3],...seq(lf,[[0,'idle','neutral']]),gaze:[0.4,1,7.4]});
   P.push({who:'youngman',p:[mix(-0.55,0.1,t),0,7.8],view:'side',...seq(lf,[[0,'reach','worried'],[72,'present','happy']]),gaze:[1,1,7.2]});
   // Start on the pavement at the end of pressure; lift only after the reach.
   { const lift=clamp((t-0.22)/0.58);
     phone(mix(-0.8,0.1,lift),7.3,mix(0.52,0.12,lift),mix(0.06,1.42,lift)); }
   break;
  case 'reveal':
   // On hearing the call, she turns and returns toward the young man.
   P.push({who:'shopper',p:[mix(4.0,1.1,t),0,mix(8.3,7.1,t)],...seq(lf,[[0,'lookSide','worried'],[68,'cheer','happy']]),gaze:[0.4,1,7.4]});
   P.push({who:'youngman',p:[0.1,0,7.8],...seq(lf,[[0,'wave','happy'],[70,'present','happy']]),gaze:[1,1,7.2]});
   phone(0.1,7.3,0.12,1.42); break;
  case 'payoff':
   P.push({who:'shopper',p:[1.1,0,7.1],...seq(lf,[[0,'cheer','happy'],[78,'idle','happy']]),gaze:[0.2,1,7.4]});
   P.push({who:'youngman',p:[0.1,0,7.8],...seq(lf,[[0,'present','happy'],[65,'wave','happy']]),gaze:[1,1,7.2]});
   // Continue the presentation from reveal, then move toward the recipient.
   phone(mix(0.1,1.0,t),mix(7.3,7.2,t),mix(0.12,0,t),mix(1.42,1.15,t)); break;
  default:
   P.push({who:'youngman',p:[0,0,7.5],act:'idle',expr:'neutral'});
   P.push({who:'shopper',p:[1.5,0,7.5],act:'idle',expr:'neutral'});
 }
 const meters:MeterP[]=[];
 autoGaze(P,meters);
 return {people:P,carts:[],extra:[],cars:[],meters,things:{},clock:9+f/30/120,nStoryCars:0,phones};
}