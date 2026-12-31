import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { createEditorialBoardTexture, createOakWoodTexture } from '../proceduralTextures';
import { StudioLighting, ArchitecturalShadow, GentleDrift } from '../StudioRig';

/**
 * Digital Marketing: Luxury Editorial Art-Direction Desk & Studio Lightbox Stage.
 * Staggered framed creative campaign swatch boards, translucent acetate sheet,
 * and brushed-brass studio desk lamp casting warm amber light.
 */
function SwatchBoard({ texture, position, rotation, size = [1.45, 1.05, 0.045], sway = 0 }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = rotation[2] + Math.sin(state.clock.elapsedTime * 0.55 + sway) * 0.02;
  });

  return (
    <group ref={ref} position={position} rotation={rotation}>
      <mesh>
        <boxGeometry args={size} />
        <meshStandardMaterial color="#211218" roughness={0.45} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0, size[2] / 2 + 0.004]}>
        <planeGeometry args={[size[0] - 0.08, size[1] - 0.08]} />
        <meshStandardMaterial map={texture} roughness={0.72} />
      </mesh>
    </group>
  );
}

export default function MarketingStudio3D() {
  const timber = useMemo(() => createOakWoodTexture('#4D2A24', '#2F1713'), []);
  const boardA = useMemo(() => createEditorialBoardTexture('#7D1F37', '#E0824E', '#F7F1E8'), []);
  const boardB = useMemo(() => createEditorialBoardTexture('#E0824E', '#2A1822', '#FBF6EE'), []);
  const boardC = useMemo(() => createEditorialBoardTexture('#261420', '#D4B475', '#F1E8DA'), []);

  useEffect(() => {
    return () => {
      timber.dispose();
      boardA.dispose();
      boardB.dispose();
      boardC.dispose();
    };
  }, [timber, boardA, boardB, boardC]);

  return (
    <>
      <StudioLighting keyColor="#FFE4C2" rimColor="#E88B5D" fillColor="#FFD2A3" />
      <GentleDrift strength={0.09} speed={0.2}>
        <group position={[0, -0.58, 0]}>
          {/* Dark Timber Art-Direction Tabletop */}
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[5.1, 0.2, 3.0]} />
            <meshStandardMaterial map={timber} roughness={0.44} metalness={0.1} />
          </mesh>
          <mesh position={[0, 0.105, 0]}>
            <boxGeometry args={[5.14, 0.015, 3.04]} />
            <meshStandardMaterial color="#D4B475" metalness={0.88} roughness={0.22} />
          </mesh>

          {/* Back Editorial Display Rail */}
          <mesh position={[0, 0.26, -0.92]}>
            <boxGeometry args={[4.4, 0.32, 0.16]} />
            <meshStandardMaterial color="#1F0D14" roughness={0.5} />
          </mesh>

          {/* 3 Staggered Framed Campaign Swatch Boards */}
          <SwatchBoard
            texture={boardA}
            position={[-1.35, 1.02, -0.78]}
            rotation={[-0.12, 0.22, -0.04]}
            sway={0}
          />
          <SwatchBoard
            texture={boardB}
            position={[0.05, 1.18, -0.55]}
            rotation={[-0.08, -0.06, 0.02]}
            size={[1.65, 1.2, 0.05]}
            sway={1.4}
          />
          <SwatchBoard
            texture={boardC}
            position={[1.45, 0.96, -0.76]}
            rotation={[-0.14, -0.24, 0.05]}
            sway={2.7}
          />

          {/* Physical Color Swatch Fan Resting on Desk */}
          {['#7D1F37', '#B83D47', '#E0824E', '#D4B475', '#F4ECE0'].map((c, i) => (
            <mesh
              key={c}
              position={[-0.95 + i * 0.28, 0.13, 0.65]}
              rotation={[0, -0.25 + i * 0.14, 0]}
            >
              <boxGeometry args={[0.42, 0.03, 0.68]} />
              <meshStandardMaterial color={c} roughness={0.62} />
            </mesh>
          ))}

          {/* Brushed-Brass Architectural Studio Desk Lamp */}
          <group position={[1.72, 0.1, 0.65]}>
            <mesh position={[0, 0.04, 0]}>
              <cylinderGeometry args={[0.32, 0.36, 0.08, 28]} />
              <meshStandardMaterial color="#D4B475" metalness={0.92} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.72, 0]} rotation={[0, 0, 0.18]}>
              <cylinderGeometry args={[0.03, 0.035, 1.38, 12]} />
              <meshStandardMaterial color="#C8A96B" metalness={0.9} roughness={0.22} />
            </mesh>
            {/* Conical brass shade */}
            <mesh position={[-0.3, 1.34, 0]} rotation={[0, 0, 0.65]}>
              <cylinderGeometry args={[0.14, 0.34, 0.32, 24]} />
              <meshStandardMaterial color="#D4B475" metalness={0.92} roughness={0.2} />
            </mesh>
            {/* Warm glowing bulb diffuser */}
            <mesh position={[-0.38, 1.24, 0]}>
              <cylinderGeometry args={[0.18, 0.18, 0.03, 20]} />
              <meshStandardMaterial color="#FFF1D6" emissive="#FFA657" emissiveIntensity={1.2} />
            </mesh>
          </group>

          <ArchitecturalShadow y={-0.11} opacity={0.48} scale={9} />
        </group>
      </GentleDrift>
    </>
  );
}
