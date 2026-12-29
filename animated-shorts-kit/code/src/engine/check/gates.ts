// ENGINE GATES: a version may only be rendered / sent when every gate is 0 (or explicitly waived by the story with a reason).
//   npx tsx --tsconfig src/videos/<id>/tsconfig.json src/engine/check/gates.ts        (render.command runs it first)
// Gates
//   LOGIC     people through people / cars / buildings / meters / tables (check_logic: PP PCAR CC PS PM PT)
//   FLOOR     a standing person, cart or car not on the floor (sunk or floating); a carried basket below the floor
//   CAMIN     camera inside set geometry, a car or a cart, or under the floor (check_framing)
//   CAMFACE   camera closer than 0.5 m to any character's head that is in view (camera inside / grazing a face)
//   CROP      the subject's face cut by the frame (unless the setup is marked ecu)
//   OCCL      the subject hidden behind set geometry / a car / a person for >= 5 frames
//   FGBLOCK   a non-subject in the foreground covering the subject
// Soft warnings (printed, never block): EDGE, OFFC, SIZE, HANDS, FEET, HEADROOM, CAPT, SIGN, MISS
import * as THREE from 'three';
import {TOTAL} from '../core/clock';
import {stage, velocities} from '../core/staging';
import {camAt, applyCam, oldF, charPts, ASPECT} from '../camera/camera';
import {check} from './check_framing';
import {logic} from './check_logic';
import {GATE_WAIVERS} from '@story/solids';
import {AUDIO} from '@story/set';
import {END_REAL, SHOT_REAL, SHOT_START, OLD_TOTAL, WORDS} from '@story/timeline';

const HARD = ['LOGIC', 'FLOOR', 'CAMIN', 'CAMFACE', 'CROP', 'OCCL', 'FGBLOCK'];
// A clean geometry check is not proof that a finished Short exists. Block template stories
// from being reported as production-ready until narration, real duration and story beats exist.
const productionIssues: string[] = [];
if (!AUDIO.voice) productionIssues.push('AUDIO.voice is not configured');
if (!Number.isFinite(END_REAL) || END_REAL < 35 || END_REAL > 58) productionIssues.push(`story duration ${END_REAL}s is outside the required 35–58s Short range`);
if (Object.keys(SHOT_REAL).length < 4) productionIssues.push(`only ${Object.keys(SHOT_REAL).length} story beats are configured (need at least 4)`);
if (WORDS.length < 40) productionIssues.push(`only ${WORDS.length} timed narration words are configured (need at least 40)`);
// Beat boundaries must be usable on the real voice clock. Duplicate or
// out-of-range boundaries can silently skip scenes or freeze a transition.
// The staging clock and narration clock must describe the same beats.
// Otherwise a shot can silently use the wrong narration interval.
const stageBeatNames = Object.keys(SHOT_START);
const realBeatNames = Object.keys(SHOT_REAL);
if (stageBeatNames.some(n => !realBeatNames.includes(n)) || realBeatNames.some(n => !stageBeatNames.includes(n))) {
  productionIssues.push('staging and narration beat names differ');
}
if (stageBeatNames.some(n => !Number.isFinite(SHOT_START[n]) || SHOT_START[n] < 0 || SHOT_START[n] >= OLD_TOTAL)) {
  productionIssues.push('staging beat outside the staging clock');
}
const stageTimes = Object.values(SHOT_START).sort((a, b) => a - b);
if (stageTimes.length && stageTimes[0] !== 0) productionIssues.push('staging must begin at frame zero');
if (stageTimes.some((t, i) => i > 0 && t <= stageTimes[i - 1])) productionIssues.push('duplicate staging beat frame');
const beatTimes = Object.entries(SHOT_REAL);
if (beatTimes.some(([, t]) => !Number.isFinite(t) || t < 0 || t >= END_REAL)) {
  productionIssues.push('story beat time is outside the narration');
}
const sortedBeatTimes = beatTimes.map(([, t]) => t).sort((a, b) => a - b);
if (sortedBeatTimes.some((t, i) => i > 0 && t - sortedBeatTimes[i - 1] < 1 / 30)) {
  productionIssues.push('story beats overlap within one frame');
}
// A provisional clock must never pass as a voice-synced production timeline.
if (WORDS.length >= 40) {
  let previousEnd = 0;
  for (const [word, start, end] of WORDS) {
    if (!word.trim() || !Number.isFinite(start) || !Number.isFinite(end) || start < previousEnd || end <= start || end > END_REAL) {
      productionIssues.push(`invalid narration timing at word ${WORDS.indexOf(WORDS.find(w => w[0] === word && w[1] === start && w[2] === end) ?? [word,start,end])}: ${JSON.stringify({word,start,end,previousEnd,END_REAL,empty:!word.trim(),finite:Number.isFinite(start)&&Number.isFinite(end),overlap:start<previousEnd,nonPositive:end<=start,outOfRange:end>END_REAL})}`);
      break;
    }
    previousEnd = end;
  }
}

// Captions must cover each timed word exactly once, in order.
// Reject missing, overlapping and out-of-range caption spans.
import {CAPS, VOICE_END, WARP} from '@story/timeline';
let nextCaptionWord = 0;
for (const [first, last] of CAPS) {
  if (!Number.isInteger(first) || !Number.isInteger(last) ||
      first !== nextCaptionWord || last < first || last >= WORDS.length) {
    productionIssues.push('caption ranges are invalid or do not cover words in order');
    break;
  }
  nextCaptionWord = last + 1;
}
if (nextCaptionWord !== WORDS.length) productionIssues.push('captions do not cover all narration words');
if (!Number.isFinite(VOICE_END) || Math.abs(VOICE_END - END_REAL) > 1 / 30) {
  productionIssues.push('voice end does not match the production timeline');
}
if (WARP.length < 2 || WARP.some(([a,b], i) =>
    !Number.isFinite(a) || !Number.isFinite(b) ||
    (i > 0 && (a <= WARP[i-1][0] || b <= WARP[i-1][1])))) {
  productionIssues.push('invalid or non-monotonic narration warp');
}

// Enforce an editorial beat at least every 2 seconds, including the tail.
// Camera moves and cuts are both authored keys; this checks cadence, not visual quality.
import {TAKES} from '@story/takes';
const editTimes: number[] = [];
for (const take of TAKES) {
  for (const key of take.keys) {
    if (!Number.isFinite(key.at) || key.at < 0 || key.at >= END_REAL) {
      productionIssues.push(`invalid camera key in ${take.name}: ${key.at}`);
    } else editTimes.push(key.at);
  }
}
editTimes.sort((a, b) => a - b);
if (!editTimes.length || editTimes[0] > 1 / 30) {
  productionIssues.push('camera plan must start at frame zero');
}
for (let i = 0; i < editTimes.length; i++) {
  const next = i + 1 < editTimes.length ? editTimes[i + 1] : END_REAL;
  if (next - editTimes[i] > 2.0 + 1 / 30) {
    productionIssues.push(`camera cadence gap ${(next - editTimes[i]).toFixed(2)}s at ${editTimes[i].toFixed(2)}s`);
  }
}

// Reject the retired street-crossing rescue setup before a successful quality run can
// trigger the separate YouTube workflow. This is a narrow story fingerprint, not a
// general ban on traffic or crossing scenes in future original stories.
import {readFileSync} from 'node:fs';
const storyText = readFileSync('src/videos/02_wombat_v1/script.txt', 'utf8').toLowerCase();
const retiredRescueSignals = [
  /\b(elderly|old) woman\b/.test(storyText),
  /\b(crossing|crosswalk|street)\b/.test(storyText),
  /\b(car|traffic|vehicle)\b/.test(storyText),
  /\b(guided|helped|led) her (back|to safety|onto the pavement)\b/.test(storyText),
];
if (retiredRescueSignals.filter(Boolean).length >= 3) {
  productionIssues.push('retired street-crossing rescue story is still active; replace it with a genuinely new story');
}
type G = {kind: string; key: string; f: number; msg: string};
const out: G[] = [];

// Story continuity at beat boundaries. A cut may change framing, not world position.
import {SH} from '../core/clock';
for (let i = 1; i < SH.length; i++) {
  const boundary = SH[i][1];
  const before = stage(boundary - 1), after = stage(boundary);
  for (const p of after.people) {
    const prev = before.people.find(q => q.who === p.who);
    if (!prev || p.bg || prev.bg || p.inCar || prev.inCar) continue;
    const distance = Math.hypot(p.p[0] - prev.p[0], p.p[2] - prev.p[2]);
    if (distance > 0.5) productionIssues.push(`character ${p.who} jumps ${distance.toFixed(2)}m at ${SH[i][0]}`);
  }
}

// ---- LOGIC ----
for (const i of logic()) out.push({kind: 'LOGIC', key: i.shot, f: i.f, msg: i.msg});

// ---- FLOOR + CAMFACE (every real frame) ----
const cam = new THREE.PerspectiveCamera(40, ASPECT, 0.05, 80);
for (let fr = 0; fr < TOTAL; fr++) {
  const rt = fr / 30, f = oldF(rt), st = stage(f), vel = velocities(f, st), c = camAt(rt); applyCam(cam, c);
  // Reject invalid actor state before projecting it into the camera. NaN
  // coordinates otherwise evade distance and framing comparisons silently.
  const actorIds = new Set<string>();
  let invalidStage = false;
  for (const p of st.people) {
    if (actorIds.has(p.who)) {
      out.push({kind: 'LOGIC', key: c.key, f: fr, msg: `duplicate actor identity: ${p.who}`});
      invalidStage = true;
    }
    actorIds.add(p.who);
    if (!p.p.every(Number.isFinite)) {
      out.push({kind: 'LOGIC', key: c.key, f: fr, msg: `non-finite actor position: ${p.who}`});
      invalidStage = true;
    }
  }
  // Validate every moving/interactive world object too. Invalid vehicle or
  // cart coordinates can poison collision, camera and floor checks alike.
  for (const [kind, objects] of [['car', st.cars], ['cart', st.carts], ['meter', st.meters]] as const) {
    objects.forEach((object, index) => {
      if (!object.p.every(Number.isFinite)) {
        out.push({kind: 'LOGIC', key: c.key, f: fr, msg: `non-finite ${kind} position at index ${index}`});
        invalidStage = true;
      }
      if (object.ry !== undefined && !Number.isFinite(object.ry)) {
        out.push({kind: 'LOGIC', key: c.key, f: fr, msg: `non-finite ${kind} rotation at index ${index}`});
        invalidStage = true;
      }
    });
  }
  if (invalidStage) continue;
  st.people.forEach((p, i) => {
    if (!p.inCar && !p.sit && Math.abs(p.p[1]) > 0.02) out.push({kind: 'FLOOR', key: c.key, f: fr, msg: `${p.who} ${p.p[1] > 0 ? 'floating' : 'sunk'} y=${p.p[1].toFixed(2)}`});
    if (p.bg && Math.abs(p.p[0] - c.p.x) > 32) return;
    const q = charPts(p, f, c.p, vel[i]);
    if (q.basket && q.basket.y < -0.04) out.push({kind: 'FLOOR', key: c.key, f: fr, msg: `${p.who} basket sinks into the floor (bottom y=${q.basket.y.toFixed(2)})`});   // q.basket = basket bottom; <= 4 cm graze is invisible
    const d = q.head.distanceTo(c.p), n = q.head.clone().project(cam);
    if (d < 0.5 && n.z < 1 && Math.abs(n.x) < 1.3 && Math.abs(n.y) < 1.3) out.push({kind: 'CAMFACE', key: c.key, f: fr, msg: `camera ${d.toFixed(2)} m from ${p.who}'s head`});
  });
  st.carts.forEach((k, j) => { if (Math.abs(k.p[1]) > 0.02) out.push({kind: 'FLOOR', key: c.key, f: fr, msg: `cart ${j} y=${k.p[1].toFixed(2)}`}); });
  st.cars.forEach((k, j) => { if (Math.abs(k.p[1]) > 0.02) out.push({kind: 'FLOOR', key: c.key, f: fr, msg: `car ${j} y=${k.p[1].toFixed(2)}`}); });
}

// ---- framing (every 2nd real frame) ----
for (const i of check(2, 0, TOTAL)) out.push({kind: i.kind, key: i.key, f: i.f, msg: i.msg});

// ---- report ----
const waived = (g: G) => GATE_WAIVERS.some((w) => w.key === g.key && w.kind === g.kind);
const groups = new Map<string, G[]>();
for (const g of out) { const k = `${g.kind} ${g.key}`; if (!groups.has(k)) groups.set(k, []); groups.get(k)!.push(g); }
let hard = 0, soft = 0, wv = 0;
const lines: string[] = [];
for (const [k, l] of groups) {
  const g = l[0], isHard = HARD.includes(g.kind), w = isHard && waived(g);
  if (isHard && !w) hard += l.length; else if (w) wv += l.length; else soft += l.length;
  lines.push(`${isHard ? (w ? 'WAIVED' : 'FAIL  ') : 'warn  '} ${k.padEnd(22)} x${String(l.length).padStart(3)}  f${l[0].f}-${l[l.length - 1].f}  ${g.msg}`);
}
lines.sort();
console.log(lines.join('\n'));
for (const issue of productionIssues) console.error(`PRODUCTION FAIL  ${issue}`);
const failed = hard > 0 || (!process.argv.includes('--scene-only') && productionIssues.length > 0);
console.log(`\nGATES: ${failed ? 'FAIL' : 'PASS'}  scene=${hard}  production=${productionIssues.length}  waived=${wv}  warnings=${soft}`);
process.exit(failed ? 1 : 0);
