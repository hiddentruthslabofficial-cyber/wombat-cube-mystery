// Six purposeful camera beats for the basket-rescue story.
// All cut positions are provisional previsualization marks until the narration WAV exists.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS:Props={};
export const TAKES:Take[]=[
 {name:'hook',why:'Open in motion: track the runner, then punch in on the crowd accusing him.',keys:[
  K(R.hook,['youngman','grandma'],'EWS',90,7,42,{push:1.0,pan:true}),
  K(R.hook+1.4,'youngman','MS',90,5,38,{move:'dolly',lead:0.2,dur:0.65,push:1.08,pan:true}),\n  K(R.hook+2.7,['shopper','shopper2','man'],'FS',0,7,42,{move:'arc',lead:0.2,dur:0.7,push:1.06})]},
 {name:'setup',why:'Reveal the snapped handle and the woman stumbling at the curb.',keys:[
  K(R.setup,'grandma','MCU',-24,4,38,{push:1.07}),
  K(R.setup+1.8,'youngman','MCU',-12,2,34,{push:1.08})]},
 {name:'pressure',why:'Side-track the rolling basket and keep the approaching danger legible.',keys:[
  K(R.pressure,['youngman','grandma'],'FS',-8,5,42,{move:'arc',lead:0.25,dur:1.0,push:1.05}),
  K(R.pressure+2.0,'youngman','MS',-18,4,38,{move:'dolly',lead:0.2,dur:0.7,push:1.07}),\n  K(R.pressure+4.0,['shopper','shopper2'],'MS',-8,5,38,{push:1.08})]},
 {name:'rescue',why:'Drop to pavement level for the lunge and catch; hold the readable payoff.',keys:[
  K(R.rescue,'youngman','FS',-10,2,36,{push:1.08}),
  K(R.rescue+2.8,'youngman','MCU',10,3,34,{move:'pullpush',lead:0.2,dur:0.55,push:1.06})]},
 {name:'reveal',why:'Close on the broken handle, then the gentle handoff and her relief.',keys:[
  K(R.reveal,'youngman','CU',-12,3,34,{push:1.08}),
  K(R.reveal+2.0,['youngman','grandma'],'MS',16,5,40,{move:'arc',lead:0.2,dur:0.8,push:1.05})]},
 {name:'payoff',why:'Let the crowd reaction and gratitude land in a composed final two-shot.',keys:[
  K(R.payoff,['youngman','grandma'],'MS',28,6,40,{push:1.07}),
  K(R.payoff+1.3,['shopper','shopper2','man'],'FS',8,6,40,{move:'dolly',lead:0.15,dur:0.65,push:1.06}),\n  K(R.payoff+2.8,'grandma','MCU',-10,4,36,{push:1.05})]}
];
export const KICKS:Kick[]=[];
export const WHIPS:Whip[]=[];
export const FLASHES:Flash[]=[];
