// Dynamic cinematic camera plan for the current short.
// Every beat changes framing or camera position; continuous moves bridge the keys.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS:Props={};
export const TAKES:Take[]=[
 {name:'hook',why:'Track the runner with a lateral move, then whip-reframe the crowd reaction.',keys:[
  K(R.hook,'youngman','EWS',-90,16,42,{push:1.04,pan:true,track:7}),
  K(R.hook+1.4,['youngman','shopper','shopper2','man'],'WS',-90,7,40,{move:'whip',lead:0.12,dur:0.42,push:1.02,pan:true,smooth:2}),
  K(R.hook+3.0,['shopper','shopper2','man'],'MS',-90,8,38,{move:'arc',lead:0.18,dur:0.8,push:1.03,smooth:4})]},
 {name:'setup',why:'Dolly toward the stumble, then pan-track the runner crossing the frame.',keys:[
  K(R.setup,'grandma','MS',-24,5,40,{push:1.02,track:6}),
  K(R.setup+1.2,'grandma','MCU',-12,11,34,{move:'dolly',lead:0.18,dur:0.65,push:1.04}),
  K(R.setup+2.6,'youngman','FS',-90,7,38,{move:'whip',lead:0.14,dur:0.38,push:1.05,pan:true,smooth:2})]},
 {name:'pressure',why:'Orbit the rolling basket and pull back to reveal the approaching car.',keys:[
  K(R.pressure,['youngman','grandma'],'FS',-8,5,42,{push:1.03,track:6}),
  K(R.pressure+1.3,['youngman'],'MS',-18,4,38,{move:'arc',lead:0.2,dur:0.9,push:1.1}),
  K(R.pressure+2.7,['youngman','grandma'],'WS',-145,12,44,{move:'pullpush',lead:0.25,dur:0.8,push:0.96,pan:true})]},
 {name:'rescue',why:'Low tracking move follows the lunge, then a fast reframe catches the stop.',keys:[
  K(R.rescue,'youngman','WS',-90,5,40,{push:1.02,track:5}),
  K(R.rescue+1.2,'youngman','FS',-90,4,38,{move:'dolly',lead:0.22,dur:0.65,push:1.04,smooth:3}),
  K(R.rescue+2.7,['youngman','grandma'],'MS',18,8,40,{move:'arc',lead:0.2,dur:0.9,push:1.05})]},
 {name:'reveal',why:'Push into the reveal, then orbit the handoff for an emotional two-shot.',keys:[
  K(R.reveal,'youngman','CU',-12,3,34,{push:1.08,track:5}),
  K(R.reveal+1.3,'youngman','ECU',-4,5,30,{move:'dolly',lead:0.15,dur:0.7,push:1.12,ecu:true}),
  K(R.reveal+2.5,['youngman','grandma'],'MS',16,5,40,{move:'arc',lead:0.2,dur:0.9,push:1.06})]},
 {name:'payoff',why:'A gentle moving two-shot, then a final pull-back that gives the scene breathing room.',keys:[
  K(R.payoff,['youngman','grandma'],'MS',28,6,40,{push:1.04,track:7}),
  K(R.payoff+1.5,['youngman','grandma'],'MS',-10,5,38,{move:'arc',lead:0.18,dur:1.0,push:1.08}),
  K(R.payoff+3.0,['youngman','grandma','shopper','shopper2','man'],'WS',-90,10,44,{move:'pullpush',lead:0.2,dur:0.9,push:0.96,pan:true})]}
];
export const KICKS:Kick[]=[];
export const WHIPS:Whip[]=[];
export const FLASHES:Flash[]=[];
