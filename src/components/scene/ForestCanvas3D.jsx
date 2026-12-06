import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { initForestScene } from '../../three/createForestScene';
import './ForestCanvas3D.css';

/**
 * Reusable full-viewport Three.js canvas wrapper.
 * Falls back gracefully to a static twilight gradient if WebGL is unavailable.
 */
export function ForestCanvas3D() {
  const canvasRef = useRef(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || webglUnavailable) return undefined;

    let cleanup;
    try {
      cleanup = initForestScene(canvas, {
        prefersReducedMotion,
        onContextLost: () => setWebglUnavailable(true),
      });
    } catch {
      setWebglUnavailable(true);
      return undefined;
    }

    return () => {
      if (cleanup) cleanup();
    };
  }, [prefersReducedMotion, webglUnavailable]);

  if (webglUnavailable) {
    return <div className="forest-canvas-fallback" aria-hidden="true" />;
  }

  return (
    <canvas
      ref={canvasRef}
      className="forest-canvas-3d"
      aria-hidden="true"
    />
  );
}
