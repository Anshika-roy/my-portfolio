import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { getTerrainHeight, getTrailCenterX } from './createForestEnvironment';

function buildMushroomGeometry() {
  const stalk = new THREE.CylinderGeometry(0.012, 0.018, 0.12, 5);
  stalk.translate(0, 0.06, 0);

  const cap = new THREE.ConeGeometry(0.056, 0.052, 7);
  cap.translate(0, 0.132, 0);

  return { stalk, cap };
}

function createTrailLanternPost(lanternMat, capMat, woodMat) {
  const postGroup = new THREE.Group();

  const stemGeo = new THREE.CylinderGeometry(0.018, 0.028, 0.84, 5);
  stemGeo.translate(0, 0.42, 0);
  const stem = new THREE.Mesh(stemGeo, woodMat);
  postGroup.add(stem);

  const armGeo = new THREE.CylinderGeometry(0.01, 0.014, 0.28, 5);
  armGeo.rotateZ(Math.PI / 2 - 0.28);
  armGeo.translate(0.11, 0.85, 0);
  const arm = new THREE.Mesh(armGeo, woodMat);
  postGroup.add(arm);

  const hangPivot = new THREE.Group();
  hangPivot.position.set(0.22, 0.88, 0);

  const chainGeo = new THREE.CylinderGeometry(0.003, 0.003, 0.09, 4);
  chainGeo.translate(0, -0.045, 0);
  hangPivot.add(new THREE.Mesh(chainGeo, capMat));

  const roofGeo = new THREE.ConeGeometry(0.068, 0.055, 6);
  roofGeo.translate(0, -0.1, 0);
  hangPivot.add(new THREE.Mesh(roofGeo, capMat));

  const glassGeo = new THREE.OctahedronGeometry(0.05, 0);
  glassGeo.scale(0.95, 1.32, 0.95);
  const glass = new THREE.Mesh(glassGeo, lanternMat);
  glass.position.set(0, -0.165, 0);
  hangPivot.add(glass);

  postGroup.add(hangPivot);
  return { postGroup, hangPivot };
}

function buildPaperLanternBoat(paperMat, flameMat) {
  const boat = new THREE.Group();

  // Folded low-poly origami hull + cabin
  const hullGeo = new THREE.CylinderGeometry(0.14, 0.09, 0.06, 6);
  hullGeo.scale(0.95, 1, 1.55);
  const hull = new THREE.Mesh(hullGeo, paperMat);
  hull.position.y = 0.025;
  boat.add(hull);

  const prowGeo = new THREE.ConeGeometry(0.085, 0.14, 4);
  prowGeo.rotateX(Math.PI / 2);
  prowGeo.rotateZ(Math.PI / 4);
  const frontProw = new THREE.Mesh(prowGeo, paperMat);
  frontProw.position.set(0, 0.04, 0.21);
  boat.add(frontProw);

  const sailGeo = new THREE.ConeGeometry(0.075, 0.16, 4);
  sailGeo.rotateY(Math.PI / 4);
  const sail = new THREE.Mesh(sailGeo, paperMat);
  sail.position.set(0, 0.125, -0.02);
  boat.add(sail);

  const emberGeo = new THREE.DodecahedronGeometry(0.036, 0);
  const ember = new THREE.Mesh(emberGeo, flameMat);
  ember.position.set(0, 0.085, 0.05);
  boat.add(ember);

  const glow = new THREE.PointLight('#ebcf83', 0.85, 4.8, 1.7);
  glow.position.set(0, 0.22, 0.02);
  boat.add(glow);

  return { boat, ember, glow };
}

function buildCandleLotus(petalMat, flameMat) {
  const lotus = new THREE.Group();
  const petals = [];
  for (let i = 0; i < 6; i += 1) {
    const angle = (i / 6) * Math.PI * 2;
    const petal = new THREE.ConeGeometry(0.048, 0.12, 4);
    petal.rotateX(-1.02);
    petal.rotateY(angle);
    petal.translate(Math.cos(angle) * 0.035, 0.03, Math.sin(angle) * 0.035);
    petals.push(petal);
  }
  const merged = mergeGeometries(petals);
  petals.forEach((p) => p.dispose());

  lotus.add(new THREE.Mesh(merged, petalMat));

  const flame = new THREE.Mesh(new THREE.DodecahedronGeometry(0.026, 0), flameMat);
  flame.position.y = 0.065;
  lotus.add(flame);

  return { lotus, flame };
}

/**
 * Adds three cozy Midnight Botanical accents across the woodland trail and lake:
 * - Bioluminescent mushroom clusters tucked near fern banks
 * - Gently swaying fairy-lantern shepherd posts along the scroll path
 * - Floating origami paper lantern boat & candlelit lotus blooms on the Moonlit Lake
 */
export function createForestAccents3D(scene, { isLowPower = false } = {}) {
  const group = new THREE.Group();

  // 1. Bioluminescent Mushrooms along trail bends
  const mushroomCount = isLowPower ? 26 : 54;
  const { stalk: stalkGeo, cap: capGeo } = buildMushroomGeometry();
  const stalkMat = new THREE.MeshStandardMaterial({
    color: '#c9d2c7',
    roughness: 0.75,
  });
  const capMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    emissive: '#5fd4be',
    emissiveIntensity: 0.55,
    roughness: 0.42,
    flatShading: true,
  });

  const stalks = new THREE.InstancedMesh(stalkGeo, stalkMat, mushroomCount);
  const caps = new THREE.InstancedMesh(capGeo, capMat, mushroomCount);
  const capColors = [
    new THREE.Color('#7ce4cf'), // Bioluminescent mint
    new THREE.Color('#b9a3d1'), // Lavender glow
    new THREE.Color('#ebcf83'), // Firefly honey
  ];

  let seed = 419;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const dummy = new THREE.Object3D();
  for (let i = 0; i < mushroomCount; i += 1) {
    // Arrange in small woodland clusters of ~3 mushrooms
    const clusterIdx = Math.floor(i / 3);
    const zBase = -2.8 - ((clusterIdx * 1.45) % 24.5);
    const side = clusterIdx % 2 === 0 ? -1 : 1;
    const xBase = getTrailCenterX(zBase) + side * (1.75 + (clusterIdx % 3) * 0.42);

    const x = xBase + (rand() - 0.5) * 0.42;
    const z = zBase + (rand() - 0.5) * 0.42;
    const y = getTerrainHeight(x, z) - 0.025;
    const scale = 0.65 + rand() * 0.72;

    dummy.position.set(x, y, z);
    dummy.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);
    dummy.scale.setScalar(scale);
    dummy.updateMatrix();

    stalks.setMatrixAt(i, dummy.matrix);
    caps.setMatrixAt(i, dummy.matrix);
    caps.setColorAt(i, capColors[clusterIdx % capColors.length]);
  }
  stalks.instanceMatrix.needsUpdate = true;
  caps.instanceMatrix.needsUpdate = true;
  if (caps.instanceColor) caps.instanceColor.needsUpdate = true;
  group.add(stalks, caps);

  // 2. Trail Fairy-Lantern Posts guiding visitors deeper through the woods
  const woodMat = new THREE.MeshStandardMaterial({
    color: '#232e27',
    roughness: 0.92,
    flatShading: true,
  });
  const ironCapMat = new THREE.MeshStandardMaterial({
    color: '#17221d',
    roughness: 0.7,
    metalness: 0.35,
  });
  const lanternGlassMat = new THREE.MeshStandardMaterial({
    color: '#f5e2a6',
    emissive: '#ebcf83',
    emissiveIntensity: 0.92,
    roughness: 0.25,
    flatShading: true,
  });

  const lanternPositions = [
    { z: -4.4, side: -1 },
    { z: -9.8, side: 1 },
    { z: -15.4, side: -1 },
    { z: -20.8, side: 1 },
    { z: -25.8, side: -1 },
  ];

  const lanterns = [];
  lanternPositions.forEach((cfg, idx) => {
    const x = getTrailCenterX(cfg.z) + cfg.side * 1.92;
    const y = getTerrainHeight(x, cfg.z) - 0.04;
    const { postGroup, hangPivot } = createTrailLanternPost(
      lanternGlassMat,
      ironCapMat,
      woodMat
    );
    postGroup.position.set(x, y, cfg.z);
    // Point crooked hook inward toward the woodland path
    postGroup.rotation.y = cfg.side === -1 ? 0.18 : Math.PI - 0.18;
    group.add(postGroup);
    lanterns.push({ hangPivot, phase: idx * 1.4 });
  });

  // 3. Floating Origami Paper Lantern Boat & Candlelit Lotuses on the Moonlit Lake
  const paperMat = new THREE.MeshStandardMaterial({
    color: '#f0eadb',
    emissive: '#d6a461',
    emissiveIntensity: 0.48,
    roughness: 0.58,
    flatShading: true,
  });
  const flameMat = new THREE.MeshStandardMaterial({
    color: '#fff1b8',
    emissive: '#ebcf83',
    emissiveIntensity: 1.0,
    roughness: 0.2,
  });
  const lotusPetalMat = new THREE.MeshStandardMaterial({
    color: '#e6a0b3',
    emissive: '#b86882',
    emissiveIntensity: 0.36,
    roughness: 0.5,
    flatShading: true,
  });

  const { boat, ember: boatEmber, glow: boatGlow } = buildPaperLanternBoat(
    paperMat,
    flameMat
  );
  const boatBase = { x: -1.1, z: -36.1 };
  boat.position.set(boatBase.x, -0.056, boatBase.z);
  boat.rotation.y = 0.55;
  group.add(boat);

  const lotusConfigs = [
    { x: 1.32, z: -36.8, phase: 0.4 },
    { x: -1.95, z: -37.9, phase: 2.2 },
  ];
  const lotuses = lotusConfigs.map((cfg) => {
    const { lotus, flame } = buildCandleLotus(lotusPetalMat, flameMat);
    lotus.position.set(cfg.x, -0.056, cfg.z);
    group.add(lotus);
    return { ...cfg, lotus, flame };
  });

  scene.add(group);

  const update = (elapsed, reducedMotion = false) => {
    if (reducedMotion) return;

    // Gentle mushroom & lantern pulse
    capMat.emissiveIntensity = 0.48 + Math.sin(elapsed * 1.15) * 0.12;
    lanternGlassMat.emissiveIntensity = 0.85 + Math.sin(elapsed * 2.1) * 0.1;

    for (const l of lanterns) {
      l.hangPivot.rotation.z = Math.sin(elapsed * 1.25 + l.phase) * 0.055;
      l.hangPivot.rotation.x = Math.cos(elapsed * 0.95 + l.phase) * 0.035;
    }

    // Float paper lantern boat on Moonlit Lake wave motion
    const bx = boatBase.x + Math.sin(elapsed * 0.28) * 0.22;
    const bz = boatBase.z + Math.cos(elapsed * 0.22) * 0.18;
    const waveY = Math.sin(bx * 1.4 + elapsed * 1.2) * Math.cos(bz * 1.1 - elapsed * 0.9) * 0.018;
    boat.position.set(bx, -0.058 + waveY, bz);
    boat.rotation.y = 0.52 + Math.sin(elapsed * 0.35) * 0.14;
    boat.rotation.z = Math.sin(elapsed * 1.1) * 0.045;
    boat.rotation.x = Math.cos(elapsed * 0.9) * 0.035;

    const flicker = 0.9 + Math.sin(elapsed * 5.2) * 0.1 + Math.cos(elapsed * 7.8) * 0.06;
    boatEmber.scale.setScalar(flicker);
    boatGlow.intensity = 0.78 * flicker;

    for (const l of lotuses) {
      const ly =
        Math.sin(l.x * 1.4 + elapsed * 1.2) * Math.cos(l.z * 1.1 - elapsed * 0.9) * 0.018;
      l.lotus.position.y = -0.056 + ly;
      l.lotus.rotation.z = Math.sin(elapsed * 1.3 + l.phase) * 0.04;
      l.flame.scale.setScalar(0.88 + Math.sin(elapsed * 4.7 + l.phase) * 0.14);
    }
  };

  return { update };
}
