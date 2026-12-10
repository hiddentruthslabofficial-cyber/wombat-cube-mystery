// PROVISIONAL PREVISUALIZATION CLOCK ONLY.
// Replace this file using engine/tools/timeline.py after the approved narration WAV and Whisper word timings exist.
// The 7 sample words below are deliberately retained as placeholders; this is NOT a publishable or voice-synced timeline.
export const FPS=30;
export const OLD_TOTAL=1200;
export const WORDS:[string,number,number][]=[['This',0.2,0.5],['is',0.5,0.7],['a',0.7,0.8],['test.',0.8,1.3],['Watch',2.6,3.0],['him',3.0,3.2],['wave.',3.2,3.8]];
export const CAPS:[number,number][]=[[0,3],[4,6]];
export const SHOT_START:Record<string,number>={hook:0,setup:126,pressure:330,rescue:600,reveal:870,payoff:1050};
export const SHOT_REAL:Record<string,number>={hook:0,setup:4.2,pressure:11,rescue:20,reveal:29,payoff:35};
export const WORDS_REAL=WORDS;
export const END_REAL=40;
export const VOICE_END=40;
export const WARP:[number,number][]=[[0,0],[40,40]];
export const warp=(t:number)=>t;
