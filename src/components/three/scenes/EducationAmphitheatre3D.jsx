import React, { useMemo, useEffect } from 'react';
import { createOakWoodTexture } from '../proceduralTextures';
import { StudioLighting, ArchitecturalShadow, GentleDrift } from '../StudioRig';

/**
 * Education & Training: Warm Scandinavian Oak & Deep Emerald Lecture Amphitheatre Maquette.
 * Curved terraced timber steps, emerald seating arcs, acoustic slatted backdrop, limestone lectern.
 */
export default function EducationAmphitheatre3D() {
  const oak = useMemo(() => createOakWoodTexture('#D4B68B', '#AA875B'), []);
  useEffect(() => () => oak.dispose(), [oak]);

  const tiers = [
    { r: 1.55, h: 0.22, y: 0.11 },
    { r: 2.08, h: 0.44, y: 0.22 },
    { r: 2.6, h: 0.66, y: 0.33 },
  ];

  return (
    <>
      <StudioLighting keyColor="#FFF3DB" rimColor="#6EC7A8" fillColor="#F5E5C6" />
      <GentleDrift strength={0.1} speed={0.18}>
        <group position={[0, -0.62, 0.1]}>
          {/* Matte Architectural Base */}
          <mesh position={[0, -0.06, 0]}>
            <cylinderGeometry args={[3.05, 3.16, 0.12, 48]} />
            <meshStandardMaterial color="#0A2820" roughness={0.58} />
          </mesh>

          {/* Curved Oak Amphitheatre Tiers + Emerald Cushion Bands */}
          {tiers.map((t, i) => (
            <group key={i}>
              <mesh position={[0, t.y, 0]} rotation={[0, Math.PI, 0]}>
                <cylinderGeometry args={[t.r, t.r, t.h, 40, 1, false, -Math.PI * 0.48, Math.PI * 0.96]} />
                <meshStandardMaterial map={oak} roughness={0.48} />
              </mesh>
              {/* Emerald seating cushion ring */}
              <mesh position={[0, t.h + 0.045, 0]} rotation={[Math.PI / 2, 0, Math.PI * 0.04]}>
                <torusGeometry args={[t.r - 0.18, 0.08, 12, 36, Math.PI * 0.92]} />
                <meshStandardMaterial color={i === 1 ? '#C8A96B' : '#135E49'} roughness={0.72} />
              </mesh>
            </group>
          ))}

          {/* Front Stage Floor */}
          <mesh position={[0, 0.05, -0.62]}>
            <boxGeometry args={[2.9, 0.1, 1.35]} />
            <meshStandardMaterial map={oak} roughness={0.46} />
          </mesh>

          {/* Minimalist Limestone & Brass Lectern */}
          <group position={[-0.45, 0.1, -0.45]}>
            <mesh position={[0, 0.28, 0]}>
              <boxGeometry args={[0.38, 0.56, 0.28]} />
              <meshStandardMaterial color="#ECE4D6" roughness={0.55} />
            </mesh>
            <mesh position={[0, 0.58, 0]} rotation={[-0.22, 0, 0]}>
              <boxGeometry args={[0.46, 0.04, 0.34]} />
              <meshStandardMaterial color="#D4B475" metalness={0.88} roughness={0.22} />
            </mesh>
          </group>

          {/* Warm Acoustic Vertical Oak Louver Backdrop Wall */}
          <group position={[0, 0.92, -1.32]}>
            <mesh>
              <boxGeometry args={[3.15, 1.68, 0.08]} />
              <meshStandardMaterial color="#0F352A" roughness={0.62} />
            </mesh>
            {Array.from({ length: 13 }).map((_, idx) => (
              <mesh key={idx} position={[-1.44 + idx * 0.24, 0, 0.065]}>
                <boxGeometry args={[0.075, 1.6, 0.06]} />
                <meshStandardMaterial map={oak} roughness={0.48} />
              </mesh>
            ))}
            {/* Brass Top Header Beam */}
            <mesh position={[0, 0.87, 0.04]}>
              <boxGeometry args={[3.22, 0.06, 0.14]} />
              <meshStandardMaterial color="#D4B475" metalness={0.92} roughness={0.2} />
            </mesh>
          </group>

          <ArchitecturalShadow y={-0.13} opacity={0.42} scale={8} />
        </group>
      </GentleDrift>
    </>
  );
}
