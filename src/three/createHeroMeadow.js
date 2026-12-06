import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { getTerrainHeight } from './createForestEnvironment';

const MEADOW_PALETTE = [
  { name: 'blush', petal: '#E6A0B3', inner: '#F2C5D2', center: '#EBCF83' },
  { name: 'lavender', petal: '#B9A3D1', inner: '#D5C7E8', center: '#EBCF83' },
  { name: 'moonlight', petal: '#EAE5D8', inner: '#F7F4EC', center: '#EBCF83' },
  { name: 'gold', petal: '#EBCF83', inner: '#F7E5B2', center: '#E6A0B3' },
];

function createGrassField(isLowPower) {
  const bladeCount = isLowPower ? 650 : 1500;

  // Slender tapered grass blade geometry
  const bladeGeo = new THREE.PlaneGeometry(0.036, 0.36, 1, 4);
  bladeGeo.translate(0, 0.18, 0);

  const pos = bladeGeo.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const y = pos.getY(i);
    const t = y / 0.36;
    // Taper width toward tip & curve slightly backward
    pos.setX(i, pos.getX(i) * (1 - t * 0.88));
    pos.setZ(i, -(t * t) * 0.08);
  }
  bladeGeo.computeVertexNormals();

  const timeUniform = { value: 0 };

  const grassMat = new THREE.MeshStandardMaterial({
    color: '#2d5846',
    roughness: 0.84,
    side: THREE.DoubleSide,
  });

  // GPU vertex-shader wind sway keeps 1,500 blades smooth at 60fps
  grassMat.onBeforeCompile = (shader) => {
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
         float tipFactor = clamp(position.y / 0.36, 0.0, 1.0);
         #ifdef USE_INSTANCING
           vec4 worldSeed = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
           float wave = sin(uTime * 1.45 + worldSeed.x * 1.3 + worldSeed.z * 0.9);
         #else
           float wave = sin(uTime * 1.45);
         #endif
         transformed.x += wave * tipFactor * tipFactor * 0.075;`
      );
  };

  const grassMesh = new THREE.InstancedMesh(bladeGeo, grassMat, bladeCount);
  const dummy = new THREE.Object3D();
  const grassColors = [
    new THREE.Color('#214536'),
    new THREE.Color('#2c5543'),
    new THREE.Color('#355B45'),
    new THREE.Color('#4a725c'),
  ];

  let seed = 43;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < bladeCount; i += 1) {
    const x = (rand() - 0.5) * 14.5;
    const z = -1.5 + rand() * 6.9;
    const y = getTerrainHeight(x, z) - 0.02;

    dummy.position.set(x, y, z);
    dummy.rotation.set(
      (rand() - 0.5) * 0.18,
      rand() * Math.PI * 2,
      (rand() - 0.5) * 0.14
    );
    const heightScale = 0.65 + rand() * 0.75;
    dummy.scale.set(0.85 + rand() * 0.4, heightScale, 1);
    dummy.updateMatrix();

    grassMesh.setMatrixAt(i, dummy.matrix);
    grassMesh.setColorAt(
      i,
      grassColors[Math.floor(rand() * grassColors.length)]
    );
  }

  grassMesh.instanceMatrix.needsUpdate = true;
  if (grassMesh.instanceColor) grassMesh.instanceColor.needsUpdate = true;

  return { grassMesh, timeUniform };
}

function createPetalShape(length, width) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(-width, length * 0.35, -width * 0.85, length * 0.85, 0, length);
  shape.bezierCurveTo(width * 0.85, length * 0.85, width, length * 0.35, 0, 0);
  return shape;
}

function createLeafShape(length, width) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(-width, length * 0.35, -width * 0.65, length * 0.8, 0, length);
  shape.bezierCurveTo(width * 0.65, length * 0.8, width, length * 0.35, 0, 0);
  return shape;
}

function buildSharedFlowerGeometries() {
  // Slender naturally curved botanical stem + 2 small basal leaves
  const stemCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.018, 0.14, 0.01),
    new THREE.Vector3(0.008, 0.28, 0.015)
  );
  const stemGeo = new THREE.TubeGeometry(stemCurve, 8, 0.0075, 5, false);

  const leafShape = createLeafShape(0.11, 0.032);
  const leafA = new THREE.ShapeGeometry(leafShape, 5);
  leafA.rotateX(-0.95);
  leafA.rotateY(0.5);
  leafA.translate(0.006, 0.06, 0.005);

  const leafB = new THREE.ShapeGeometry(leafShape, 5);
  leafB.rotateX(-1.05);
  leafB.rotateY(-2.2);
  leafB.translate(-0.004, 0.1, 0.005);

  const stemAndLeaves = mergeGeometries([stemGeo, leafA, leafB]);
  stemGeo.dispose();
  leafA.dispose();
  leafB.dispose();

  // Outer 5-petal cupped wildflower corolla (small ~0.11m diameter)
  const outerPetalShape = createPetalShape(0.058, 0.025);
  const outerPetals = [];
  for (let i = 0; i < 5; i += 1) {
    const angle = (i / 5) * Math.PI * 2;
    const petal = new THREE.ShapeGeometry(outerPetalShape, 5);
    // Cup petal slightly upward from horizontal
    petal.rotateX(-1.12);
    petal.rotateY(angle);
    outerPetals.push(petal);
  }
  const outerCorollaGeo = mergeGeometries(outerPetals);
  outerPetals.forEach((p) => p.dispose());

  // Inner smaller petals for layered botanical depth & bloom motion
  const innerPetalShape = createPetalShape(0.036, 0.016);
  const innerPetals = [];
  for (let i = 0; i < 5; i += 1) {
    const angle = (i / 5) * Math.PI * 2 + Math.PI / 5;
    const petal = new THREE.ShapeGeometry(innerPetalShape, 4);
    petal.rotateX(-0.85);
    petal.rotateY(angle);
    petal.translate(0, 0.004, 0);
    innerPetals.push(petal);
  }
  const innerCorollaGeo = mergeGeometries(innerPetals);
  innerPetals.forEach((p) => p.dispose());

  // Golden stamen center
  const centerGeo = new THREE.SphereGeometry(0.013, 8, 6);
  centerGeo.scale(1, 0.65, 1);

  // Invisible hit-sphere for smooth raycast hover detection
  const hitGeo = new THREE.SphereGeometry(0.19, 6, 6);

  return {
    stemAndLeaves,
    outerCorollaGeo,
    innerCorollaGeo,
    centerGeo,
    hitGeo,
  };
}

function createFlowerHaloTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(255, 248, 224, 0.95)');
    grad.addColorStop(0.35, 'rgba(235, 207, 131, 0.45)');
    grad.addColorStop(0.7, 'rgba(235, 207, 131, 0.12)');
    grad.addColorStop(1, 'rgba(235, 207, 131, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Builds the foreground meadow of small swaying grass and individually interactive
 * semi-realistic 3D wildflowers (bending near pointer, blooming on hover).
 */
export function createHeroMeadow(scene, { isLowPower = false } = {}) {
  const meadowGroup = new THREE.Group();
  const { grassMesh, timeUniform } = createGrassField(isLowPower);
  meadowGroup.add(grassMesh);

  const geos = buildSharedFlowerGeometries();

  const stemMat = new THREE.MeshStandardMaterial({
    color: '#355B45',
    roughness: 0.82,
    side: THREE.DoubleSide,
  });

  const paletteMaterials = MEADOW_PALETTE.map((entry) => ({
    outer: new THREE.MeshStandardMaterial({
      color: entry.petal,
      emissive: entry.petal,
      emissiveIntensity: 0.14,
      roughness: 0.58,
      side: THREE.DoubleSide,
    }),
    inner: new THREE.MeshStandardMaterial({
      color: entry.inner,
      emissive: entry.inner,
      emissiveIntensity: 0.18,
      roughness: 0.52,
      side: THREE.DoubleSide,
    }),
    center: new THREE.MeshStandardMaterial({
      color: entry.center,
      emissive: entry.center,
      emissiveIntensity: 0.35,
      roughness: 0.45,
    }),
  }));

  const hitMat = new THREE.MeshBasicMaterial({ visible: false });
  const haloTexture = createFlowerHaloTexture();

  // Warm fairy-light gliding with the cursor over the Hero meadow
  const pointerLight = new THREE.PointLight('#ebcf83', 0, 3.4, 1.4);
  pointerLight.position.set(0, 0.48, 3.2);
  meadowGroup.add(pointerLight);

  // Place small wildflowers across the lower foreground meadow
  const flowerCount = isLowPower ? 28 : 56;
  const flowers = [];
  const hitMeshes = [];

  let seed = 109;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < flowerCount; i += 1) {
    // Spread naturally along the visible lower foreground (z: 1.9 .. 5.05)
    const x = (rand() - 0.5) * 7.6;
    const z = 1.9 + rand() * 3.15;
    const y = getTerrainHeight(x, z) - 0.015;

    const paletteIndex = i % paletteMaterials.length;
    const baseMats = paletteMaterials[paletteIndex];
    const outerMat = baseMats.outer.clone();
    const innerMat = baseMats.inner.clone();
    const centerMat = baseMats.center.clone();

    const pivot = new THREE.Group();
    pivot.position.set(x, y, z);

    // Keep wildflowers genuinely small (0.78x to 1.18x of ~0.28m base height)
    const scale = 0.78 + rand() * 0.4;
    pivot.scale.setScalar(scale);

    const stemMesh = new THREE.Mesh(geos.stemAndLeaves, stemMat);

    const headGroup = new THREE.Group();
    headGroup.position.set(0.008, 0.28, 0.015);
    // Tilt blossom slightly toward the viewer camera for lovely botanical silhouette
    headGroup.rotation.set(0.32 + (rand() - 0.5) * 0.16, rand() * Math.PI * 2, 0);

    const outerMesh = new THREE.Mesh(geos.outerCorollaGeo, outerMat);
    const innerMesh = new THREE.Mesh(geos.innerCorollaGeo, innerMat);
    const centerMesh = new THREE.Mesh(geos.centerGeo, centerMat);

    const haloMat = new THREE.SpriteMaterial({
      map: haloTexture,
      color: MEADOW_PALETTE[paletteIndex].petal,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const haloSprite = new THREE.Sprite(haloMat);
    haloSprite.position.set(0, 0.02, 0);
    haloSprite.scale.setScalar(0.24);
    haloSprite.visible = false;

    const hitMesh = new THREE.Mesh(geos.hitGeo, hitMat);
    hitMesh.userData.flowerIndex = i;
    hitMeshes.push(hitMesh);

    headGroup.add(outerMesh, innerMesh, centerMesh, haloSprite, hitMesh);
    pivot.add(stemMesh, headGroup);
    meadowGroup.add(pivot);

    flowers.push({
      pivot,
      headGroup,
      outerMesh,
      innerMesh,
      outerMat,
      innerMat,
      centerMat,
      haloSprite,
      haloMat,
      x,
      z,
      baseHeadRotX: headGroup.rotation.x,
      baseHeadRotY: headGroup.rotation.y,
      windPhase: rand() * Math.PI * 2,
      windSpeed: 1.1 + rand() * 0.65,
      bendX: 0,
      bendZ: 0,
      bloom: 0,
      glow: 0,
    });
  }

  scene.add(meadowGroup);

  const raycaster = new THREE.Raycaster();
  const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.14);
  const pointerWorld = new THREE.Vector3();
  let hasPointer = false;
  let hoveredIndex = -1;

  const updatePointer = (ndc, camera, active) => {
    if (!active) {
      hasPointer = false;
      hoveredIndex = -1;
      return;
    }

    raycaster.setFromCamera(ndc, camera);
    const hitGround = raycaster.ray.intersectPlane(groundPlane, pointerWorld);
    hasPointer = Boolean(hitGround);

    const hits = raycaster.intersectObjects(hitMeshes, false);
    hoveredIndex = hits.length > 0 ? hits[0].object.userData.flowerIndex : -1;
  };

  const update = (elapsed, reducedMotion = false) => {
    if (reducedMotion) return;

    timeUniform.value = elapsed;

    // Smoothly move cursor fairy-light across meadow
    const targetLightIntensity = hasPointer ? (hoveredIndex !== -1 ? 2.15 : 1.35) : 0;
    pointerLight.intensity += (targetLightIntensity - pointerLight.intensity) * 0.16;
    if (hasPointer) {
      pointerLight.position.x += (pointerWorld.x - pointerLight.position.x) * 0.24;
      pointerLight.position.z += (pointerWorld.z - pointerLight.position.z) * 0.24;
      pointerLight.position.y = getTerrainHeight(pointerLight.position.x, pointerLight.position.z) + 0.42;
    }

    for (let i = 0; i < flowers.length; i += 1) {
      const f = flowers[i];

      // Subtle natural wind sway
      const windX = Math.cos(elapsed * f.windSpeed * 0.8 + f.windPhase) * 0.035;
      const windZ = Math.sin(elapsed * f.windSpeed + f.windPhase) * 0.048;

      // Pointer proximity bending & soft luminous aura near cursor
      let targetBendX = 0;
      let targetBendZ = 0;
      let proximityGlow = 0;

      if (hasPointer) {
        const dx = f.x - pointerWorld.x;
        const dz = f.z - pointerWorld.z;
        const distSq = dx * dx + dz * dz;
        const radius = 1.65;

        if (distSq < radius * radius && distSq > 0.0001) {
          const dist = Math.sqrt(distSq);
          const falloff = 1 - dist / radius;
          const strength = falloff * falloff * 0.38;
          targetBendZ = -(dx / dist) * strength;
          targetBendX = (dz / dist) * strength;
          proximityGlow = Math.pow(falloff, 1.4) * 0.85;
        }
      }

      f.bendX += (targetBendX - f.bendX) * 0.1;
      f.bendZ += (targetBendZ - f.bendZ) * 0.1;

      f.pivot.rotation.x = windX + f.bendX;
      f.pivot.rotation.z = windZ + f.bendZ;

      // Hover bloom + smooth radial petal glow
      const isDirectHover = i === hoveredIndex;
      const targetBloom = isDirectHover ? 1 : proximityGlow * 0.45;
      const targetGlow = isDirectHover ? 1 : proximityGlow;
      f.bloom += (targetBloom - f.bloom) * 0.14;
      f.glow += (targetGlow - f.glow) * 0.18;

      const spread = 1 + f.bloom * 0.34;
      const flatten = 1 - f.bloom * 0.12;
      f.outerMesh.scale.set(spread, flatten, spread);
      f.innerMesh.scale.set(1 + f.bloom * 0.4, 1 + f.bloom * 0.25, 1 + f.bloom * 0.4);
      f.innerMesh.rotation.y = f.bloom * 0.42;
      f.headGroup.rotation.x = f.baseHeadRotX - f.bloom * 0.22;

      f.outerMat.emissiveIntensity = 0.14 + f.glow * 1.7;
      f.innerMat.emissiveIntensity = 0.18 + f.glow * 1.95;
      f.centerMat.emissiveIntensity = 0.35 + f.glow * 2.1;

      const showHalo = f.glow > 0.03;
      f.haloSprite.visible = showHalo;
      if (showHalo) {
        const pulse = 1 + Math.sin(elapsed * 5.2 + f.windPhase) * 0.08;
        f.haloMat.opacity = Math.min(0.95, f.glow * 0.92);
        f.haloSprite.scale.setScalar((0.28 + f.glow * 0.48) * pulse);
      }
    }
  };

  const getIsHoveringFlower = () => hoveredIndex !== -1;
  const getPointerState = () => ({
    active: hasPointer,
    x: pointerWorld.x,
    z: pointerWorld.z,
  });

  return { update, updatePointer, getIsHoveringFlower, getPointerState };
}
