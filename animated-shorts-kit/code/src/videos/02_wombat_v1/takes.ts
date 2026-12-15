// Moving camera plan for the original lost-phone sidewalk story.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS:Props={};
export const TAKES:Take[]=[
 {name:'hook',why:'Follow the dropped phone, then rack the frame toward the woman walking away.',keys:[
  K(R.hook,'shopper','MS',-18,7,38,{push:1.05,track:5}),
  K(R.hook+1.5,'youngman','FS',-72,8,40,{move:'dolly',lead:0.16,dur:0.7,push:1.05,track:6}),
  K(R.hook+3.0,['shopper','youngman'],'WS',-68,10,42,{move:'arc',lead:0.18,dur:0.8,push:1.02,pan:true})]},
 {name:'setup',why:'Push toward the young man as he notices the phone and breaks into a run.',keys:[
  K(R.setup,'youngman','MS',-18,5,38,{push:1.04,track:6}),
  K(R.setup+1.4,'youngman','FS',-72,6,38,{move:'whip',lead:0.14,dur:0.4,push:1.05,pan:true,smooth:2}),
  K(R.setup+2.8,['youngman','shopper'],'WS',-68,9,42,{move:'dolly',lead:0.2,dur:0.8,push:1.02})]},
 {name:'pressure',why:'Track around the passing shopper as the phone skids toward the bench.',keys:[
  K(R.pressure,'youngman','FS',-90,5,38,{push:1.04,track:7}),
  K(R.pressure+1.4,'youngman','MCU',-18,4,34,{move:'dolly',lead:0.18,dur:0.7,push:1.08}),
  K(R.pressure+2.8,['youngman','shopper2'],'WS',-90,10,42,{move:'arc',lead:0.2,dur:0.9,push:1.02,pan:true})]},
 {name:'rescue',why:'Drop low with the reaching hand, then reveal the recovered phone in a moving two-shot.',keys:[
  K(R.rescue,'youngman','FS',0,5,38,{push:1.04,track:5}),
  K(R.rescue+1.3,'youngman','MCU',0,4,32,{move:'dolly',lead:0.16,dur:0.7,push:1.1}),
  K(R.rescue+2.8,['youngman','shopper'],'MS',-90,7,40,{move:'arc',lead:0.2,dur:0.9,push:1.04})]},
 {name:'reveal',why:'Pan from his raised hand to the woman realizing what she lost.',keys:[
  K(R.reveal,'youngman','MS',90,5,38,{push:1.05,track:5}),
  K(R.reveal+1.3,'shopper','MCU',-18,4,34,{move:'dolly',lead:0.16,dur:0.7,push:1.08}),
  K(R.reveal+2.7,['youngman','shopper'],'MS',90,6,40,{move:'arc',lead:0.2,dur:0.9,push:1.05})]},
 {name:'payoff',why:'Hold on the grateful exchange, then pull back as he walks away.',keys:[
  K(R.payoff,['youngman','shopper'],'MS',-90,6,40,{push:1.04,track:6}),
  K(R.payoff+1.5,['youngman','shopper'],'MS',-90,5,38,{move:'arc',lead:0.18,dur:1.0,push:1.06}),
  K(R.payoff+3.0,'youngman','WS',-90,10,44,{move:'pullpush',lead:0.2,dur:0.9,push:0.96,pan:true})]}
];
export const KICKS:Kick[]=[];
export const WHIPS:Whip[]=[];
export const FLASHES:Flash[]=[];