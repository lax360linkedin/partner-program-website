import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { createTechBusTexture } from '../proceduralTextures';
import { StudioLighting, ArchitecturalShadow, GentleDrift } from '../StudioRig';

/**
 * AI & Automation: Precision Optical Pipeline & Routing Channel Table.
 * Zero humanoid robots, zero torus knots — inspired by Leica optics & Braun industrial design.
 * Visually communicates classifying → drafting → routing across WhatsApp, Email & CRM rails.
 */
function PulseCarrier({ z, speed, phase, color }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const p = ((state.clock.elapsedTime * speed) + phase) % 1;
    ref.current.position.x = -2.25 + p * 4.5;
    // Slight deterministic vertical lift passing over the central optical gate
    const overGate = Math.exp(-Math.pow((p - 0.5) * 9, 2));
    ref.current.position.y = 0.24 + overGate * 0.14;
  });

  return (
    <mesh ref={ref} position={[-2.2, 0.24, z]}>
      <boxGeometry args={[0.38, 0.09, 0.16]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.75}
        metalness={0.4}
        roughness={0.2}
      />
    </mesh>
  );
}

export default function AIFlowLoom3D() {
  const tex = useMemo(() => createTechBusTexture('#110E2D', '#9B87F5'), []);
  const gateRef = useRef();

  useEffect(() => () => tex.dispose(), [tex]);

  useFrame((state) => {
    if (!gateRef.current) return;
    gateRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.85) * 0.14;
  });

  const rails = [-0.88, 0, 0.88];

  return (
    <>
      <StudioLighting keyColor="#F3EEFF" rimColor="#9C88F5" fillColor="#E5CFA0" />
      <GentleDrift strength={0.09} speed={0.2}>
        <group position={[0, -0.45, 0]}>
          {/* Dark Slate Machined Routing Slab */}
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[5.2, 0.24, 3.1]} />
            <meshStandardMaterial map={tex} roughness={0.44} metalness={0.38} />
          </mesh>
          <mesh position={[0, 0.125, 0]}>
            <boxGeometry args={[5.24, 0.015, 3.14]} />
            <meshStandardMaterial color="#8A76E8" metalness={0.85} roughness={0.25} />
          </mesh>

          {/* 3 Recessed Machined Brass & Slate Input/Output Channels */}
          {rails.map((z, i) => (
            <group key={z} position={[0, 0.14, z]}>
              <mesh>
                <boxGeometry args={[4.7, 0.04, 0.34]} />
                <meshStandardMaterial color="#191642" roughness={0.5} metalness={0.45} />
              </mesh>
              <mesh position={[0, 0.025, 0.17]}>
                <boxGeometry args={[4.72, 0.03, 0.025]} />
                <meshStandardMaterial color="#C8A96B" metalness={0.92} roughness={0.2} />
              </mesh>
              <mesh position={[0, 0.025, -0.17]}>
                <boxGeometry args={[4.72, 0.03, 0.025]} />
                <meshStandardMaterial color="#C8A96B" metalness={0.92} roughness={0.2} />
              </mesh>
              <PulseCarrier
                z={0}
                speed={0.26 + i * 0.05}
                phase={i * 0.34}
                color={i === 1 ? '#F2D8A0' : '#B5A3FF'}
              />
            </group>
          ))}

          {/* Left Classification Optical Block */}
          <group position={[-0.95, 0.56, 0]}>
            <mesh>
              <boxGeometry args={[0.36, 0.86, 2.55]} />
              <meshPhysicalMaterial
                color="#8E7AF2"
                transparent
                opacity={0.48}
                roughness={0.12}
                metalness={0.25}
                clearcoat={1}
              />
            </mesh>
            <mesh position={[0, 0.45, 0]}>
              <boxGeometry args={[0.4, 0.05, 2.6]} />
              <meshStandardMaterial color="#D4B475" metalness={0.92} roughness={0.18} />
            </mesh>
          </group>

          {/* Central Precision Routing Prism Bridge (subtly oscillating) */}
          <group ref={gateRef} position={[0.15, 0.65, 0]}>
            <mesh rotation={[0, Math.PI / 4, 0]}>
              <boxGeometry args={[0.92, 0.92, 0.92]} />
              <meshPhysicalMaterial
                color="#C7B9FF"
                transparent
                opacity={0.38}
                roughness={0.08}
                metalness={0.2}
                clearcoat={1}
              />
            </mesh>
            <mesh position={[0, -0.46, 0]}>
              <cylinderGeometry args={[0.52, 0.58, 0.1, 32]} />
              <meshStandardMaterial color="#241F59" metalness={0.78} roughness={0.25} />
            </mesh>
            <mesh position={[0, 0.5, 0]}>
              <cylinderGeometry args={[0.28, 0.36, 0.08, 32]} />
              <meshStandardMaterial color="#D4B475" metalness={0.92} roughness={0.18} />
            </mesh>
          </group>

          {/* Right Output Manifold Pillars */}
          {rails.map((z) => (
            <group key={`out-${z}`} position={[2.25, 0.36, z]}>
              <mesh>
                <boxGeometry args={[0.26, 0.48, 0.44]} />
                <meshStandardMaterial color="#4B40A0" metalness={0.75} roughness={0.24} />
              </mesh>
              <mesh position={[0, 0.25, 0]}>
                <boxGeometry args={[0.28, 0.03, 0.46]} />
                <meshStandardMaterial color="#D4B475" metalness={0.9} roughness={0.2} />
              </mesh>
            </group>
          ))}

          <ArchitecturalShadow y={-0.13} opacity={0.48} scale={9} />
        </group>
      </GentleDrift>
    </>
  );
}
