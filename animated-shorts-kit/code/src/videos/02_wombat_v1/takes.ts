// Moving camera plan for the original lost-phone sidewalk story.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, END_REAL as E} from './timeline';
export const PROPS:Props={};
export const TAKES:Take[]=[
 {name:'hook',why:'Open on the woman, insert the dropped phone, then reveal the young man and the sidewalk geography.',keys:[
  K(R.hook,'shopper','MS',-18,7,38,{push:1.05,track:5}),
  K(R.hook+0.9,'prop:phone','CU',0,62,34,{move:'dolly',lead:0.12,dur:0.55,push:1.0,track:2}),
  K(R.hook+2.0,'youngman','FS',-72,8,40,{move:'arc',lead:0.14,dur:0.65,push:1.05,track:6}),
  K(R.hook+3.2,['shopper','youngman'],'WS',-68,10,42,{move:'arc',lead:0.16,dur:0.7,push:1.02,pan:true}),
  K(R.hook+4.5,'youngman','MCU',-72,5,36,{move:'dolly',lead:0.14,dur:0.65,push:1.08})]},
 {name:'setup',why:'Use distinct inserts and changing angles as he notices the phone and moves toward it.',keys:[
  K(R.setup,'youngman','MS',-90,5,40,{push:1.04,track:6}),
  K(R.setup+1.0,'prop:phone','CU',-8,54,34,{move:'dolly',lead:0.12,dur:0.58,push:1.0,track:2}),
  K(R.setup+2.0,'youngman','FS',-72,7,40,{move:'dolly',lead:0.12,dur:0.68,push:1.05,pan:true}),
  K(R.setup+3.0,['youngman','shopper'],'MS',180,9,42,{move:'arc',lead:0.14,dur:0.68,push:1.02}),
  K(R.setup+4.0,'youngman','MCU',-105,5,36,{move:'dolly',lead:0.12,dur:0.62,push:1.06}),
  K(R.setup+5.0,'youngman','FS',-90,7,38,{move:'arc',lead:0.12,dur:0.62,push:1.02,pan:true})]},
 {name:'pressure',why:'Alternate the moving phone, his reaction, and the two-character geography as the phone skids.',keys:[
  K(R.pressure,'youngman','MS',0,6,60,{push:1.04,track:7}),
  K(R.pressure+0.9,'prop:phone','CU',0,58,34,{move:'dolly',lead:0.1,dur:0.52,push:1.0,track:2}),
  K(R.pressure+1.8,'youngman','MCU',-18,4,56,{move:'arc',lead:0.12,dur:0.6,push:1.08}),
  K(R.pressure+2.7,['youngman','shopper'],'WS',0,10,60,{move:'arc',lead:0.12,dur:0.62,push:1.02,pan:true}),
  K(R.pressure+3.6,'prop:phone','CU',12,58,34,{move:'dolly',lead:0.1,dur:0.52,push:1.0,track:2}),
  K(R.pressure+4.5,'youngman','CU',12,4,48,{move:'whip',lead:0.1,dur:0.38,push:1.08,smooth:2}),
  K(R.pressure+5.4,'youngman','MS',-20,6,40,{move:'arc',lead:0.12,dur:0.6,push:1.04})]},
 {name:'rescue',why:'Keep the pickup on the open sidewalk side; alternate hands, phone, and the two-character reaction without losing spatial continuity.',keys:[
  K(R.rescue,'youngman','FS',-90,7,42,{push:1.0,track:5}),
  K(R.rescue+1.0,'arms:youngman','MCU',-90,8,42,{move:'dolly',lead:0.12,dur:0.62,push:1.0}),
  K(R.rescue+2.0,'arms:youngman','MCU',-82,8,42,{move:'dolly',lead:0.1,dur:0.58,push:1.0,track:2}),
  K(R.rescue+3.0,['youngman','shopper'],'MS',0,9,44,{move:'arc',lead:0.14,dur:0.68,push:1.0}),
  K(R.rescue+4.0,'arms:youngman','MCU',-105,8,42,{move:'dolly',lead:0.12,dur:0.62,push:1.0}),
  K(R.rescue+5.0,'youngman','CU',-90,5,36,{move:'arc',lead:0.12,dur:0.62,push:1.04}),
  K(R.rescue+6.0,['youngman','shopper'],'MS',-72,8,42,{move:'arc',lead:0.12,dur:0.62,push:1.02})]},
 {name:'reveal',why:'Cut between the raised phone, the woman realizing what she lost, and their shared reaction.',keys:[
  K(R.reveal,'youngman','MS',90,5,38,{push:1.05,track:5}),
  K(R.reveal+1.0,'shopper','MCU',-18,4,34,{move:'dolly',lead:0.12,dur:0.62,push:1.08}),
  K(R.reveal+2.0,['youngman','shopper'],'MS',90,6,40,{move:'arc',lead:0.14,dur:0.68,push:1.05}),
  K(R.reveal+3.0,'arms:youngman','MCU',-18,8,38,{move:'dolly',lead:0.12,dur:0.62,push:1.0,track:4}),
  K(R.reveal+4.0,'shopper','MCU',-18,4,36,{move:'dolly',lead:0.12,dur:0.62,push:1.04}),
  K(R.reveal+5.0,['youngman','shopper'],'MS',72,7,40,{move:'arc',lead:0.12,dur:0.62,push:1.03})]},
 {name:'payoff',why:'Keep the grateful exchange visually alive, then pull back to a clean closing composition.',keys:[
  K(R.payoff,['youngman','shopper'],'MS',0,6,40,{push:1.04,track:6}),
  K(R.payoff+1.0,'shopper','MCU',-25,5,36,{move:'dolly',lead:0.12,dur:0.62,push:1.06}),
  K(R.payoff+2.0,'youngman','MCU',-55,6,38,{move:'arc',lead:0.12,dur:0.62,push:1.04}),
  K(R.payoff+3.0,['youngman','shopper'],'WS',25,9,42,{move:'pullpush',lead:0.12,dur:0.7,push:0.98,pan:true}),
  K(R.payoff+4.0,'shopper','MCU',-18,4,36,{move:'dolly',lead:0.12,dur:0.62,push:1.04}),
  K(R.payoff+5.0,'youngman','MCU',-55,6,38,{move:'arc',lead:0.12,dur:0.62,push:1.04}),
  K(R.payoff+6.0,['youngman','shopper'],'MS',0,7,40,{move:'arc',lead:0.12,dur:0.62,push:1.02}),
  K(R.payoff+6.5,'prop:phone','CU',-18,56,34,{move:'dolly',lead:0.1,dur:0.52,push:1.0,track:2}),
  K(R.payoff+7.0,['youngman','shopper'],'MS',12,8,42,{move:'pullpush',lead:0.12,dur:0.82,push:0.96,pan:true}),
  K(R.payoff+8.0,['youngman','shopper'],'MS',25,8,42,{move:'arc',lead:0.1,dur:0.72,push:1.0,pan:true}),
  K(E-1.0,['youngman','shopper'],'WS',25,9,44,{move:'pullpush',lead:0.06,dur:0.95,push:0.9,pan:true})]}
];
export const KICKS:Kick[]=[];
export const WHIPS:Whip[]=[];
export const FLASHES:Flash[]=[];
