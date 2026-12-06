import * as THREE from 'three';
import { getTrailCenterX } from './createForestEnvironment';

/**
 * 3D Golden Fireflies rendered in a single GPU Points draw call across the entire forest trail,
 * paired with a soft 3D golden PointLight following the pointer.
 */
export function createFireflies3D(scene, { isLowPower = false, pixelRatio = 1 } = {}) {
  const count = isLowPower ? 70 : 145;

  const positions = new Float32Array(count * 3);
  const basePositions = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const phases = new Float32Array(count);
  const speeds = new Float32Array(count);
  const brightness = new Float32Array(count);
  const drifterIndices = [];

  let seed = 73;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < count; i += 1) {
    const i3 = i * 3;
    const isBright = i % 7 === 0;

    const z = -39 + rand() * 44.5;
    const x = getTrailCenterX(z) + (rand() - 0.5) * 13;
    const y = 0.28 + rand() * 3.1;

    positions[i3] = x;
    positions[i3 + 1] = y;
    positions[i3 + 2] = z;

    basePositions[i3] = x;
    basePositions[i3 + 1] = y;
    basePositions[i3 + 2] = z;

    scales[i] = isBright ? 22 + rand() * 12 : 9 + rand() * 11;
    phases[i] = rand() * Math.PI * 2;
    speeds[i] = isBright ? 1.1 + rand() * 0.7 : 0.7 + rand() * 0.9;
    brightness[i] = isBright ? 1.0 : 0.52 + rand() * 0.35;

    if (isBright) {
      drifterIndices.push({
        index: i,
        dir: rand() > 0.5 ? 1 : -1,
        speed: 0.45 + rand() * 0.35,
      });
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
  geometry.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1));
  geometry.setAttribute('aBrightness', new THREE.BufferAttribute(brightness, 1));

  const uniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: pixelRatio },
    uColorGold: { value: new THREE.Color('#EBCF83') },
    uColorCore: { value: new THREE.Color('#FFF8DF') },
    uFogColor: { value: new THREE.Color('#132b25') },
    uFogDensity: { value: 0.045 },
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute float aScale;
      attribute float aPhase;
      attribute float aSpeed;
      attribute float aBrightness;

      uniform float uTime;
      uniform float uPixelRatio;

      varying float vAlpha;
      varying float vFogDepth;

      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        float dist = max(1.0, -mvPosition.z);

        // Natural firefly blink curve (squared sine wave)
        float wave = (sin(uTime * aSpeed + aPhase) + 1.0) * 0.5;
        float blink = wave * wave;
        vAlpha = (0.18 + blink * 0.82) * aBrightness;
        vFogDepth = dist;

        gl_PointSize = aScale * uPixelRatio * (4.5 / dist) * (0.85 + blink * 0.25);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform vec3 uColorGold;
      uniform vec3 uColorCore;
      uniform vec3 uFogColor;
      uniform float uFogDensity;

      varying float vAlpha;
      varying float vFogDepth;

      void main() {
        float d = distance(gl_PointCoord, vec2(0.5));
        if (d > 0.5) discard;

        float halo = pow(1.0 - d * 2.0, 2.2);
        float core = smoothstep(0.24, 0.0, d);
        vec3 color = mix(uColorGold, uColorCore, core * 0.85);

        float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
        color = mix(color, uFogColor, clamp(fogFactor * 0.75, 0.0, 0.85));

        gl_FragColor = vec4(color, halo * vAlpha);
      }
    `,
  });

  const points = new THREE.Points(geometry, material);
  scene.add(points);

  // Soft 3D golden cursor light illuminating nearby wildflowers and grass
  const cursorLight = new THREE.PointLight('#EBCF83', 0, 4.2, 1.7);
  cursorLight.position.set(0, 0.65, 3.6);
  scene.add(cursorLight);

  const smoothPointer = { x: 0, z: 3.6, intensity: 0 };

  const update = (elapsed, pointerState, reducedMotion = false) => {
    if (reducedMotion) return;

    uniforms.uTime.value = elapsed;

    if (pointerState?.active) {
      smoothPointer.x += (pointerState.x - smoothPointer.x) * 0.1;
      smoothPointer.z += (pointerState.z - smoothPointer.z) * 0.1;
      smoothPointer.intensity += (0.95 - smoothPointer.intensity) * 0.08;
    } else {
      smoothPointer.intensity += (0 - smoothPointer.intensity) * 0.06;
    }

    cursorLight.position.set(smoothPointer.x, 0.62, smoothPointer.z);
    cursorLight.intensity = smoothPointer.intensity;

    const posAttr = geometry.attributes.position;

    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3;
      const phase = phases[i];
      const spd = speeds[i];

      let x = basePositions[i3] + Math.sin(elapsed * 0.42 * spd + phase) * 0.35;
      let y = basePositions[i3 + 1] + Math.sin(elapsed * 0.65 * spd + phase * 1.3) * 0.22;
      const z = basePositions[i3 + 2] + Math.cos(elapsed * 0.36 * spd + phase) * 0.28;

      // Subtle attraction & gentle lift when pointer approaches fireflies
      if (pointerState?.active) {
        const dx = smoothPointer.x - x;
        const dz = smoothPointer.z - z;
        const distSq = dx * dx + dz * dz;
        if (distSq < 4.5 && distSq > 0.02) {
          const pull = (1 - Math.sqrt(distSq) / 2.15) * 0.28;
          x += dx * pull;
          y += pull * 0.22;
        }
      }

      posAttr.array[i3] = x;
      posAttr.array[i3 + 1] = y;
      posAttr.array[i3 + 2] = z;
    }

    // Brighter drifters glide gently across the clearing
    for (const drifter of drifterIndices) {
      const i3 = drifter.index * 3;
      basePositions[i3] += drifter.dir * drifter.speed * 0.012;
      if (basePositions[i3] > 7.5) basePositions[i3] = -7.5;
      if (basePositions[i3] < -7.5) basePositions[i3] = 7.5;
      posAttr.array[i3] = basePositions[i3];
    }

    posAttr.needsUpdate = true;
  };

  const setPixelRatio = (dpr) => {
    uniforms.uPixelRatio.value = dpr;
  };

  return { update, setPixelRatio };
}
