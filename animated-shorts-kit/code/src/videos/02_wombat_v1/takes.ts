// Moving camera plan for the original lost-phone sidewalk story.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, END_REAL as E} from './timeline';
export const PROPS:Props={};
export const TAKES:Take[]=[
 {name:'hook',why:'Open on the woman, insert the dropped phone, then reveal the young man and the sidewalk geography.',keys:[
  K(R.hook,'shopper','MS',-18,7,38,{push:1.05,track:5}),
  K(R.hook+0.9,'prop:phone','WS',0,48,50,{move:'dolly',lead:0.12,dur:0.55,push:1.0,track:2}),
  K(R.hook+2.0,'youngman','WS',-72,8,40,{move:'arc',lead:0.14,dur:0.65,push:1.05,track:6}),
  K(R.hook+3.2,['shopper','youngman'],'WS',-68,10,42,{move:'arc',lead:0.16,dur:0.7,push:1.02,pan:true}),
  K(R.hook+4.5,'youngman','MS',-72,5,36,{move:'dolly',lead:0.14,dur:0.65,push:1.08})]},
 {name:'setup',why:'Use distinct inserts and changing angles as he notices the phone and moves toward it.',keys:[
  K(R.setup,'youngman','MS',-90,5,40,{push:1.04,track:6}),
  K(R.setup+1.0,'prop:phone','WS',-8,48,50,{move:'dolly',lead:0.12,dur:0.58,push:1.0,track:2}),
  K(R.setup+2.0,'youngman','FS',-72,7,40,{move:'dolly',lead:0.12,dur:0.68,push:1.05,pan:true}),
  K(R.setup+3.0,['youngman','shopper'],'MS',180,9,42,{move:'arc',lead:0.14,dur:0.68,push:1.02}),
  K(R.setup+4.0,'youngman','MS',-105,5,36,{move:'dolly',lead:0.12,dur:0.62,push:1.06}),
  K(R.setup+5.0,'youngman','FS',-72,7,38,{move:'arc',lead:0.12,dur:0.62,push:1.02,pan:true})]},
 {name:'pressure',why:'Alternate the moving phone, his reaction, and the two-character geography as the phone skids.',keys:[
  K(R.pressure,'youngman','MS',0,6,60,{push:1.04,track:7}),
  K(R.pressure+0.9,'prop:phone','WS',-72,48,50,{move:'dolly',lead:0.1,dur:0.52,push:1.0,track:2}),
  K(R.pressure+1.8,'youngman','MS',-18,4,56,{move:'arc',lead:0.12,dur:0.6,push:1.08,sy:-0.10}),
  K(R.pressure+2.7,['youngman','shopper'],'WS',0,10,60,{move:'arc',lead:0.12,dur:0.62,push:1.02,pan:true}),
  K(R.pressure+3.6,'prop:phone','EWS',0,48,56,{move:'dolly',lead:0.1,dur:0.52,push:1.0,track:2}),
  K(R.pressure+4.5,'youngman','FS',12,4,58,{move:'whip',lead:0.1,dur:0.38,push:1.02,smooth:2,sy:0.06}),
  K(R.pressure+5.4,'youngman','MS',-20,6,40,{move:'arc',lead:0.12,dur:0.6,push:1.04})]},
 {name:'rescue',why:'Keep the pickup on the open sidewalk side; alternate hands, phone, and the two-character reaction without losing spatial continuity.',keys:[
  K(R.rescue,'youngman','FS',-90,7,42,{push:1.0,track:5}),
  K(R.rescue+1.0,'youngman','MS',-90,8,42,{move:'dolly',lead:0.12,dur:0.62,push:1.0}),
  K(R.rescue+2.0,'youngman','MS',-82,8,42,{move:'dolly',lead:0.1,dur:0.58,push:1.0,track:2}),
  K(R.rescue+3.0,['youngman','shopper'],'MS',0,9,44,{move:'arc',lead:0.14,dur:0.68,push:1.0}),
  K(R.rescue+4.0,'youngman','MS',-105,8,42,{move:'dolly',lead:0.12,dur:0.62,push:1.0}),
  K(R.rescue+5.0,'youngman','MS',-90,5,36,{move:'arc',lead:0.12,dur:0.62,push:1.04}),
  K(R.rescue+6.0,['youngman','shopper'],'MS',72,8,42,{move:'arc',lead:0.12,dur:0.62,push:1.02})]},
 {name:'reveal',why:'Cut between the raised phone, the woman realizing what she lost, and their shared reaction.',keys:[
  K(R.reveal,'youngman','FS',-72,8,46,{push:1.0,track:5}),
  K(R.reveal+1.0,'shopper','FS',0,8,46,{move:'dolly',lead:0.12,dur:0.62,push:1.08}),
  K(R.reveal+2.0,['youngman','shopper'],'WS',0,8,40,{move:'arc',lead:0.14,dur:0.68,push:1.05}),
  K(R.reveal+3.0,'youngman','MS',-18,8,48,{move:'dolly',lead:0.12,dur:0.62,push:1.0,track:4}),
  K(R.reveal+4.0,'shopper','WS',90,10,40,{move:'dolly',lead:0.12,dur:0.62,push:1.0}),
  K(R.reveal+5.0,['youngman','shopper'],'WS',0,8,40,{move:'arc',lead:0.12,dur:0.62,push:1.03})]},
 {name:'payoff',why:'Show the woman physically hurrying back, a clear handoff, her relief, and the young man leaving. Use distinct motivated reverse angles and a final moving pull-back.',keys:[
  K(R.payoff,['youngman','shopper'],'WS',0,12,42,{move:'dolly',lead:0.12,dur:0.72,push:1.0,track:5}),
  K(R.payoff+0.9,'shopper','MS',-28,9,48,{move:'arc',lead:0.1,dur:0.62,push:1.02,track:4}),
  K(R.payoff+1.8,'youngman','MS',28,8,46,{move:'dolly',lead:0.1,dur:0.62,push:1.02,track:4}),
  K(R.payoff+2.7,['youngman','shopper'],'WS',90,10,42,{move:'arc',lead:0.12,dur:0.68,push:1.0}),
  K(R.payoff+3.6,'shopper','WS',-90,12,40,{move:'dolly',lead:0.1,dur:0.62,push:1.02}),
  K(R.payoff+4.5,'shopper','MS',-12,9,44,{move:'dolly',lead:0.1,dur:0.55,push:1.0,track:4}),
  K(R.payoff+5.4,'youngman','WS',-35,9,46,{move:'arc',lead:0.1,dur:0.62,push:1.02}),
  K(R.payoff+6.3,'shopper','MS',35,9,46,{move:'arc',lead:0.1,dur:0.62,push:1.02}),
  K(R.payoff+7.2,['youngman','shopper'],'WS',90,12,42,{move:'pullpush',lead:0.12,dur:0.72,push:0.98}),
  K(R.payoff+8.1,'shopper','MS',90,9,44,{move:'dolly',lead:0.1,dur:0.62,push:1.02}),
    K(R.payoff+9.0,'youngman','MS',24,8,44,{move:'arc',lead:0.1,dur:0.62,push:1.02}),
    K(R.payoff+9.9,['youngman','shopper'],'WS',0,10,56,{move:'pullpush',lead:0.12,dur:0.72,push:0.98,sx:0.18}),
    K(E-1.0,['youngman','shopper'],'WS',180,8,68,{move:'dolly',lead:0.06,dur:0.95,push:0.98,sx:0.12})
 ]}
];
export const KICKS:Kick[]=[];
export const WHIPS:Whip[]=[];
export const FLASHES:Flash[]=[];
