// Five cinematic camera beats for the kindness story.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name:'intro',why:'establish both characters on the street',keys:[K(R.intro,['youngman','grandma'],'FS',20,8,44,{push:1.05})]},
  {name:'problem',why:'cut to the woman who needs help',keys:[K(R.problem,'grandma','MS',-18,5,40,{push:1.06})]},
  {name:'notice',why:'reaction shot as he decides to help',keys:[K(R.notice,'youngman','MCU',18,4,40,{push:1.05})]},
  {name:'crossing',why:'wider moving shot of them together',keys:[K(R.crossing,['youngman','grandma'],'FS',-12,7,44,{move:'arc',lead:0.25,dur:1.0,push:1.04})]},
  {name:'thanks',why:'warm close-up ending and wave',keys:[K(R.thanks,['youngman','grandma'],'MS',180,5,40,{push:1.06})]}
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
