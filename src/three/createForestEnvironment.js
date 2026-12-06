import * as THREE from 'three';

export function getTrailCenterX(z) {
  return Math.sin(z * 0.115) * 0.72 + Math.sin(z * 0.037 + 0.8) * 0.38;
}

export function getTerrainHeight(x, z) {
  if (z < -27.8 && z > -47) {
    const lakeDistance = Math.abs(x);
    const lakeFloor = -0.135 + Math.sin(z * 0.18) * 0.012;
    if (lakeDistance < 10.5) return lakeFloor;
  }

  const broad = Math.sin(x * 0.16) * 0.035 + Math.cos(z * 0.13) * 0.028;
  const detail = Math.sin((x + z) * 0.62) * 0.012;
  const trailDistance = Math.abs(x - getTrailCenterX(z));
  const trailSoftening = THREE.MathUtils.smoothstep(trailDistance, 0.45, 2.4);
  return -0.015 + broad * trailSoftening + detail * trailSoftening;
}

export function createForestEnvironment(scene, { isLowPower = false } = {}) {
  const group = new THREE.Group();
  group.name = 'ForestEnvironment';
  scene.add(group);

  const groundGeo = new THREE.PlaneGeometry(72, 68, isLowPower ? 28 : 56, isLowPower ? 26 : 52);
  groundGeo.rotateX(-Math.PI / 2);
  const groundPosition = groundGeo.attributes.position;
  for (let i = 0; i < groundPosition.count; i += 1) {
    const x = groundPosition.getX(i);
    const z = groundPosition.getZ(i) - 21;
    groundPosition.setY(i, getTerrainHeight(x, z));
  }
  groundGeo.computeVertexNormals();

  const groundMat = new THREE.MeshStandardMaterial({
    color: '#1d3d32',
    roughness: 0.92,
    metalness: 0,
  });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.position.z = -21;
  group.add(ground);

  const hemi = new THREE.HemisphereLight('#b8d1c2', '#17251f', 1.15);
  group.add(hemi);

  const moonLight = new THREE.DirectionalLight('#b7c9dd', 1.35);
  moonLight.position.set(-12, 18, 8);
  group.add(moonLight);

  const rimLight = new THREE.DirectionalLight('#e3bd93', 0.55);
  rimLight.position.set(14, 9, -18);
  group.add(rimLight);

  const moodPalettes = {
    midnight: { fog: '#07130f', hemiSky: '#b8d1c2', hemiGround: '#17251f', moon: '#b7c9dd', ground: '#1d3d32' },
    dawn: { fog: '#7f9b83', hemiSky: '#d9d5bd', hemiGround: '#4a5541', moon: '#ffd6a3', ground: '#355443' },
    dusk: { fog: '#3a2f3e', hemiSky: '#b7a8ca', hemiGround: '#382d32', moon: '#d0b6df', ground: '#253e35' },
  };

  let currentMood = 'midnight';

  const setMood = (moodId, immediate = false) => {
    const palette = moodPalettes[moodId] || moodPalettes.midnight;
    currentMood = moodId in moodPalettes ? moodId : 'midnight';
    scene.fog = new THREE.FogExp2(palette.fog, 0.018);
    scene.background = new THREE.Color(palette.fog);
    hemi.color.set(palette.hemiSky);
    hemi.groundColor.set(palette.hemiGround);
    moonLight.color.set(palette.moon);
    groundMat.color.set(palette.ground);
  };

  setMood(currentMood, true);

  return {
    setMood,
    update(_elapsed) {
      moonLight.intensity = 1.28 + Math.sin(performance.now() * 0.00018) * 0.04;
    },
  };
}
