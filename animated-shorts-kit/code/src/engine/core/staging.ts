// ENGINE core/staging: generic staging helpers (paths, cars on paths, seats, auto gaze, velocities).
// The story's stage(f) lives in '@story/stage' and uses these.
import * as THREE from 'three';
import {shotAt, OLD_TOTAL, SH, sm01, type V3} from './clock';
import type {PersonP} from '../chars/rig';
import {LEG_DROP} from '../chars/charparts';
import type {CarP, MeterP} from '../kits/downtown/street';
import {stage} from '@story/stage';

/** car path: list of [frame, x, z] keys, smooth-stepped between keys; yaw follows the path tangent (front = (cos ry, -sin ry)) */
export type Key = [number, number, number];
export function pathAt(keys: Key[], lf: number): [number, number] {
  if (lf <= keys[0][0]) return [keys[0][1], keys[0][2]];
  for (let i = 1; i < keys.length; i++) if (lf <= keys[i][0]) { const [a, x0, z0] = keys[i - 1], [b, x1, z1] = keys[i], u = (lf - a) / (b - a);
    // x: constant speed inside a segment (eased only at the path ends), z: smooth lane change
    const ux = i === keys.length - 1 ? 1 - (1 - u) * (1 - u) : i === 1 && keys.length > 2 ? u * u : u;
    return [x0 + (x1 - x0) * ux, z0 + (z1 - z0) * sm01(u)]; }
  const k = keys[keys.length - 1]; return [k[1], k[2]];
}
export function carOn(keys: Key[], lf: number, col: string, base = Math.PI, driver?: string): CarP {
  const [x, z] = pathAt(keys, lf), [x2, z2] = pathAt(keys, lf + 1), [xb, zb] = pathAt(keys, lf - 1), dx = x2 - xb, dz = z2 - zb, mv = Math.hypot(dx, dz) > 1e-4;
  let ry = mv ? Math.atan2(-dz, dx) : base; if (mv && Math.cos(ry - base) < 0) ry += Math.PI;   // reversing keeps the nose
  let d = 0, px = keys[0][1], pz = keys[0][2]; for (let f = keys[0][0] + 1; f <= Math.min(lf, keys[keys.length - 1][0]); f++) { const q = pathAt(keys, f); d += Math.hypot(q[0] - px, q[1] - pz); px = q[0]; pz = q[1]; }
  return {p: [x, 0, z], ry, col, spin: d / 0.36, driver};
}
/** driver seat in world coordinates for a car pose (driver on the left = street side for a -x heading car) */
export const SEAT_Y = -0.07 + LEG_DROP;
export const seatOf = (c: CarP, side = 1): V3 => { const r = c.ry ?? 0, lx = -0.25, lz = -0.3 * side; return [c.p[0] + lx * Math.cos(r) + lz * Math.sin(r), SEAT_Y, c.p[2] - lx * Math.sin(r) + lz * Math.cos(r)]; };

/** story people without an explicit gaze look at the nearest scene partner (<= 4 m), else a meter close by (<= 2.5 m);
 *  people in cars and background walkers keep the rig default (off-centre resting turn). */
export function autoGaze(P: PersonP[], Mt: MeterP[]) {
  P.forEach((a) => {
    if (a.gaze || a.bg || a.inCar || a.look !== undefined) return;
    let best: V3 | undefined, bd = 4;
    for (const b of P) { if (b === a || b.bg) continue; const d = Math.hypot(b.p[0] - a.p[0], b.p[2] - a.p[2]); if (d < bd) { bd = d; best = [b.p[0], 1, b.p[2]]; } }
    if (!best) for (const m of Mt) { const d = Math.hypot(m.p[0] - a.p[0], m.p[2] - a.p[2]); if (d < Math.min(bd, 2.5)) { bd = d; best = [m.p[0], 1, m.p[2]]; } }
    if (best) a.gaze = best;
  });
}
export type Stage = ReturnType<typeof stage>;

/** Deterministic root-path motion in metres/second and cumulative metres within each shot.
 *  Locomotion is derived from the actual staged path, never from an independently guessed pace.
 */
export type LocomotionState = {distance: number; speed: number};
type LocomotionSample = LocomotionState | undefined;
let LOCOMOTION: Map<string, LocomotionSample[]> | null = null;
function locomotionTracks() {
  if (LOCOMOTION) return LOCOMOTION;
  const last = SH[SH.length - 1];
  const lastFrame = last[1] + shotAt(last[1]).len;
  const tracks = new Map<string, LocomotionSample[]>();
  const previous = new Map<string, {x: number; z: number; shot: string; distance: number}>();
  for (let frame = 0; frame <= lastFrame; frame++) {
    const shot = shotAt(frame).name;
    const current = new Set<string>();
    for (const person of stage(frame).people) {
      current.add(person.who);
      const prior = previous.get(person.who);
      const continuous = !!prior && prior.shot === shot;
      const step = continuous ? Math.hypot(person.p[0] - prior!.x, person.p[2] - prior!.z) : 0;
      const distance = continuous ? prior!.distance + step : 0;
      let track = tracks.get(person.who);
      if (!track) { track = []; tracks.set(person.who, track); }
      track[frame] = {distance, speed: step * 30};
      previous.set(person.who, {x: person.p[0], z: person.p[2], shot, distance});
    }
    for (const who of previous.keys()) if (!current.has(who)) previous.delete(who);
  }
  LOCOMOTION = tracks;
  return tracks;
}
/** Sample path-based locomotion at an old-timeline frame, including fractional warped frames. */
export function locomotionAt(who: string, frame: number): LocomotionState | null {
  const last = SH[SH.length - 1];
  const lastFrame = last[1] + shotAt(last[1]).len;
  const f = Math.max(0, Math.min(lastFrame, frame));
  const lo = Math.floor(f), hi = Math.min(lastFrame, lo + 1), u = f - lo;
  const track = locomotionTracks().get(who);
  if (!track) return null;
  const currentShot = shotAt(f).name;
  const low = track[lo], high = track[hi];
  if (shotAt(lo).name !== shotAt(hi).name) {
    const sample = currentShot === shotAt(lo).name ? low : high;
    return sample ? {...sample} : null;
  }
  if (!low && !high) return null;
  const a = low ?? high!, b = high ?? low!;
  return {distance: a.distance + (b.distance - a.distance) * u, speed: a.speed + (b.speed - a.speed) * u};
}
/** per-person velocity (m/frame) from the neighbouring frame of the same shot -> walk direction / view choice */
export function velocities(f: number, st: Stage) {
  // Never infer motion across a cut or from an unrelated actor when the
  // story changes the order of its people array. At a shot end use the
  // previous frame, but only if it belongs to this same shot.
  const name = shotAt(f).name;
  const next = f + 1 < OLD_TOTAL && shotAt(f + 1).name === name;
  const prev = f > 0 && shotAt(f - 1).name === name;
  if (!next && !prev) return st.people.map(() => null);
  const nf = next ? f + 1 : f - 1, o = stage(nf), sgn = next ? 1 : -1;
  const byWho = new Map(o.people.map(p => [p.who, p]));
  return st.people.map(p => { const q = byWho.get(p.who); if (!q) return null;
    const v = new THREE.Vector3((q.p[0] - p.p[0]) * sgn, 0, (q.p[2] - p.p[2]) * sgn); return v.length() > 1 ? new THREE.Vector3() : v; });
}
export {stage};
