import { useEffect, useState } from 'react';

export function useReducedMotionPreference() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
}

export function useWebGLSupport() {
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl');
      if (!gl) setSupported(false);
    } catch {
      setSupported(false);
    }
  }, []);

  return supported;
}

/**
 * Lightweight fallback trigger for narrow mobile screens (< 640px) or very low-core devices
 * so mobile visitors enjoy instant architectural SVG blueprints with zero scroll/battery lag.
 */
export function useLowPowerViewport() {
  const [lowPower, setLowPower] = useState(false);

  useEffect(() => {
    const check = () => {
      const isNarrowMobile = window.innerWidth < 640;
      const isVeryLowCpu = typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2;
      setLowPower(Boolean(isNarrowMobile || isVeryLowCpu));
    };
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  return lowPower;
}
