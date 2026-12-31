import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer, ContactShadows } from '@react-three/drei';

/**
 * Offline studio softbox reflection rig (zero external HDRI fetches!).
 * Gives glass, anodized aluminum, and brushed brass realistic architectural reflections.
 */
export function StudioLighting({
  keyColor = '#FFF1D6',
  rimColor = '#93B8F2',
  fillColor = '#E6D6B8',
  intensity = 1,
}) {
  return (
    <>
      <ambientLight intensity={0.32 * intensity} color="#F2EFEA" />
      <directionalLight
        position={[7, 10, 6]}
        intensity={1.7 * intensity}
        color={keyColor}
      />
      <directionalLight
        position={[-7, 5, -5]}
        intensity={0.75 * intensity}
        color={rimColor}
      />
      <pointLight
        position={[0, 4.2, 2.5]}
        intensity={0.65 * intensity}
        color={fillColor}
        distance={14}
        decay={2}
      />

      <Environment resolution={256} frames={1}>
        {/* Overhead softbox diffuser */}
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#FFF7EA"
          position={[0, 6, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[12, 8, 1]}
        />
        {/* Side architectural cool strip */}
        <Lightformer
          form="rect"
          intensity={1.6}
          color={rimColor}
          position={[-8, 3, 2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[10, 3, 1]}
        />
        {/* Warm champagne rim strip */}
        <Lightformer
          form="rect"
          intensity={1.9}
          color={keyColor}
          position={[8, 2.5, -2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[9, 2.5, 1]}
        />
        {/* Ground bounce card */}
        <Lightformer
          form="ring"
          intensity={0.7}
          color="#2A3348"
          position={[0, -4, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={18}
        />
      </Environment>
    </>
  );
}

/**
 * Subtle grounded contact shadow under architectural models.
 */
export function ArchitecturalShadow({ y = -0.01, opacity = 0.42, scale = 12, blur = 2.4 }) {
  return (
    <ContactShadows
      position={[0, y, 0]}
      opacity={opacity}
      scale={scale}
      blur={blur}
      far={6}
      resolution={256}
      color="#040812"
      frames={1}
    />
  );
}

/**
 * Gentle pointer-reactive turntable drift so scenes feel alive and tactile
 * without chaotic spinning or fighting user OrbitControls.
 */
export function GentleDrift({ children, strength = 0.08, speed = 0.22 }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    const targetY = Math.sin(t * speed) * strength + state.pointer.x * 0.14;
    const targetX = state.pointer.y * -0.05;
    ref.current.rotation.y += (targetY - ref.current.rotation.y) * 0.04;
    ref.current.rotation.x += (targetX - ref.current.rotation.x) * 0.04;
  });
  return <group ref={ref}>{children}</group>;
}
