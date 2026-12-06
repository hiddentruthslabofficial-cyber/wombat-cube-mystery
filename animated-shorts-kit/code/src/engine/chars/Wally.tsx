import React from 'react';

type WallyProps = {
  frame: number;
  position?: [number, number, number];
};

export const Wally: React.FC<WallyProps> = ({
  frame,
  position = [0, 0, 7.4],
}) => {
  const swing = Math.sin(frame / 8) * 0.18;
  const blink = Math.sin(frame / 37) > 0.96 ? 0.12 : 1;

  return (
    <group position={position}>
      {/* Main body */}
      <mesh position={[0, 1.05, 0]} castShadow>
        <sphereGeometry args={[0.62, 32, 32]} />
        <meshStandardMaterial color="#8B6045" roughness={0.9} />
      </mesh>

      {/* Cream belly */}
      <mesh position={[0, 0.98, 0.49]} scale={[0.43, 0.62, 0.16]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color="#E8D2AE" />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.88, 0.05]} castShadow>
        <sphereGeometry args={[0.53, 32, 32]} />
        <meshStandardMaterial color="#996B4D" roughness={0.85} />
      </mesh>

      {/* Ears */}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 0.39, 2.29, 0.02]}>
          <sphereGeometry args={[0.19, 24, 24]} />
          <meshStandardMaterial color="#795039" />
        </mesh>
      ))}

      {/* Inner ears */}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 0.39, 2.30, 0.17]} scale={[0.09, 0.11, 0.035]}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color="#D99A91" />
        </mesh>
      ))}

      {/* Muzzle */}
      <mesh position={[0, 1.70, 0.49]} scale={[0.32, 0.23, 0.16]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color="#E8D2AE" />
      </mesh>

      {/* Nose */}
      <mesh position={[0, 1.79, 0.65]} scale={[0.13, 0.09, 0.08]}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshStandardMaterial color="#302321" />
      </mesh>

      {/* Eyes */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.20, 1.99, 0.48]}>
          <mesh scale={[0.085, 0.085 * blink, 0.045]}>
            <sphereGeometry args={[1, 24, 24]} />
            <meshStandardMaterial color="white" />
          </mesh>
          <mesh position={[0, 0, 0.04]} scale={[0.039, 0.055 * blink, 0.025]}>
            <sphereGeometry args={[1, 24, 24]} />
            <meshStandardMaterial color="#211815" />
          </mesh>
        </group>
      ))}

      {/* Arms */}
      {[-1, 1].map((side) => (
        <group
          key={side}
          position={[side * 0.53, 1.35, 0.05]}
          rotation={[0, 0, side * (0.25 + swing)]}
        >
          <mesh position={[side * 0.10, -0.22, 0]} rotation={[0, 0, -side * 0.2]}>
            <capsuleGeometry args={[0.105, 0.42, 6, 12]} />
            <meshStandardMaterial color="#8B6045" />
          </mesh>
          <mesh position={[side * 0.13, -0.45, 0.04]}>
            <sphereGeometry args={[0.12, 20, 20]} />
            <meshStandardMaterial color="#795039" />
          </mesh>
        </group>
      ))}

      {/* Feet */}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 0.27, 0.18, 0.13]} scale={[0.22, 0.18, 0.34]}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color="#624332" />
        </mesh>
      ))}
    </group>
  );
};
