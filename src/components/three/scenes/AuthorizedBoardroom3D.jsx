import React, { useMemo, useEffect } from 'react';
import { createOakWoodTexture } from '../proceduralTextures';
import { StudioLighting, ArchitecturalShadow, GentleDrift } from '../StudioRig';

/**
 * Authorized Partner: Executive Dual-Desk Boardroom & Smoked-Glass Collaboration Bridge.
 * Communicates active partnership sales coordination bridged to centralized LAX360 delivery.
 */
export default function AuthorizedBoardroom3D() {
  const wood = useMemo(() => createOakWoodTexture('#3C2B22', '#261A14'), []);
  useEffect(() => () => wood.dispose(), [wood]);

  return (
    <>
      <StudioLighting keyColor="#DCEBFF" rimColor="#7BA8F0" fillColor="#E8D2A8" />
      <GentleDrift strength={0.12} speed={0.2}>
        <group position={[0, -0.55, 0]}>
          {/* Matte architectural floor plinth */}
          <mesh position={[0, -0.08, 0]}>
            <boxGeometry args={[5.4, 0.16, 3.2]} />
            <meshStandardMaterial color="#0C172B" roughness={0.55} metalness={0.3} />
          </mesh>
          <mesh position={[0, 0.005, 0]}>
            <boxGeometry args={[5.44, 0.015, 3.24]} />
            <meshStandardMaterial color="#6F9FE8" metalness={0.85} roughness={0.25} />
          </mesh>

          {/* Back architectural glass window wall with slim mullions */}
          <mesh position={[0, 1.15, -1.45]}>
            <boxGeometry args={[5.1, 2.25, 0.08]} />
            <meshPhysicalMaterial
              color="#1A325C"
              roughness={0.12}
              metalness={0.45}
              transparent
              opacity={0.55}
              clearcoat={1}
            />
          </mesh>
          {[-2.4, -1.2, 0, 1.2, 2.4].map((x) => (
            <mesh key={x} position={[x, 1.15, -1.4]}>
              <boxGeometry args={[0.06, 2.3, 0.12]} />
              <meshStandardMaterial color="#384D72" metalness={0.82} roughness={0.26} />
            </mesh>
          ))}
          <mesh position={[0, 2.3, -1.4]}>
            <boxGeometry args={[5.16, 0.07, 0.14]} />
            <meshStandardMaterial color="#D4B475" metalness={0.92} roughness={0.2} />
          </mesh>

          {/* Left Executive Desk — Authorized Partner */}
          <group position={[-1.45, 0, 0.15]}>
            <mesh position={[0, 0.62, 0]}>
              <boxGeometry args={[1.65, 0.08, 1.15]} />
              <meshStandardMaterial map={wood} roughness={0.38} metalness={0.15} />
            </mesh>
            <mesh position={[-0.68, 0.3, 0]}>
              <boxGeometry args={[0.08, 0.6, 0.96]} />
              <meshStandardMaterial color="#1D2638" metalness={0.75} roughness={0.28} />
            </mesh>
            <mesh position={[0.68, 0.3, 0]}>
              <boxGeometry args={[0.08, 0.6, 0.96]} />
              <meshStandardMaterial color="#1D2638" metalness={0.75} roughness={0.28} />
            </mesh>
            {/* Slim leather folio & brass pen bar */}
            <mesh position={[0, 0.675, 0.05]} rotation={[0, 0.14, 0]}>
              <boxGeometry args={[0.56, 0.025, 0.38]} />
              <meshStandardMaterial color="#27477D" roughness={0.5} />
            </mesh>
            {/* Partner seating blocks */}
            {[-0.4, 0.4].map((ox) => (
              <mesh key={ox} position={[ox, 0.28, 0.85]}>
                <boxGeometry args={[0.42, 0.44, 0.42]} />
                <meshStandardMaterial color="#325082" roughness={0.62} />
              </mesh>
            ))}
          </group>

          {/* Right Executive Desk — LAX360 Technical & Sales Support */}
          <group position={[1.45, 0, 0.15]}>
            <mesh position={[0, 0.62, 0]}>
              <boxGeometry args={[1.65, 0.08, 1.15]} />
              <meshStandardMaterial map={wood} roughness={0.38} metalness={0.15} />
            </mesh>
            <mesh position={[-0.68, 0.3, 0]}>
              <boxGeometry args={[0.08, 0.6, 0.96]} />
              <meshStandardMaterial color="#1D2638" metalness={0.75} roughness={0.28} />
            </mesh>
            <mesh position={[0.68, 0.3, 0]}>
              <boxGeometry args={[0.08, 0.6, 0.96]} />
              <meshStandardMaterial color="#1D2638" metalness={0.75} roughness={0.28} />
            </mesh>
            {/* Standing architectural display frame */}
            <mesh position={[0.15, 0.92, -0.2]} rotation={[0, -0.22, 0]}>
              <boxGeometry args={[0.72, 0.44, 0.035]} />
              <meshStandardMaterial color="#101828" metalness={0.85} roughness={0.18} />
            </mesh>
            <mesh position={[0.15, 0.92, -0.18]} rotation={[0, -0.22, 0]}>
              <boxGeometry args={[0.66, 0.38, 0.01]} />
              <meshStandardMaterial color="#5E95E6" emissive="#2B60B5" emissiveIntensity={0.4} roughness={0.2} />
            </mesh>
            {[-0.4, 0.4].map((ox) => (
              <mesh key={ox} position={[ox, 0.28, 0.85]}>
                <boxGeometry args={[0.42, 0.44, 0.42]} />
                <meshStandardMaterial color="#325082" roughness={0.62} />
              </mesh>
            ))}
          </group>

          {/* Suspended Champagne-Brass & Smoked-Glass Collaboration Bridge */}
          <mesh position={[0, 0.64, 0.15]}>
            <boxGeometry args={[1.38, 0.04, 0.56]} />
            <meshPhysicalMaterial
              color="#A3C6F7"
              roughness={0.08}
              metalness={0.2}
              transparent
              opacity={0.55}
              clearcoat={1}
            />
          </mesh>
          <mesh position={[0, 0.665, 0.43]}>
            <boxGeometry args={[1.42, 0.03, 0.03]} />
            <meshStandardMaterial color="#D4B475" metalness={0.95} roughness={0.18} />
          </mesh>
          <mesh position={[0, 0.665, -0.13]}>
            <boxGeometry args={[1.42, 0.03, 0.03]} />
            <meshStandardMaterial color="#D4B475" metalness={0.95} roughness={0.18} />
          </mesh>

          <ArchitecturalShadow y={-0.16} opacity={0.45} scale={9} />
        </group>
      </GentleDrift>
    </>
  );
}
