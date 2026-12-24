import React, { Suspense, lazy } from 'react';
import { SceneErrorBoundary } from '../common/SceneErrorBoundary';
import { useReducedMotionPreference, useWebGLSupport, useLowPowerViewport } from '../../hooks/useEnvironment';
import { ArchitecturalFallback } from './ArchitecturalFallbacks';

const LazyEcosystem = lazy(() => import('./EcosystemScene3D'));
const LazyModel = lazy(() => import('./ModelScene3D'));

export function EcosystemCanvas({ onNavigate, onSelectNode }) {
  const webgl = useWebGLSupport();
  const reduced = useReducedMotionPreference();
  const lowPower = useLowPowerViewport();

  const fallback = <ArchitecturalFallback variant="ecosystem" label="LAX360 Business Ecosystem Pavilion" />;

  if (!webgl || reduced || lowPower) {
    return fallback;
  }

  return (
    <SceneErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <LazyEcosystem onNavigate={onNavigate} onSelectNode={onSelectNode} />
      </Suspense>
    </SceneErrorBoundary>
  );
}

export function ModelCanvas({ variant, fallbackLabel = 'Conceptual Architectural Visualization' }) {
  const webgl = useWebGLSupport();
  const reduced = useReducedMotionPreference();
  const lowPower = useLowPowerViewport();

  const fallback = <ArchitecturalFallback variant={variant} label={fallbackLabel} />;

  if (!webgl || reduced || lowPower) return fallback;

  return (
    <SceneErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>
        <LazyModel variant={variant} />
      </Suspense>
    </SceneErrorBoundary>
  );
}
