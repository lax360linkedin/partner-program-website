import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import AuthorizedBoardroom3D from './scenes/AuthorizedBoardroom3D';
import ReferralBridge3D from './scenes/ReferralBridge3D';
import FranchiseAtrium3D from './scenes/FranchiseAtrium3D';
import SoftwareRack3D from './scenes/SoftwareRack3D';
import AIFlowLoom3D from './scenes/AIFlowLoom3D';
import EducationAmphitheatre3D from './scenes/EducationAmphitheatre3D';
import MarketingStudio3D from './scenes/MarketingStudio3D';

const SCENE_CONFIG = {
  authorized: {
    component: <AuthorizedBoardroom3D />,
    cam: [0, 2.3, 6.2],
    fov: 38,
  },
  referral: {
    component: <ReferralBridge3D />,
    cam: [0.4, 2.8, 7.2],
    fov: 38,
  },
  franchise: {
    component: <FranchiseAtrium3D />,
    cam: [3.2, 2.6, 5.8],
    fov: 38,
  },
  'software-it': {
    component: <SoftwareRack3D />,
    cam: [3.4, 2.2, 5.4],
    fov: 38,
  },
  'ai-automation': {
    component: <AIFlowLoom3D />,
    cam: [0.8, 3.0, 5.8],
    fov: 38,
  },
  'education-training': {
    component: <EducationAmphitheatre3D />,
    cam: [2.8, 2.9, 6.5],
    fov: 38,
  },
  'digital-marketing': {
    component: <MarketingStudio3D />,
    cam: [1.6, 2.3, 5.9],
    fov: 38,
  },
};

export default function ModelScene3D({ variant = 'authorized' }) {
  const cfg = SCENE_CONFIG[variant] || SCENE_CONFIG.authorized;

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: cfg.cam, fov: cfg.fov }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%' }}
    >
      {cfg.component}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.25}
      />
    </Canvas>
  );
}
