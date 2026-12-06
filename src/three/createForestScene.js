import * as THREE from 'three';
import { ScrollTrigger } from '../utils/gsapConfig';
import { createForestEnvironment, getTrailCenterX } from './createForestEnvironment';
import { createHeroMeadow } from './createHeroMeadow';
import { createFireflies3D } from './createFireflies3D';
import { createButterflies3D } from './createButterflies3D';
import { createForestDeer3D } from './createForestDeer3D';
import { createLakeFrogs3D } from './createLakeFrogs3D';
import { createForestAccents3D } from './createForestAccents3D';
import { createForestJourney } from './createForestJourney';

function disposeObjectResources(root) {
  const geometries = new Set();
  const materials = new Set();
  const textures = new Set();

  root.traverse((obj) => {
    if (obj.geometry) geometries.add(obj.geometry);

    if (obj.material) {
      const matList = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const mat of matList) {
        materials.add(mat);
        if (mat.map) textures.add(mat.map);
      }
    }
  });

  geometries.forEach((geo) => geo.dispose());
  textures.forEach((tex) => tex.dispose());
  materials.forEach((mat) => mat.dispose());
}

function createCameraCurves() {
  const cameraCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.12, 7.6), // 1. Hero: Open flower meadow
    new THREE.Vector3(getTrailCenterX(0.6), 1.18, 0.6), // 2. About: Woodland clearing
    new THREE.Vector3(getTrailCenterX(-6.5), 1.24, -6.5), // 3. Skills: Dense woodland
    new THREE.Vector3(getTrailCenterX(-13.5), 1.26, -13.5), // 4. Projects: Glowing clearing
    new THREE.Vector3(getTrailCenterX(-20.5), 1.24, -20.5), // 5. Creative: Flower grove
    new THREE.Vector3(0.15, 1.38, -26.8), // 6. Contact: Moonlit forest lake
  ]);

  const lookCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.56, -2.0),
    new THREE.Vector3(getTrailCenterX(-6.0), 0.7, -6.0),
    new THREE.Vector3(getTrailCenterX(-13.5), 0.74, -13.5),
    new THREE.Vector3(getTrailCenterX(-20.5), 0.74, -20.5),
    new THREE.Vector3(getTrailCenterX(-27.5), 0.68, -27.5),
    new THREE.Vector3(-0.4, 0.52, -41.0),
  ]);

  return { cameraCurve, lookCurve };
}

/**
 * Initializes and runs the Three.js 6-zone scroll-driven Enchanted Forest scene.
 * Returns a cleanup function.
 */
export function initForestScene(canvas, { prefersReducedMotion = false, onContextLost } = {}) {
  const isMobile = window.innerWidth < 768;
  const lowCores =
    typeof navigator !== 'undefined' &&
    typeof navigator.hardwareConcurrency === 'number' &&
    navigator.hardwareConcurrency <= 4;
  const isLowPower = isMobile || lowCores;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !isLowPower,
    alpha: false,
    powerPreference: isLowPower ? 'default' : 'high-performance',
  });

  const maxDpr = isLowPower ? 1.4 : 2;
  const effectiveDpr = Math.min(window.devicePixelRatio || 1, maxDpr);
  renderer.setPixelRatio(effectiveDpr);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    isMobile ? 54 : 46,
    window.innerWidth / window.innerHeight,
    0.1,
    90
  );

  const forestEnv = createForestEnvironment(scene, { isLowPower });
  const heroMeadow = createHeroMeadow(scene, { isLowPower });
  const journey = createForestJourney(scene, { isLowPower });
  const fireflies3D = createFireflies3D(scene, {
    isLowPower,
    pixelRatio: effectiveDpr,
  });
  const butterflies3D = createButterflies3D(scene, { isLowPower });
  const forestDeer3D = createForestDeer3D(scene);
  const lakeFrogs3D = createLakeFrogs3D(scene, { isLowPower });
  const forestAccents3D = createForestAccents3D(scene, { isLowPower });

  const syncMoodFromDom = (immediate = false) => {
    const moodId = document.documentElement.dataset.forestMood || 'midnight';
    forestEnv.setMood(moodId, immediate);
    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    }
  };
  syncMoodFromDom(true);

  const moodObserver = new MutationObserver(() => {
    syncMoodFromDom(prefersReducedMotion);
  });
  moodObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-forest-mood'],
  });

  const { cameraCurve, lookCurve } = createCameraCurves();
  const baseCameraPos = new THREE.Vector3();
  const lookTarget = new THREE.Vector3();

  const getInitialProgress = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    return THREE.MathUtils.clamp(window.scrollY / maxScroll, 0, 1);
  };

  const scrollState = { target: getInitialProgress(), current: getInitialProgress() };

  const applyCameraAt = (t, swayX = 0, swayY = 0) => {
    const clampedT = THREE.MathUtils.clamp(t, 0, 1);
    cameraCurve.getPointAt(clampedT, baseCameraPos);
    lookCurve.getPointAt(clampedT, lookTarget);

    camera.position.set(
      baseCameraPos.x + swayX,
      baseCameraPos.y + swayY,
      baseCameraPos.z
    );
    camera.lookAt(lookTarget);
  };

  applyCameraAt(scrollState.current);

  const scrollTrigger = ScrollTrigger.create({
    trigger: document.documentElement,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => {
      scrollState.target = self.progress;
      if (prefersReducedMotion) {
        scrollState.current = self.progress;
        applyCameraAt(scrollState.current);
        forestDeer3D.setStaticPose(scrollState.current);
        renderer.render(scene, camera);
      }
    },
  });

  const ndc = new THREE.Vector2(0, 0);
  const cameraSway = { targetX: 0, targetY: 0, x: 0, y: 0 };
  let pointerActive = false;
  let animationFrameId = null;

  const handleResize = () => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    camera.fov = width < 768 ? 54 : 46;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    const nextDpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    renderer.setPixelRatio(nextDpr);
    renderer.setSize(width, height, false);
    fireflies3D.setPixelRatio(nextDpr);
    ScrollTrigger.refresh();

    if (prefersReducedMotion) {
      applyCameraAt(scrollState.current);
      forestDeer3D.setStaticPose(scrollState.current);
      renderer.render(scene, camera);
    }
  };

  const handlePointerMove = (event) => {
    if (prefersReducedMotion) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    ndc.x = (event.clientX / width) * 2 - 1;
    ndc.y = -(event.clientY / height) * 2 + 1;
    pointerActive = true;

    cameraSway.targetX = ndc.x * 0.14;
    cameraSway.targetY = ndc.y * 0.06;

    heroMeadow.updatePointer(ndc, camera, true);
    document.body.style.cursor = heroMeadow.getIsHoveringFlower() ? 'pointer' : '';
  };

  const handlePointerLeave = () => {
    pointerActive = false;
    cameraSway.targetX = 0;
    cameraSway.targetY = 0;
    heroMeadow.updatePointer(ndc, camera, false);
    document.body.style.cursor = '';
  };

  const handleContextLost = (event) => {
    event.preventDefault();
    if (animationFrameId !== null) {
      window.cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
    if (onContextLost) onContextLost();
  };

  window.addEventListener('resize', handleResize);
  window.addEventListener('pointermove', handlePointerMove, { passive: true });
  document.addEventListener('mouseleave', handlePointerLeave);
  canvas.addEventListener('webglcontextlost', handleContextLost);

  if (prefersReducedMotion) {
    butterflies3D.setStaticPose();
    forestDeer3D.setStaticPose(scrollState.current);
    lakeFrogs3D.setStaticPose();
    renderer.render(scene, camera);
  } else {
    const startTime = performance.now();
    let lastFrameTime = startTime;

    const animate = (now) => {
      const elapsed = (now - startTime) * 0.001;
      const dt = Math.min(0.1, Math.max(0.001, (now - lastFrameTime) * 0.001));
      lastFrameTime = now;

      const scrollEase = 1 - Math.exp(-dt * 5.2);
      const swayEase = 1 - Math.exp(-dt * 3.0);

      scrollState.current += (scrollState.target - scrollState.current) * scrollEase;
      cameraSway.x += (cameraSway.targetX - cameraSway.x) * swayEase;
      cameraSway.y += (cameraSway.targetY - cameraSway.y) * swayEase;

      applyCameraAt(scrollState.current, cameraSway.x, cameraSway.y);

      if (pointerActive) {
        heroMeadow.updatePointer(ndc, camera, true);
      }

      const pointerState = heroMeadow.getPointerState();
      forestEnv.update(elapsed, false);
      heroMeadow.update(elapsed, false);
      journey.update(elapsed, false);
      fireflies3D.update(elapsed, pointerState, false);
      butterflies3D.update(elapsed, camera.position, false);
      forestDeer3D.update(elapsed, scrollState.current, false);
      lakeFrogs3D.update(elapsed, scrollState.current, false);
      forestAccents3D.update(elapsed, false);

      renderer.render(scene, camera);
      animationFrameId = window.requestAnimationFrame(animate);
    };

    animationFrameId = window.requestAnimationFrame(animate);
  }

  return () => {
    if (animationFrameId !== null) {
      window.cancelAnimationFrame(animationFrameId);
    }
    scrollTrigger.kill();
    moodObserver.disconnect();
    window.removeEventListener('resize', handleResize);
    window.removeEventListener('pointermove', handlePointerMove);
    document.removeEventListener('mouseleave', handlePointerLeave);
    canvas.removeEventListener('webglcontextlost', handleContextLost);
    document.body.style.cursor = '';

    disposeObjectResources(scene);
    renderer.dispose();
  };
}
