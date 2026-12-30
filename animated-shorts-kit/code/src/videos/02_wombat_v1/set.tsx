// TEMPLATE set: pick kits (engine/kits/*) + story props. Rendered before (SetBefore) and after (SetAfter) the characters.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, type Mats} from '../../engine/kits/grocery/store';
import {Car} from '../../engine/kits/downtown/street';
import type {Stage, BasketP} from './stage';

// Separate story basket: unlike the character carry sprite, this prop can roll freely on the street.
const basketWood = new THREE.MeshToonMaterial({color: '#a96d38'});
const basketDark = new THREE.MeshToonMaterial({color: '#684124'});
const basketHandle = new THREE.MeshToonMaterial({color: '#8b552d'});
const fruitMats = ['#d94b32', '#e8a52d', '#6f9c48'].map(color => new THREE.MeshToonMaterial({color}));
const basketBaseGeo = new THREE.BoxGeometry(0.68, 0.07, 0.46);
const basketRailGeo = new THREE.BoxGeometry(0.68, 0.045, 0.055);
const basketSideGeo = new THREE.BoxGeometry(0.055, 0.28, 0.46);
const basketFruitGeo = new THREE.SphereGeometry(0.075, 12, 10);
const basketHandleGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.34, 8);
const brokenHandleGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.24, 8);
const phoneBody = new THREE.MeshToonMaterial({color:'#202735'});
const phoneScreen = new THREE.MeshBasicMaterial({color:'#9fc7dc'});
const phoneGeo = new THREE.BoxGeometry(0.12,0.22,0.025);
const screenGeo = new THREE.PlaneGeometry(0.09,0.17);
const BasketProp: React.FC<{b: BasketP}> = ({b}) => {
  const fruitCount = Math.max(0, Math.min(6, b.fruit ?? 4));
  return <group position={b.p} rotation={[0, b.ry ?? 0, b.roll ?? 0]}>
    <mesh geometry={basketBaseGeo} material={basketDark} position={[0, 0.12, 0]} castShadow receiveShadow />
    {[0, 1, 2, 3].map(i => <mesh key={'front'+i} geometry={basketRailGeo} material={basketWood} position={[0, 0.18 + i * 0.055, -0.205]} castShadow />)}
    {[0, 1, 2, 3].map(i => <mesh key={'back'+i} geometry={basketRailGeo} material={basketWood} position={[0, 0.18 + i * 0.055, 0.205]} castShadow />)}
    <mesh geometry={basketSideGeo} material={basketWood} position={[-0.31, 0.28, 0]} castShadow />
    <mesh geometry={basketSideGeo} material={basketWood} position={[0.31, 0.28, 0]} castShadow />
    {[-0.2, 0.2].map((x, i) => <mesh key={'handle'+i} geometry={basketHandleGeo} material={basketHandle} position={[x, 0.48, 0]} rotation={[0, 0, (i ? -1 : 1) * 0.22]} castShadow />)}
    {!b.broken && <mesh geometry={basketRailGeo} material={basketHandle} position={[0, 0.63, 0]} scale={[0.7, 1, 0.7]} castShadow />}
    {b.broken && <mesh geometry={brokenHandleGeo} material={basketHandle} position={[0.36,0.18,0.02]} rotation={[0,0,Math.PI/2]} castShadow />}
    {Array.from({length: fruitCount}, (_, i) => <mesh key={'fruit'+i} geometry={basketFruitGeo} material={fruitMats[i % fruitMats.length]} position={[-0.2 + (i % 3) * 0.19, 0.39 + (i % 2) * 0.035, (i % 2 ? 0.08 : -0.08)]} rotation={[0, (b.spin ?? 0) + i * 0.7, 0]} castShadow />)}
    {b.spilled && [[0.52,0.08,0.12],[-0.48,0.08,-0.1],[0.18,0.08,-0.48]].map(([x,y,z],i)=><mesh key={'spill'+i} geometry={basketFruitGeo} material={fruitMats[(i+1)%fruitMats.length]} position={[x,y,z]} castShadow />)}
  </group>;
};
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'audio/voice.wav', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({d, f, st, tod}) => (<>
  {/* Open sidewalk stage: avoid repeated storefront facades in every reverse angle. */}
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 40]} receiveShadow>
    <planeGeometry args={[120, 100]} /><primitive object={d.street} attach="material" />
  </mesh>
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 9.15]} receiveShadow>
    <planeGeometry args={[120, 2.7]} /><primitive object={d.walk} attach="material" />
  </mesh>
  <mesh position={[0, 0.02, 7.78]} receiveShadow>
    <boxGeometry args={[120, 0.18, 0.18]} /><meshToonMaterial color="#b8ad98" />
  </mesh>
  {st.cars.map((c, i) => <Car key={i} c={c} />)}
</>);
const PhoneProp: React.FC<{p: [number,number,number]; ry?: number; tilt?: number}> = ({p,ry=0,tilt=0}) => {
  // Grounded phones lie flat with the screen facing upward; recovered phones stay upright in the hand.
  const onGround = p[1] < 0.3;
  return <group position={p} rotation={[onGround ? -Math.PI / 2 : 0, ry, tilt]}>
    <mesh geometry={phoneGeo} material={phoneBody} castShadow />
    <mesh geometry={screenGeo} material={phoneScreen} position={[0,0,0.014]} />
  </group>;
};
export const SetAfter: React.FC<P> = ({st}) => <>
  {st.basket && <BasketProp b={st.basket} />}
  {st.phones.map((p,i)=><PhoneProp key={'phone'+i} p={p.p} ry={p.ry} tilt={p.tilt} />)}
</>;
