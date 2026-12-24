import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import { createOrreryDialTexture } from './proceduralTextures';
import { StudioLighting, ArchitecturalShadow, GentleDrift } from './StudioRig';

/**
 * Home Page: Architectural Brass & Slate Ecosystem Pavilion Table.
 * Seven physically distinct miniature architectural monuments connected by inlaid brass pathways —
 * replacing all generic floating geometric shapes.
 */
const PAVILIONS = [
  // Inner Ring: 3 Partnership Models
  { id: 'authorized', label: 'Authorized Partner', sub: 'Model', x: -1.75, z: 1.05, color: '#6F9FE8', to: '/partners/authorized', type: 'tower' },
  { id: 'referral', label: 'Referral Partner', sub: 'Model', x: 1.75, z: 1.05, color: '#4CBBA5', to: '/partners/referral', type: 'arch' },
  { id: 'franchise', label: 'Franchise', sub: 'Concept', x: 0, z: -2.05, color: '#D4B475', to: '/franchise', type: 'pavilion' },
  // Outer Ring: 4 Business Divisions
  { id: 'software-it', label: 'Software & IT', sub: 'Division', x: -2.95, z: -0.95, color: '#5CA0F2', to: '/opportunities/software-it', type: 'blades' },
  { id: 'ai-automation', label: 'AI & Automation', sub: 'Workflows', x: 2.95, z: -0.95, color: '#9480F5', to: '/opportunities/ai-automation', type: 'prism' },
  { id: 'education-training', label: 'Education', sub: '53 Courses', x: -2.1, z: 2.45, color: '#5BB696', to: '/opportunities/education-training', type: 'steps' },
  { id: 'digital-marketing', label: 'Marketing', sub: 'Division', x: 2.1, z: 2.45, color: '#E0824E', to: '/opportunities/digital-marketing', type: 'louvers' },
];

function BrassPath({ x, z, color, active }) {
  const len = Math.hypot(x, z);
  const angle = Math.atan2(x, z);
  return (
    <mesh position={[x / 2, 0.045, z / 2]} rotation={[0, angle, 0]}>
      <boxGeometry args={[active ? 0.055 : 0.028, 0.014, Math.max(0.2, len - 0.5)]} />
      <meshStandardMaterial
        color={active ? '#F0DCA8' : color}
        metalness={0.88}
        roughness={0.22}
        emissive={active ? '#D4B475' : '#000000'}
        emissiveIntensity={active ? 0.35 : 0}
      />
    </mesh>
  );
}

function MonumentSculpture({ item, active }) {
  const ref = useRef();
  useFrame(() => {
    if (!ref.current) return;
    const targetY = active ? 0.14 : 0;
    ref.current.position.y += (targetY - ref.current.position.y) * 0.12;
  });

  const accentMat = (
    <meshStandardMaterial
      color={item.color}
      metalness={0.62}
      roughness={0.26}
      emissive={item.color}
      emissiveIntensity={active ? 0.25 : 0.04}
    />
  );

  return (
    <group ref={ref} position={[item.x, 0, item.z]}>
      {/* Grounded chamfered stone plinth */}
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.46, 0.52, 0.12, 6]} />
        <meshStandardMaterial color="#20283A" roughness={0.55} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.125, 0]}>
        <cylinderGeometry args={[0.44, 0.44, 0.015, 6]} />
        <meshStandardMaterial color="#C8A96B" metalness={0.9} roughness={0.22} />
      </mesh>

      {item.type === 'tower' && (
        <group>
          <mesh position={[-0.08, 0.48, 0]}>
            <boxGeometry args={[0.24, 0.7, 0.24]} />
            {accentMat}
          </mesh>
          <mesh position={[0.14, 0.34, 0.06]}>
            <boxGeometry args={[0.22, 0.42, 0.22]} />
            <meshStandardMaterial color="#2B3D5E" metalness={0.7} roughness={0.22} />
          </mesh>
          <mesh position={[-0.08, 0.84, 0]}>
            <boxGeometry args={[0.26, 0.03, 0.26]} />
            <meshStandardMaterial color="#E5CFA0" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      )}

      {item.type === 'arch' && (
        <group>
          <mesh position={[-0.18, 0.34, 0]}>
            <boxGeometry args={[0.1, 0.44, 0.26]} />
            <meshStandardMaterial color="#184745" metalness={0.4} roughness={0.35} />
          </mesh>
          <mesh position={[0.18, 0.34, 0]}>
            <boxGeometry args={[0.1, 0.44, 0.26]} />
            <meshStandardMaterial color="#184745" metalness={0.4} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.56, 0]}>
            <boxGeometry args={[0.52, 0.08, 0.3]} />
            {accentMat}
          </mesh>
        </group>
      )}

      {item.type === 'pavilion' && (
        <group>
          <mesh position={[0, 0.34, 0]}>
            <boxGeometry args={[0.62, 0.42, 0.46]} />
            <meshStandardMaterial color="#1E222B" metalness={0.78} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.56, 0]}>
            <boxGeometry args={[0.72, 0.05, 0.56]} />
            <meshStandardMaterial color="#D4B475" metalness={0.92} roughness={0.18} />
          </mesh>
          <mesh position={[0, 0.28, 0.235]}>
            <boxGeometry args={[0.38, 0.26, 0.02]} />
            <meshStandardMaterial color="#FFE3AE" emissive="#E6AE52" emissiveIntensity={0.45} roughness={0.25} />
          </mesh>
        </group>
      )}

      {item.type === 'blades' && (
        <group>
          {[-0.18, -0.06, 0.06, 0.18].map((ox, i) => (
            <mesh key={i} position={[ox, 0.36 + (i % 2) * 0.08, 0]}>
              <boxGeometry args={[0.06, 0.46 + (i % 2) * 0.16, 0.32]} />
              {i % 2 === 0 ? accentMat : <meshStandardMaterial color="#1F345C" metalness={0.75} roughness={0.22} />}
            </mesh>
          ))}
        </group>
      )}

      {item.type === 'prism' && (
        <group>
          <mesh position={[0, 0.42, 0]} rotation={[0, Math.PI / 6, 0]}>
            <cylinderGeometry args={[0.04, 0.34, 0.56, 3]} />
            {accentMat}
          </mesh>
          <mesh position={[0, 0.19, 0]}>
            <boxGeometry args={[0.52, 0.08, 0.42]} />
            <meshStandardMaterial color="#27225A" metalness={0.65} roughness={0.25} />
          </mesh>
        </group>
      )}

      {item.type === 'steps' && (
        <group>
          {[0, 1, 2].map((i) => (
            <mesh key={i} position={[0, 0.19 + i * 0.11, -i * 0.09]}>
              <boxGeometry args={[0.56 - i * 0.08, 0.11, 0.44 - i * 0.1]} />
              {i === 1 ? <meshStandardMaterial color="#D4B475" metalness={0.7} roughness={0.28} /> : accentMat}
            </mesh>
          ))}
        </group>
      )}

      {item.type === 'louvers' && (
        <group>
          {[-0.2, -0.1, 0, 0.1, 0.2].map((ox, i) => (
            <mesh key={i} position={[ox, 0.35 + i * 0.03, 0]} rotation={[0, 0.28, 0]}>
              <boxGeometry args={[0.04, 0.38 + i * 0.06, 0.36]} />
              {i === 4 ? <meshStandardMaterial color="#E5CFA0" metalness={0.85} roughness={0.2} /> : accentMat}
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}

function ArchitecturalOrrery({ onNavigate, onSelectNode }) {
  const [hovered, setHovered] = useState(null);
  const dialTex = useMemo(() => createOrreryDialTexture(), []);

  useEffect(() => {
    return () => dialTex.dispose();
  }, [dialTex]);

  return (
    <GentleDrift strength={0.07} speed={0.2}>
      <group position={[0, -0.08, 0]}>
        {/* Main Circular Architectural Table Base */}
        <mesh position={[0, -0.18, 0]}>
          <cylinderGeometry args={[3.95, 4.12, 0.36, 72]} />
          <meshStandardMaterial color="#0D1424" roughness={0.52} metalness={0.35} />
        </mesh>
        {/* Brushed Brass Perimeter Bezel */}
        <mesh position={[0, 0.01, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[3.96, 0.045, 16, 96]} />
          <meshStandardMaterial color="#D4B475" metalness={0.92} roughness={0.2} />
        </mesh>
        {/* Inlaid Dial Surface */}
        <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[3.92, 72]} />
          <meshStandardMaterial map={dialTex} roughness={0.44} metalness={0.28} />
        </mesh>

        {/* Central LAX360 Monumental Shield Spire */}
        <group position={[0, 0, 0]}>
          <mesh position={[0, 0.14, 0]}>
            <cylinderGeometry args={[0.88, 1.02, 0.28, 32]} />
            <meshStandardMaterial color="#182238" roughness={0.42} metalness={0.45} />
          </mesh>
          <mesh position={[0, 0.29, 0]}>
            <cylinderGeometry args={[0.72, 0.78, 0.04, 32]} />
            <meshStandardMaterial color="#D4B475" metalness={0.92} roughness={0.18} />
          </mesh>
          {/* Architectural Monolith Fins */}
          <mesh position={[0, 0.92, 0]}>
            <boxGeometry args={[0.62, 1.24, 0.16]} />
            <meshStandardMaterial color="#112247" metalness={0.82} roughness={0.18} />
          </mesh>
          <mesh position={[0, 0.92, 0]}>
            <boxGeometry args={[0.16, 1.38, 0.62]} />
            <meshStandardMaterial color="#C8A96B" metalness={0.92} roughness={0.18} />
          </mesh>
          <mesh position={[0, 1.63, 0]}>
            <boxGeometry args={[0.38, 0.04, 0.38]} />
            <meshStandardMaterial color="#FFF0CB" emissive="#D4B475" emissiveIntensity={0.4} roughness={0.2} />
          </mesh>
          <Html position={[0, 1.98, 0]} center distanceFactor={10} style={{ pointerEvents: 'none' }}>
            <div className="select-none rounded-sm border border-champagne-400/60 bg-navy-950/92 px-2.5 py-1 text-center backdrop-blur-sm">
              <div className="text-[9px] font-bold uppercase tracking-[0.24em] text-champagne-300">
                LAX360
              </div>
              <div className="text-[7px] uppercase tracking-[0.14em] text-ivory-200/75">
                Ecosystem Core
              </div>
            </div>
          </Html>
        </group>

        {/* Brass Pathways & Clickable Architectural Monuments */}
        {PAVILIONS.map((item) => {
          const isHovered = hovered === item.id;
          return (
            <group
              key={item.id}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHovered(item.id);
                document.body.style.cursor = 'pointer';
                if (onSelectNode) onSelectNode(item);
              }}
              onPointerOut={() => {
                setHovered(null);
                document.body.style.cursor = 'default';
              }}
              onClick={(e) => {
                e.stopPropagation();
                if (onNavigate) onNavigate(item.to);
              }}
            >
              <BrassPath x={item.x} z={item.z} color={item.color} active={isHovered} />
              <MonumentSculpture item={item} active={isHovered} />
              <Html
                position={[item.x, isHovered ? 1.18 : 1.02, item.z]}
                center
                distanceFactor={11}
                style={{ pointerEvents: 'auto' }}
              >
                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate(item.to)}
                  onMouseEnter={() => {
                    setHovered(item.id);
                    if (onSelectNode) onSelectNode(item);
                  }}
                  onMouseLeave={() => setHovered(null)}
                  className={`whitespace-nowrap rounded-sm border px-2 py-0.5 text-[8.5px] font-semibold uppercase tracking-[0.11em] transition-all backdrop-blur-sm ${
                    isHovered
                      ? 'border-champagne-300 bg-ivory-50 text-navy-950 shadow-lg'
                      : 'border-ivory-50/20 bg-navy-950/82 text-ivory-100/90 hover:border-champagne-300/70'
                  }`}
                >
                  {item.label}
                </button>
              </Html>
            </group>
          );
        })}

        <ArchitecturalShadow y={-0.36} opacity={0.48} scale={11} />
      </group>
    </GentleDrift>
  );
}

export default function EcosystemScene3D({ onNavigate, onSelectNode }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 5.5, 10.2], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%' }}
    >
      <StudioLighting keyColor="#FFEED0" rimColor="#7EA8EA" intensity={1.05} />
      <ArchitecturalOrrery onNavigate={onNavigate} onSelectNode={onSelectNode} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 4.2}
        maxPolarAngle={Math.PI / 2.4}
        autoRotate
        autoRotateSpeed={0.35}
      />
    </Canvas>
  );
}
