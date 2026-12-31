import React, { useMemo, useEffect } from 'react';
import { createOakWoodTexture } from '../proceduralTextures';
import { StudioLighting, ArchitecturalShadow, GentleDrift } from '../StudioRig';

/**
 * Franchise Overview: Museum-Grade Flagship Business Centre Architectural Maquette.
 * Clearly conceptual: stepped stone plaza, warm-lit glazed reception atrium, vertical brass louvers,
 * cantilevered roof, flanking training wing, sculptural architectural planters & entry bollards.
 */
function SculpturalTree({ position }) {
  return (
    <group position={position}>
      {/* Planter box */}
      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[0.52, 0.24, 0.52]} />
        <meshStandardMaterial color="#2A2F3A" roughness={0.7} />
      </mesh>
      {/* Trunk */}
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.03, 0.045, 0.42, 8]} />
        <meshStandardMaterial color="#5A4432" roughness={0.9} />
      </mesh>
      {/* Layered architectural cypress canopy (not generic sphere) */}
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.14, 0.24, 0.42, 7]} />
        <meshStandardMaterial color="#2E4C3E" roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.0, 0]}>
        <cylinderGeometry args={[0.03, 0.16, 0.34, 7]} />
        <meshStandardMaterial color="#3B624F" roughness={0.85} />
      </mesh>
    </group>
  );
}

export default function FranchiseAtrium3D() {
  const timber = useMemo(() => createOakWoodTexture('#8E6E47', '#674D2E'), []);
  useEffect(() => () => timber.dispose(), [timber]);

  return (
    <>
      <StudioLighting keyColor="#FFE9C2" rimColor="#C9A86A" fillColor="#FFE2A8" />
      <GentleDrift strength={0.09} speed={0.18}>
        <group position={[0, -0.78, 0]}>
          {/* Chamfered Matte Charcoal Pedestal */}
          <mesh position={[0, -0.14, 0]}>
            <boxGeometry args={[5.4, 0.28, 3.8]} />
            <meshStandardMaterial color="#14171D" roughness={0.62} metalness={0.25} />
          </mesh>
          {/* Warm Travertine Entry Plaza */}
          <mesh position={[0, 0.04, 0]}>
            <boxGeometry args={[4.9, 0.08, 3.3]} />
            <meshStandardMaterial color="#2E323C" roughness={0.58} metalness={0.15} />
          </mesh>
          {/* Entry Walkway */}
          <mesh position={[-0.65, 0.085, 1.05]}>
            <boxGeometry args={[1.1, 0.02, 1.25]} />
            <meshStandardMaterial color="#C8BBA6" roughness={0.65} />
          </mesh>

          {/* Main Double-Height Glazed Reception Pavilion */}
          <group position={[-0.65, 0.08, -0.25]}>
            {/* Warm glowing interior atrium core */}
            <mesh position={[0, 0.72, -0.12]}>
              <boxGeometry args={[2.1, 1.38, 1.3]} />
              <meshStandardMaterial
                color="#FFE5B8"
                emissive="#D99B43"
                emissiveIntensity={0.34}
                roughness={0.6}
              />
            </mesh>
            {/* Dark architectural outer stone frame */}
            <mesh position={[0, 0.78, 0.6]}>
              <boxGeometry args={[2.35, 1.52, 0.05]} />
              <meshPhysicalMaterial
                color="#1E2532"
                transparent
                opacity={0.42}
                roughness={0.1}
                metalness={0.5}
                clearcoat={1}
              />
            </mesh>
            {/* Timber soffit ceiling */}
            <mesh position={[0, 1.54, 0.12]}>
              <boxGeometry args={[2.68, 0.08, 2.08]} />
              <meshStandardMaterial map={timber} roughness={0.48} />
            </mesh>
            {/* Cantilevered Roof Fascia in Brushed Champagne Brass */}
            <mesh position={[0, 1.62, 0.12]}>
              <boxGeometry args={[2.76, 0.1, 2.16]} />
              <meshStandardMaterial color="#D4B475" metalness={0.92} roughness={0.18} />
            </mesh>
            {/* Vertical Champagne Louver Fins */}
            {[-1.08, -0.84, -0.6, 0.6, 0.84, 1.08].map((lx) => (
              <mesh key={lx} position={[lx, 0.78, 0.68]}>
                <boxGeometry args={[0.045, 1.56, 0.16]} />
                <meshStandardMaterial color="#C8A96B" metalness={0.9} roughness={0.22} />
              </mesh>
            ))}
          </group>

          {/* Flanking Education & Consultation Wing */}
          <group position={[1.38, 0.08, -0.1]}>
            <mesh position={[0, 0.56, 0]}>
              <boxGeometry args={[1.65, 1.12, 1.55]} />
              <meshStandardMaterial color="#232833" roughness={0.48} metalness={0.35} />
            </mesh>
            {/* Horizontal ribbon window glowing subtly */}
            <mesh position={[0, 0.64, 0.785]}>
              <boxGeometry args={[1.4, 0.36, 0.02]} />
              <meshStandardMaterial
                color="#FFE5BA"
                emissive="#CC923E"
                emissiveIntensity={0.28}
                roughness={0.25}
              />
            </mesh>
            <mesh position={[0, 1.15, 0]}>
              <boxGeometry args={[1.74, 0.07, 1.64]} />
              <meshStandardMaterial color="#B89756" metalness={0.88} roughness={0.22} />
            </mesh>
          </group>

          {/* Warm Entry Bollard Lights */}
          {[-1.28, -0.02].map((bx) => (
            <group key={bx} position={[bx, 0.08, 1.28]}>
              <mesh position={[0, 0.18, 0]}>
                <boxGeometry args={[0.06, 0.36, 0.06]} />
                <meshStandardMaterial color="#1D222B" metalness={0.7} roughness={0.3} />
              </mesh>
              <mesh position={[0, 0.33, 0]}>
                <boxGeometry args={[0.064, 0.06, 0.064]} />
                <meshStandardMaterial color="#FFF1CF" emissive="#F0B85A" emissiveIntensity={1.1} />
              </mesh>
            </group>
          ))}

          {/* Sculptural Architectural Planter Trees */}
          <SculpturalTree position={[-2.05, 0.08, 1.05]} />
          <SculpturalTree position={[2.0, 0.08, 1.1]} />

          <ArchitecturalShadow y={-0.28} opacity={0.5} scale={10} />
        </group>
      </GentleDrift>
    </>
  );
}
