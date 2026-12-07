// Story-driven staging: character positions change with the narrated action.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const lerp = (a:number,b:number,t:number) => a+(b-a)*Math.max(0,Math.min(1,t));
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  // Keep traffic props out of the foreground camera lane so vehicles cannot cover the story characters.
  switch (s.name) {
    case 'intro': {
      const t=lf/210;
      P.push({who:'youngman',p:[lerp(-1.8,-0.6,t),0,7.4],...seq(lf,[[0,'walk','neutral'],[180,'lookSide','worried']])});
      P.push({who:'grandma',p:[0.8,0,7.6],...seq(lf,[[0,'tired','worried'],[150,'lookSide','worried']]),basket:true}); break;
    }
    case 'problem': {
      // The woman is stranded; the young man notices her from nearby.
      const t=lf/196;
      P.push({who:'youngman',p:[lerp(-0.6,-1.15,t),0,7.4],...seq(lf,[[0,'lookSide','worried'],[55,'think','worried']])});
      P.push({who:'grandma',p:[0.8,0,7.6],...seq(lf,[[0,'tired','tired'],[20,'lookSide','worried']]),basket:lf<20}); break;
    }
    case 'notice': {
      // He walks over to her instead of waving from a fixed spot.
      const t=lf/90;
      P.push({who:'youngman',p:[lerp(-1.15,0.05,t),0,lerp(7.4,7.55,t)],...seq(lf,[[0,'walk','worried'],[90,'present','happy']]),basket:lf>=34});
      P.push({who:'grandma',p:[0.8,0,7.6],...seq(lf,[[0,'idle','worried'],[65,'lookSide','worried']])}); break;
    }
    case 'crossing': {
      // Both characters visibly travel together across the street.
      const t=lf/309;
      P.push({who:'youngman',p:[lerp(0.05,3.15,t),0,lerp(7.55,8.7,t)],...seq(lf,[[0,'walk','happy'],[75,'walk','happy']]),basket:true});
      P.push({who:'grandma',p:[lerp(0.8,3.9,t),0,lerp(7.6,8.85,t)],...seq(lf,[[0,'walk','worried'],[80,'walk','happy']])}); break;
    }
    case 'thanks': {
      // They have reached the far side; he gives a goodbye wave and leaves.
      const t=lf/346;
      P.push({who:'youngman',p:[lerp(4.1,5.4,t),0,lerp(8.7,9.1,t)],...seq(lf,[[0,'present','happy'],[60,'wave','happy'],[180,'walk','happy']]),gaze:'cam'});
      P.push({who:'grandma',p:[2.3,0,11.8],...seq(lf,[[0,'cheer','happy'],[70,'idle','happy']]),basket:true}); break;
    }
  }
  autoGaze(P,Mt);
  return {people:P,carts:[],extra:[],cars:K,meters:Mt,things:{},clock:9+f/30/120,nStoryCars:K.length};
}
