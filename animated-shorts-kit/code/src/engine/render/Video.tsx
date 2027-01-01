// BASIC render composition for the free kit: simple light rig + characters + set + captions.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, Audio, staticFile} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {LOOK_LIGHT, LOOK_SKY, type Tod} from '../look/look';
import {TOD} from '@story/look';
import {TOTAL, warp} from '../core/clock';
import {stage, velocities, locomotionAt} from '../core/staging';
import {camAt, applyCam, flashAt, Cam} from '../camera/camera';
import {Character} from '../chars/rig';
import {WORDS, CAPS} from '@story/timeline';
import {AUDIO, SetBefore, SetAfter, useSetData} from '@story/set';
export {TOTAL};

const Rig: React.FC<{c: Cam}> = ({c}) => { const {camera} = useThree(); camera.layers.enableAll(); applyCam(camera as THREE.PerspectiveCamera, c); return null; };

const Lights: React.FC<{at: THREE.Vector3; tod: Tod}> = ({at, tod}) => {
  const L = LOOK_LIGHT, golden = tod === 'golden', target = React.useMemo(() => new THREE.Object3D(), []);
  target.position.set(at.x, 0, at.z);
  return (<>
    <primitive object={target} />
    <ambientLight intensity={golden ? 0.32 : L.ambI} color={golden ? '#ffe0bd' : L.amb} />
    <hemisphereLight args={[golden ? '#f5bd91' : L.skyFill, golden ? '#765b50' : L.groundFill, golden ? 0.72 : L.hemiI]} />
    <directionalLight position={[at.x + L.sunOff[0], L.sunOff[1], at.z + L.sunOff[2]]} target={target} intensity={golden ? 3.0 : L.sunI} color={golden ? '#ffbd78' : L.sun} castShadow
      shadow-mapSize={[2048, 2048]} shadow-camera-left={-20} shadow-camera-right={20} shadow-camera-top={20} shadow-camera-bottom={-20} shadow-bias={-0.0004} />
  </>);
};

/** Short, readable 2–3 word captions in a compact lower-third pill. */
const Caption: React.FC<{f: number; width: number; height: number}> = ({f, width, height}) => {
  const t = f / 30; let ci = -1;
  for (let i = 0; i < CAPS.length; i++) if (WORDS[CAPS[i][0]][1] <= t) ci = i;
  if (ci < 0) return null;
  const [a, b] = CAPS[ci], end = WORDS[b][2] + 0.25, next = CAPS[ci + 1] ? WORDS[CAPS[ci + 1][0]][1] : 1e9;
  if (t > Math.min(end, next)) return null;
  const txt = WORDS.slice(a, b + 1).map((w) => w[0]).join(' ').toUpperCase(), k = width / 1080;
  return <div style={{position:'absolute',left:'7%',right:'7%',top:height*0.79,transform:'translateY(-50%)',display:'flex',justifyContent:'center',pointerEvents:'none'}}>
    <div style={{maxWidth:'100%',padding:`${13*k}px ${28*k}px`,borderRadius:999,background:'rgba(8,12,20,0.78)',border:`${2*k}px solid rgba(255,255,255,0.8)`,
      color:'#fff',fontFamily:'Impact, "Arial Black", sans-serif',fontSize:58*k,lineHeight:1.08,letterSpacing:`${1.5*k}px`,textAlign:'center',
      WebkitTextStroke:`${1.5*k}px #111`,paintOrder:'stroke fill',textShadow:`0 ${3*k}px ${5*k}px rgba(0,0,0,0.9)`,whiteSpace:'nowrap'}}>{txt}</div>
  </div>;
};

export const Video: React.FC = () => {
  const fr = useCurrentFrame(), {width, height} = useVideoConfig(), rt = fr / 30, f = warp(rt) * 30;
  const d = useSetData(), st = stage(f), cc = camAt(rt), cam = cc.p, vel = velocities(f, st), fl = flashAt(rt);
  const tod: Tod = [...TOD].reverse().find(([start]) => rt >= start)?.[1] ?? 'day';
  return (
    <AbsoluteFill style={{backgroundColor:'#000'}}>
      {AUDIO.voice && <Audio src={staticFile(AUDIO.voice)} />}
      {AUDIO.bed && <Audio src={staticFile(AUDIO.bed)} />}
      <ThreeCanvas width={width} height={height} shadows camera={{fov:38,near:0.05,far:450}} style={{filter:'saturate(1.14) contrast(1.07)'}}>
        <color attach="background" args={[LOOK_SKY[tod].cap]} />
        <Rig c={cc} />
        <Lights at={cc.anchor} tod={tod} />
        <SetBefore d={d} f={f} st={st} cam={cam} vel={vel} tod={tod} />
        {st.people.map((p,i)=><Character key={i} c={p} f={f} cam={cam} vel={vel[i]} motion={locomotionAt(p.who, f)} />)}
        <SetAfter d={d} f={f} st={st} cam={cam} vel={vel} tod={tod} />
      </ThreeCanvas>
      <AbsoluteFill style={{pointerEvents:'none',background:'radial-gradient(ellipse at center, transparent 54%, rgba(8,13,24,0.30) 100%), linear-gradient(180deg, rgba(255,190,120,0.10), rgba(20,35,60,0.08))',mixBlendMode:'soft-light'}} />
      {fl>0 && <AbsoluteFill style={{backgroundColor:'#fff',opacity:fl}} />}
      <Caption f={fr} width={width} height={height} />
    </AbsoluteFill>
  );
};
