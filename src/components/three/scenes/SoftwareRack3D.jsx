import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { createTechBusTexture } from '../proceduralTextures';
import { StudioLighting, ArchitecturalShadow, GentleDrift } from '../StudioRig';

/**
 * Software & IT Services: Precision Anodized Server & Modular Blade Cutaway.
 * Machined aluminum open chassis, procedural PCB baseplate, staggered sliding compute blades,
 * cool-blue optical bus bars, and frosted-glass API abstraction layer.
 */
function ComputeBlade({ index, x }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.position.z = Math.sin(t * 0.7 + index * 0.9) * 0.14;
  });

  return (
    <group ref={ref} position={[x, 0.98, 0]}>
      {/* Main machined dark-slate blade body */}
      <mesh>
        <boxGeometry args={[0.38, 1.56, 1.72]} />
        <meshStandardMaterial color="#14233E" metalness={0.76} roughness={0.28} />
      </mesh>
      {/* Brushed aluminum front bezel */}
      <mesh position={[0, 0, 0.87]}>
        <boxGeometry args={[0.34, 1.48, 0.03]} />
        <meshStandardMaterial color="#9BB2D1" metalness={0.9} roughness={0.24} />
      </mesh>
      {/* Vertical cooling louver ribs */}
      {[-0.45, -0.15, 0.15, 0.45].map((ry) => (
        <mesh key={ry} position={[0, ry, 0.895]}>
          <boxGeometry args={[0.26, 0.04, 0.025]} />
          <meshStandardMaterial color="#0D192E" roughness={0.5} />
        </mesh>
      ))}
      {/* Subtle status optical bar */}
      <mesh position={[0, 0.62, 0.895]}>
        <boxGeometry args={[0.2, 0.028, 0.02]} />
        <meshStandardMaterial
          color={index === 2 ? '#FFE3A8' : '#7BB8FF'}
          emissive={index === 2 ? '#D4B475' : '#3C86F0'}
          emissiveIntensity={0.9}
        />
      </mesh>
    </group>
  );
}

export default function SoftwareRack3D() {
  const pcb = useMemo(() => createTechBusTexture('#0A162B', '#5CA0F2'), []);
  useEffect(() => () => pcb.dispose(), [pcb]);

  return (
    <>
      <StudioLighting keyColor="#EAF2FF" rimColor="#5CA0F2" fillColor="#C6DEFF" />
      <GentleDrift strength={0.1} speed={0.2}>
        <group position={[0, -0.82, 0]}>
          {/* Etched PCB Baseplate */}
          <mesh position={[0, 0.06, 0]}>
            <boxGeometry args={[4.2, 0.12, 2.7]} />
            <meshStandardMaterial map={pcb} roughness={0.42} metalness={0.48} />
          </mesh>
          {/* Machined Aluminum Bottom Rail */}
          <mesh position={[0, 0.16, 0]}>
            <boxGeometry args={[3.72, 0.08, 2.15]} />
            <meshStandardMaterial color="#8BA0BD" metalness={0.88} roughness={0.22} />
          </mesh>

          {/* 5 Modular Compute Blades */}
          {[-1.28, -0.64, 0, 0.64, 1.28].map((x, idx) => (
            <ComputeBlade key={idx} index={idx} x={x} />
          ))}

          {/* Top Open Structural Chassis Frame */}
          <mesh position={[0, 1.84, 0.96]}>
            <boxGeometry args={[3.76, 0.08, 0.12]} />
            <meshStandardMaterial color="#9BB2D1" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0, 1.84, -0.96]}>
            <boxGeometry args={[3.76, 0.08, 0.12]} />
            <meshStandardMaterial color="#9BB2D1" metalness={0.9} roughness={0.2} />
          </mesh>
          {/* Corner Standoff Pillars */}
          {[-1.82, 1.82].map((cx) =>
            [-0.96, 0.96].map((cz) => (
              <mesh key={`${cx}-${cz}`} position={[cx, 1.0, cz]}>
                <boxGeometry args={[0.1, 1.72, 0.1]} />
                <meshStandardMaterial color="#B9CBE2" metalness={0.92} roughness={0.18} />
              </mesh>
            ))
          )}

          {/* Frosted Glass API Layer Canopy */}
          <mesh position={[0, 2.02, 0]}>
            <boxGeometry args={[3.5, 0.04, 1.9]} />
            <meshPhysicalMaterial
              color="#A6CCFF"
              transparent
              opacity={0.34}
              roughness={0.18}
              metalness={0.15}
              clearcoat={1}
            />
          </mesh>
          <mesh position={[0, 2.045, 0.95]}>
            <boxGeometry args={[3.52, 0.02, 0.02]} />
            <meshStandardMaterial color="#D4B475" metalness={0.92} roughness={0.18} />
          </mesh>

          <ArchitecturalShadow y={-0.01} opacity={0.46} scale={8} />
        </group>
      </GentleDrift>
    </>
  );
}
