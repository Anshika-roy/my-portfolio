import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { getTerrainHeight, getTrailCenterX } from './createForestEnvironment';

function buildFernClusterGeometry() {
  const fronds = [];
  for (let i = 0; i < 6; i += 1) {
    const angle = (i / 6) * Math.PI * 2;
    const frond = new THREE.PlaneGeometry(0.14, 0.56, 1, 3);
    frond.translate(0, 0.28, 0);

    const pos = frond.attributes.position;
    for (let v = 0; v < pos.count; v += 1) {
      const y = pos.getY(v);
      const t = y / 0.56;
      pos.setX(v, pos.getX(v) * (1 - t * 0.78));
      pos.setZ(v, (t * t) * 0.16);
    }
    frond.computeVertexNormals();
    frond.rotateX(0.55);
    frond.rotateY(angle);
    fronds.push(frond);
  }

  const merged = mergeGeometries(fronds);
  fronds.forEach((f) => f.dispose());
  return merged;
}

function buildBlossomGeometry() {
  const stem = new THREE.CylinderGeometry(0.005, 0.008, 0.24, 5);
  stem.translate(0, 0.12, 0);

  const petals = [];
  for (let i = 0; i < 5; i += 1) {
    const angle = (i / 5) * Math.PI * 2;
    const p = new THREE.ConeGeometry(0.032, 0.065, 4);
    p.rotateX(-1.15);
    p.rotateY(angle);
    p.translate(0, 0.24, 0);
    petals.push(p);
  }

  const blossom = mergeGeometries([stem, ...petals]);
  stem.dispose();
  petals.forEach((p) => p.dispose());
  return blossom;
}

function createMoonlitLake(isLowPower) {
  const group = new THREE.Group();
  const timeUniform = { value: 0 };

  const lakeGeo = new THREE.PlaneGeometry(24, 20, 44, 34);
  lakeGeo.rotateX(-Math.PI / 2);

  const waterMat = new THREE.MeshStandardMaterial({
    color: '#112f2e',
    emissive: '#173e3c',
    emissiveIntensity: 0.35,
    roughness: 0.14,
    metalness: 0.72,
    transparent: true,
    opacity: 0.92,
  });

  waterMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = timeUniform;
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform float uTime;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         float ripple = sin(position.x * 1.4 + uTime * 1.2) * cos(position.z * 1.1 - uTime * 0.9) * 0.018;
         transformed.y += ripple;`
      );
  };

  const lake = new THREE.Mesh(lakeGeo, waterMat);
  lake.position.set(0, -0.07, -37.5);
  group.add(lake);

  // Soft moonlight reflection column shimmering across the water surface
  const shimmerGeo = new THREE.PlaneGeometry(3.8, 16);
  shimmerGeo.rotateX(-Math.PI / 2);
  const shimmerMat = new THREE.MeshBasicMaterial({
    color: '#EAE5D8',
    transparent: true,
    opacity: 0.12,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const shimmer = new THREE.Mesh(shimmerGeo, shimmerMat);
  shimmer.position.set(-0.5, -0.055, -37.5);
  group.add(shimmer);

  // Shoreline reeds along left and right edges of the Moonlit Forest Lake
  const reedCount = isLowPower ? 70 : 150;
  const reedGeo = new THREE.PlaneGeometry(0.028, 0.65, 1, 3);
  reedGeo.translate(0, 0.325, 0);
  const reedPos = reedGeo.attributes.position;
  for (let i = 0; i < reedPos.count; i += 1) {
    const t = reedPos.getY(i) / 0.65;
    reedPos.setX(i, reedPos.getX(i) * (1 - t * 0.85));
    reedPos.setZ(i, -(t * t) * 0.07);
  }
  reedGeo.computeVertexNormals();

  const reedMat = new THREE.MeshStandardMaterial({
    color: '#2c5342',
    roughness: 0.85,
    side: THREE.DoubleSide,
  });

  const reeds = new THREE.InstancedMesh(reedGeo, reedMat, reedCount);
  const dummy = new THREE.Object3D();

  let seed = 311;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < reedCount; i += 1) {
    const side = i % 2 === 0 ? -1 : 1;
    const z = -28.6 - rand() * 14.5;
    const x = side * (3.6 + rand() * 5.8);
    const y = Math.max(-0.14, getTerrainHeight(x, z) - 0.04);

    dummy.position.set(x, y, z);
    dummy.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
    dummy.scale.setScalar(0.75 + rand() * 0.65);
    dummy.updateMatrix();
    reeds.setMatrixAt(i, dummy.matrix);
  }
  reeds.instanceMatrix.needsUpdate = true;
  group.add(reeds);

  return { group, timeUniform, shimmer };
}

/**
 * Builds the 5 woodland zones beyond the Hero meadow along the scroll trail:
 * - Zone 2 & 3: Dense botanical ferns & woodland undergrowth
 * - Zone 4: Glowing forest clearing (warm golden light + luminous glade blooms)
 * - Zone 5: Magical flower grove (lavender, blush, moonlight & gold blossoms)
 * - Zone 6: Moonlit forest lake with ripples, reflection shimmer & reeds
 */
export function createForestJourney(scene, { isLowPower = false } = {}) {
  const journeyGroup = new THREE.Group();

  // Zone 2–3: Instanced woodland ferns along trail sides
  const fernCount = isLowPower ? 38 : 74;
  const fernGeo = buildFernClusterGeometry();
  const fernMat = new THREE.MeshStandardMaterial({
    color: '#2c5644',
    roughness: 0.84,
    side: THREE.DoubleSide,
  });
  const ferns = new THREE.InstancedMesh(fernGeo, fernMat, fernCount);

  // Zone 4–5: Glowing Clearing & Magical Flower Grove blossoms
  const groveCount = isLowPower ? 75 : 155;
  const blossomGeo = buildBlossomGeometry();
  const blossomMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#3b3248',
    emissiveIntensity: 0.3,
    roughness: 0.55,
    side: THREE.DoubleSide,
  });
  const groveFlowers = new THREE.InstancedMesh(blossomGeo, blossomMat, groveCount);

  const dummy = new THREE.Object3D();
  const groveColors = [
    new THREE.Color('#E6A0B3'), // Blush
    new THREE.Color('#B9A3D1'), // Lavender
    new THREE.Color('#EBCF83'), // Firefly gold
    new THREE.Color('#EAE5D8'), // Moonlight
  ];

  let seed = 211;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < fernCount; i += 1) {
    const z = 0.5 - rand() * 27.5;
    const side = i % 2 === 0 ? -1 : 1;
    const x = getTrailCenterX(z) + side * (1.7 + rand() * 3.8);
    const y = getTerrainHeight(x, z) - 0.03;

    dummy.position.set(x, y, z);
    dummy.rotation.set(0, rand() * Math.PI * 2, 0);
    dummy.scale.setScalar(0.8 + rand() * 0.75);
    dummy.updateMatrix();
    ferns.setMatrixAt(i, dummy.matrix);
  }
  ferns.instanceMatrix.needsUpdate = true;

  for (let i = 0; i < groveCount; i += 1) {
    // Concentrate luminous blooms in Zone 4 (Glowing Clearing) and Zone 5 (Flower Grove)
    const inGlowingClearing = i < Math.floor(groveCount * 0.32);
    const z = inGlowingClearing
      ? -12.5 - rand() * 6.5
      : -18.5 - rand() * 9.5;
    const side = i % 2 === 0 ? -1 : 1;
    const x = getTrailCenterX(z) + side * (1.05 + rand() * 4.2);
    const y = getTerrainHeight(x, z) - 0.02;

    dummy.position.set(x, y, z);
    dummy.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);
    dummy.scale.setScalar(0.85 + rand() * 0.6);
    dummy.updateMatrix();
    groveFlowers.setMatrixAt(i, dummy.matrix);

    const color = inGlowingClearing && i % 2 === 0
      ? groveColors[2]
      : groveColors[i % groveColors.length];
    groveFlowers.setColorAt(i, color);
  }
  groveFlowers.instanceMatrix.needsUpdate = true;
  if (groveFlowers.instanceColor) groveFlowers.instanceColor.needsUpdate = true;

  // Zone atmospheric lighting landmarks
  const clearingGoldLight = new THREE.PointLight('#EBCF83', 1.35, 13, 1.5);
  clearingGoldLight.position.set(getTrailCenterX(-15.5), 1.8, -15.5);

  const groveLavenderLight = new THREE.PointLight('#B9A3D1', 1.15, 13, 1.5);
  groveLavenderLight.position.set(getTrailCenterX(-22.5), 1.8, -22.5);

  const lakeMoonLight = new THREE.PointLight('#EAE5D8', 1.1, 18, 1.4);
  lakeMoonLight.position.set(0, 2.4, -33.5);

  const { group: lakeGroup, timeUniform: waterTimeUniform, shimmer } =
    createMoonlitLake(isLowPower);

  journeyGroup.add(
    ferns,
    groveFlowers,
    clearingGoldLight,
    groveLavenderLight,
    lakeMoonLight,
    lakeGroup
  );
  scene.add(journeyGroup);

  const update = (elapsed, reducedMotion = false) => {
    if (reducedMotion) return;
    waterTimeUniform.value = elapsed;
    shimmer.material.opacity = 0.1 + Math.sin(elapsed * 0.85) * 0.025;
  };

  return { update };
}
