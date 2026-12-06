import * as THREE from 'three';
import { getTrailCenterX } from './createForestEnvironment';

const BUTTERFLY_COLORS = [
  { wing: '#B9A3D1', accent: '#EAE5D8' }, // Lavender
  { wing: '#E6A0B3', accent: '#EBCF83' }, // Blush
  { wing: '#EBCF83', accent: '#EAE5D8' }, // Firefly gold
];

function createWingGeometry() {
  const shape = new THREE.Shape();
  // Upper + lower butterfly wing silhouette anchored along x = 0 body axis
  shape.moveTo(0, 0.015);
  shape.bezierCurveTo(0.032, 0.055, 0.075, 0.05, 0.068, 0.012);
  shape.bezierCurveTo(0.062, -0.008, 0.035, -0.005, 0.012, -0.004);
  shape.bezierCurveTo(0.046, -0.012, 0.054, -0.044, 0.028, -0.052);
  shape.bezierCurveTo(0.012, -0.056, 0.004, -0.025, 0, -0.015);

  const geo = new THREE.ShapeGeometry(shape, 7);
  // Orient flat in XZ plane so wing rotates smoothly around Z body axis
  geo.rotateX(-Math.PI / 2);
  return geo;
}

function buildButterflyMesh(palette, wingGeo, bodyGeo) {
  const root = new THREE.Group();

  const wingMat = new THREE.MeshStandardMaterial({
    color: palette.wing,
    emissive: palette.wing,
    emissiveIntensity: 0.25,
    roughness: 0.5,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.9,
  });

  const bodyMat = new THREE.MeshStandardMaterial({
    color: '#1b352d',
    roughness: 0.8,
  });

  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.rotation.x = Math.PI / 2;

  const rightWingPivot = new THREE.Group();
  const rightWing = new THREE.Mesh(wingGeo, wingMat);
  rightWingPivot.add(rightWing);

  const leftWingPivot = new THREE.Group();
  const leftWing = new THREE.Mesh(wingGeo, wingMat);
  leftWing.scale.x = -1;
  leftWingPivot.add(leftWing);

  root.add(body, leftWingPivot, rightWingPivot);
  return { root, leftWingPivot, rightWingPivot };
}

/**
 * Creates 3D botanical butterflies that occasionally glide smoothly across the forest clearing.
 */
export function createButterflies3D(scene, { isLowPower = false } = {}) {
  const wingGeo = createWingGeometry();
  const bodyGeo = new THREE.CapsuleGeometry(0.0045, 0.032, 3, 5);

  const count = isLowPower ? 2 : 3;
  const butterflies = [];

  for (let i = 0; i < count; i += 1) {
    const palette = BUTTERFLY_COLORS[i % BUTTERFLY_COLORS.length];
    const parts = buildButterflyMesh(palette, wingGeo, bodyGeo);
    const direction = i % 2 === 0 ? 1 : -1;

    // Cycle duration includes crossing flight + quiet off-screen pause
    const cycleDuration = 16 + i * 5;
    const activeDuration = 8.5 + i * 1.2;

    parts.root.position.set(direction * -8, 1.3 + i * 0.35, 1.4 + i * 0.9);
    parts.root.visible = false;
    scene.add(parts.root);

    butterflies.push({
      ...parts,
      direction,
      cycleDuration,
      activeDuration,
      timeOffset: i * 5.2, // Stagger so one crosses shortly after load
      baseY: 1.05 + i * 0.34,
      baseZ: 1.4 + i * 0.85,
      flapSpeed: 10.5 + i * 1.4,
    });
  }

  // Place one calm static butterfly near the clearing when reduced motion is active
  const setStaticPose = () => {
    if (butterflies[0]) {
      const b = butterflies[0];
      b.root.visible = true;
      b.root.position.set(1.4, 1.15, 2.8);
      b.root.rotation.set(0.18, -0.75, 0.08);
      b.leftWingPivot.rotation.z = -0.35;
      b.rightWingPivot.rotation.z = 0.35;
    }
  };

  const update = (elapsed, cameraPos, reducedMotion = false) => {
    if (reducedMotion) return;

    const anchorZ = (cameraPos?.z ?? 7.6) - 4.4;
    const centerX = getTrailCenterX(anchorZ);

    for (const b of butterflies) {
      const cycleTime = (elapsed + b.timeOffset) % b.cycleDuration;

      if (cycleTime > b.activeDuration) {
        b.root.visible = false;
        continue;
      }

      b.root.visible = true;
      const t = cycleTime / b.activeDuration;
      // Smooth ease-in-out progress across the active clearing
      const easedT = t * t * (3 - 2 * t);

      const x = centerX + b.direction * (-6.2 + easedT * 12.4);
      const y =
        b.baseY +
        Math.sin(t * Math.PI * 2.2) * 0.28 +
        Math.sin(elapsed * 3.4) * 0.05;
      const z = anchorZ + (b.baseZ - 2.2) + Math.cos(t * Math.PI * 1.5) * 0.8;

      // Face along direction of travel with gentle pitch
      const vx = b.direction * 12.4;
      const vz = -Math.sin(t * Math.PI * 1.5) * 0.8 * Math.PI * 1.5;
      b.root.position.set(x, y, z);
      b.root.rotation.y = Math.atan2(vx, vz);
      b.root.rotation.x = 0.16 + Math.sin(elapsed * 2.5) * 0.06;

      // Smooth asymmetrical wing flap
      const flap = Math.sin(elapsed * b.flapSpeed) * 0.72 + 0.18;
      b.leftWingPivot.rotation.z = -flap;
      b.rightWingPivot.rotation.z = flap;
    }
  };

  return { update, setStaticPose };
}
