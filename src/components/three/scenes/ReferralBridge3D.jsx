import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createRippleRoughnessTexture } from '../proceduralTextures';
import { StudioLighting, GentleDrift } from '../StudioRig';

/**
 * Referral Partner: Serene Architectural Water Courtyard & Ascending Stepping-Stone Bridge.
 * Visually communicates how a single effortless introduction crosses to verified conversion.
 */
function TensionCable({ from, to }) {
  const geom = useMemo(() => {
    const mid = [
      (from[0] + to[0]) / 2,
      Math.max(from[1], to[1]) + 0.55,
      (from[2] + to[2]) / 2,
    ];
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(...from),
      new THREE.Vector3(...mid),
      new THREE.Vector3(...to)
    );
    return new THREE.TubeGeometry(curve, 32, 0.014, 8, false);
  }, [from, to]);

  useEffect(() => () => geom.dispose(), [geom]);

  return (
    <mesh geometry={geom}>
      <meshStandardMaterial color="#D4B475" metalness={0.92} roughness={0.2} />
    </mesh>
  );
}

export default function ReferralBridge3D() {
  const ripple = useMemo(() => createRippleRoughnessTexture(), []);
  const pulseRef = useRef();

  useEffect(() => () => ripple.dispose(), [ripple]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    ripple.offset.x = t * 0.018;
    ripple.offset.y = t * 0.012;
    if (pulseRef.current) {
      const p = (t * 0.28) % 1;
      pulseRef.current.position.x = -2.2 + p * 4.4;
      pulseRef.current.position.y = 0.26 + Math.sin(p * Math.PI) * 0.72 + p * 0.35;
    }
  });

  const steps = [
    { x: -2.1, y: 0.14, z: 0.35, w: 0.9, h: 0.14, c: '#E6DFD2' },
    { x: -1.05, y: 0.32, z: 0.1, w: 0.85, h: 0.12, c: '#DDD4C3' },
    { x: 0, y: 0.5, z: -0.05, w: 0.95, h: 0.12, c: '#4CBBA5' },
    { x: 1.05, y: 0.68, z: -0.1, w: 0.85, h: 0.12, c: '#DDD4C3' },
    { x: 2.1, y: 0.86, z: -0.25, w: 0.95, h: 0.16, c: '#D4B475' },
  ];

  return (
    <>
      <StudioLighting keyColor="#FFF3DE" rimColor="#63D2BC" fillColor="#B8EFE2" />
      <GentleDrift strength={0.1} speed={0.18}>
        <group position={[0, -0.45, 0]}>
          {/* Dark Stone Reflecting Pool Basin */}
          <mesh position={[0, -0.12, 0]}>
            <boxGeometry args={[5.8, 0.24, 3.3]} />
            <meshStandardMaterial color="#061D20" roughness={0.6} />
          </mesh>
          {/* Reflective Teal Water Surface */}
          <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[5.62, 3.12]} />
            <meshPhysicalMaterial
              color="#0C3F44"
              roughnessMap={ripple}
              roughness={0.22}
              metalness={0.45}
              clearcoat={1}
              clearcoatRoughness={0.12}
            />
          </mesh>

          {/* Subtle Basin Brass Rim */}
          <mesh position={[0, 0.025, 1.65]}>
            <boxGeometry args={[5.82, 0.04, 0.04]} />
            <meshStandardMaterial color="#C8A96B" metalness={0.9} roughness={0.22} />
          </mesh>
          <mesh position={[0, 0.025, -1.65]}>
            <boxGeometry args={[5.82, 0.04, 0.04]} />
            <meshStandardMaterial color="#C8A96B" metalness={0.9} roughness={0.22} />
          </mesh>

          {/* Ascending Travertine & Brass Stepping Slabs */}
          {steps.map((s, idx) => (
            <group key={idx} position={[s.x, 0, s.z]}>
              {/* Submerged pier */}
              <mesh position={[0, s.y / 2, 0]}>
                <boxGeometry args={[0.26, s.y, 0.55]} />
                <meshStandardMaterial color="#0E2E30" roughness={0.65} />
              </mesh>
              {/* Floating cantilever slab */}
              <mesh position={[0, s.y, 0]}>
                <boxGeometry args={[s.w, s.h, 1.05]} />
                <meshStandardMaterial
                  color={s.c}
                  metalness={idx === 4 ? 0.86 : idx === 2 ? 0.45 : 0.08}
                  roughness={idx === 4 ? 0.22 : 0.42}
                />
              </mesh>
              {/* Soft edge strip */}
              <mesh position={[0, s.y + s.h / 2 + 0.01, 0]}>
                <boxGeometry args={[s.w - 0.06, 0.012, 0.96]} />
                <meshStandardMaterial color="#F2EADF" metalness={0.2} roughness={0.5} />
              </mesh>
            </group>
          ))}

          {/* Architectural Brass Connection Arcs */}
          <TensionCable from={[-2.1, 0.24, 0.35]} to={[0, 0.6, -0.05]} />
          <TensionCable from={[0, 0.6, -0.05]} to={[2.1, 0.98, -0.25]} />

          {/* Moving Warm-Gold Referral Indicator */}
          <mesh ref={pulseRef} position={[-2.1, 0.35, 0.05]}>
            <boxGeometry args={[0.14, 0.14, 0.14]} />
            <meshStandardMaterial
              color="#FFF1D0"
              emissive="#D4B475"
              emissiveIntensity={0.85}
              metalness={0.9}
              roughness={0.15}
            />
          </mesh>
        </group>
      </GentleDrift>
    </>
  );
}
