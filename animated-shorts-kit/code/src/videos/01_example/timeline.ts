// 30-second story timeline. Timings are a silent-preview guide until a voice track is generated.
export const FPS = 30;
export const OLD_TOTAL = 900;
export const WORDS: [string, number, number][] = [
  ['One',0.2,0.6],['morning,',0.6,1.2],['a',1.2,1.35],['young',1.35,1.75],['man',1.75,2.1],['noticed',2.1,2.7],['something',2.7,3.3],['strange.',3.3,4.0],
  ['An',4.2,4.5],['elderly',4.5,5.1],['woman',5.1,5.6],['was',5.6,5.85],['struggling',5.85,6.5],['to',6.5,6.7],['cross',6.7,7.1],['the',7.1,7.25],['busy',7.25,7.7],['street.',7.7,8.3],
  ['Cars',8.5,9.0],['rushed',9.0,9.5],['past,',9.5,9.9],['and',9.9,10.1],['nobody',10.1,10.7],['stopped',10.7,11.3],['to',11.3,11.45],['help.',11.45,12.0],
  ['He',12.2,12.5],['quickly',12.5,13.1],['walked',13.1,13.6],['over',13.6,14.0],['and',14.0,14.2],['offered',14.2,14.8],['his',14.8,15.0],['hand.',15.0,15.5],
  ['Together,',15.7,16.3],['they',16.3,16.6],['crossed',16.6,17.2],['the',17.2,17.35],['road',17.35,17.8],['safely.',17.8,18.5],
  ['The',18.7,19.0],['woman',19.0,19.5],['smiled',19.5,20.0],['and',20.0,20.2],['thanked',20.2,20.8],['him',20.8,21.1],['warmly.',21.1,21.8],
  ['He',22.0,22.3],['smiled',22.3,22.8],['back',22.8,23.2],['and',23.2,23.4],['continued',23.4,24.1],['on',24.1,24.3],['his',24.3,24.5],['way.',24.5,25.0],
  ['Sometimes,',25.2,25.9],['one',25.9,26.2],['small',26.2,26.7],['act',26.7,27.0],['of',27.0,27.15],['kindness',27.15,27.8],['can',27.8,28.0],['change',28.0,28.5],['someone’s',28.5,29.1],['day.',29.1,29.8]
];
export const CAPS: [number, number][] = [[0,2],[3,5],[6,8],[9,11],[12,14],[15,17],[18,20],[21,23],[24,26],[27,29],[30,32],[33,35],[36,38],[39,41],[42,44],[45,47],[48,50],[51,53],[54,56],[57,59],[60,62],[63,64]];
export const SHOT_START: Record<string, number> = {intro:0, problem:120, notice:240, crossing:420, thanks:660};
export const SHOT_REAL: Record<string, number> = {intro:0, problem:4, notice:8, crossing:14, thanks:22};
export const WORDS_REAL = WORDS;
export const END_REAL = 30;
export const VOICE_END = 30;
export const WARP: [number, number][] = [[0,0],[30,30]];
export const warp = (t: number) => t;
