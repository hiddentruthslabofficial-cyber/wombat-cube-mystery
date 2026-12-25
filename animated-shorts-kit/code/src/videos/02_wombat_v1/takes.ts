// Moving camera plan for the original lost-phone sidewalk story.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, END_REAL as E} from './timeline';
export const PROPS:Props={};
export const TAKES:Take[]=[
 {name:'hook',why:'Follow the dropped phone, then rack the frame toward the woman walking away.',keys:[
  K(R.hook,'shopper','MS',-18,7,38,{push:1.05,track:5}),
  K(R.hook+0.9,'prop:phone','CU',0,62,34,{move:'dolly',lead:0.12,dur:0.55,push:1.0,track:2}),
  K(R.hook+2.0,'youngman','FS',-72,8,40,{move:'arc',lead:0.14,dur:0.65,push:1.05,track:6}),
  K(R.hook+3.2,['shopper','youngman'],'WS',-68,10,42,{move:'arc',lead:0.16,dur:0.7,push:1.02,pan:true}),
  K(R.hook+4.5,'youngman','MCU',-72,5,36,{move:'dolly',lead:0.14,dur:0.65,push:1.08})]},
 {name:'setup',why:'Push toward the young man as he notices the phone and breaks into a run.',keys:[
  K(R.setup,'youngman','MS',-90,5,40,{push:1.04,track:6}),
  K(R.setup+1.4,'youngman','FS',-90,6,40,{move:'whip',lead:0.14,dur:0.4,push:1.05,pan:true,smooth:2}),
  K(R.setup+2.8,['youngman','shopper'],'MS',180,9,42,{move:'dolly',lead:0.2,dur:0.8,push:1.02}),
  K(R.setup+4.2,'youngman','FS',-90,7,38,{move:'arc',lead:0.18,dur:0.8,push:1.05,pan:true}),
  K(R.setup+5.5,'youngman','FS',-90,5,40,{move:'dolly',lead:0.16,dur:0.28,push:1.0})]},
 {name:'pressure',why:'Track around the passing shopper as the phone skids toward the curb.',keys:[
  K(R.pressure,'youngman','MS',0,6,60,{push:1.04,track:7}),
  K(R.pressure+1.0,'prop:phone','CU',0,58,34,{move:'dolly',lead:0.12,dur:0.55,push:1.0,track:2}),
  K(R.pressure+2.1,'youngman','MCU',0,4,60,{move:'arc',lead:0.14,dur:0.65,push:1.08}),
  K(R.pressure+3.3,['youngman','shopper'],'WS',0,10,60,{move:'arc',lead:0.16,dur:0.7,push:1.02,pan:true}),
  K(R.pressure+4.5,'youngman','CU',12,4,48,{move:'whip',lead:0.12,dur:0.4,push:1.08,smooth:2}),
  K(R.pressure+5.5,'youngman','MS',-20,6,40,{move:'arc',lead:0.12,dur:0.6,push:1.04})]},
 {name:'rescue',why:'Keep the pickup on the open sidewalk side; frame the reaching arms and recovered phone, then reveal both characters.',keys:[
  K(R.rescue,'youngman','FS',-90,7,42,{push:1.0,track:5}),
  K(R.rescue+1.3,'arms:youngman','MCU',-90,8,42,{move:'dolly',lead:0.16,dur:0.7,push:1.0}),
  K(R.rescue+2.8,['youngman','shopper'],'MS',-90,9,44,{move:'arc',lead:0.2,dur:0.9,push:1.0}),
  K(R.rescue+4.2,'arms:youngman','MCU',-90,8,42,{move:'dolly',lead:0.16,dur:0.7,push:1.0}),
]},
 {name:'reveal',why:'Pan from his raised hand to the woman realizing what she lost.',keys:[
  K(R.reveal,'youngman','MS',90,5,38,{push:1.05,track:5}),
  K(R.reveal+1.3,'shopper','MCU',-18,4,34,{move:'dolly',lead:0.16,dur:0.7,push:1.08}),
  K(R.reveal+2.7,['youngman','shopper'],'MS',90,6,40,{move:'arc',lead:0.2,dur:0.9,push:1.05}),
  K(R.reveal+4.1,'shopper','MCU',-18,4,36,{move:'dolly',lead:0.16,dur:0.7,push:1.04})]},
 {name:'payoff',why:'Hold on the grateful exchange, then pull back as he walks away.',keys:[
  K(R.payoff,['youngman','shopper'],'MS',0,6,40,{push:1.04,track:6}),
  K(R.payoff+1.5,['youngman','shopper'],'MS',0,5,38,{move:'arc',lead:0.18,dur:1.0,push:1.06}),
  K(R.payoff+3.0,'youngman','WS',-90,10,44,{move:'pullpush',lead:0.2,dur:0.9,push:0.96,pan:true}),
  K(E-5.2,['youngman','shopper'],'MS',35,7,40,{move:'arc',lead:0.18,dur:0.8,push:1.03}),
  K(E-3.7,'shopper','MCU',-25,5,36,{move:'dolly',lead:0.16,dur:0.7,push:1.04}),
  K(E-2.2,'youngman','MS',-55,7,40,{move:'arc',lead:0.18,dur:0.8,push:1.03}),
  K(E-0.7,['youngman','shopper'],'WS',25,9,42,{move:'pullpush',lead:0.18,dur:0.8,push:1.02}),
]}
];
export const KICKS:Kick[]=[];
export const WHIPS:Whip[]=[];
export const FLASHES:Flash[]=[];