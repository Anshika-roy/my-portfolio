import * as THREE from 'three';

const WATER_Y = -0.056;

function lerpAngle(current, target, alpha) {
  let diff = target - current;
  while (diff < -Math.PI) diff += Math.PI * 2;
  while (diff > Math.PI) diff -= Math.PI * 2;
  return current + diff * alpha;
}

function buildLilyPadGeometry(radius) {
  // Partial disc shape creating the classic notched water-lily silhouette
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.absarc(0, 0, radius, 0.24, Math.PI * 2 - 0.24, false);
  shape.lineTo(0, 0);

  const geo = new THREE.ShapeGeometry(shape, 14);
  geo.rotateX(-Math.PI / 2);
  return geo;
}

function buildFrogMesh(palette) {
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const skinMat = new THREE.MeshStandardMaterial({
    color: palette.skin,
    emissive: palette.skinGlow,
    emissiveIntensity: 0.42,
    roughness: 0.55,
    flatShading: true,
  });

  const bellyMat = new THREE.MeshStandardMaterial({
    color: palette.belly,
    emissive: '#3e4d3a',
    emissiveIntensity: 0.3,
    roughness: 0.65,
    flatShading: true,
  });

  const eyeMat = new THREE.MeshStandardMaterial({
    color: '#ebcf83',
    emissive: '#ebcf83',
    emissiveIntensity: 0.85,
    roughness: 0.25,
  });

  const pupilMat = new THREE.MeshStandardMaterial({
    color: '#10201a',
    roughness: 0.35,
  });

  // Plump low-poly frog torso tilted upright (+Z forward)
  const torsoGeo = new THREE.DodecahedronGeometry(0.115, 0);
  torsoGeo.scale(1.05, 0.78, 1.24);
  const torso = new THREE.Mesh(torsoGeo, skinMat);
  torso.position.set(0, 0.088, 0);
  torso.rotation.x = -0.26;
  bodyPivot.add(torso);

  // Cream-gold vocal throat / belly sac
  const throatGeo = new THREE.DodecahedronGeometry(0.082, 0);
  throatGeo.scale(0.95, 0.72, 1.05);
  const throat = new THREE.Mesh(throatGeo, bellyMat);
  throat.position.set(0, 0.068, 0.055);
  bodyPivot.add(throat);

  // Broad frog head + twin golden eyes
  const headGeo = new THREE.DodecahedronGeometry(0.086, 0);
  headGeo.scale(1.22, 0.66, 0.96);
  const head = new THREE.Mesh(headGeo, skinMat);
  head.position.set(0, 0.135, 0.112);
  bodyPivot.add(head);

  const eyeGeo = new THREE.DodecahedronGeometry(0.025, 0);
  const pupilGeo = new THREE.DodecahedronGeometry(0.011, 0);
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(eyeGeo, eyeMat);
    eye.position.set(side * 0.058, 0.178, 0.132);
    bodyPivot.add(eye);

    const pupil = new THREE.Mesh(pupilGeo, pupilMat);
    pupil.position.set(side * 0.064, 0.181, 0.15);
    bodyPivot.add(pupil);
  }

  // Front forelegs bracing on pad
  const foreLegGeo = new THREE.CylinderGeometry(0.015, 0.012, 0.12, 5);
  foreLegGeo.translate(0, -0.06, 0);
  const frontLegs = [];
  for (const side of [-1, 1]) {
    const armPivot = new THREE.Group();
    armPivot.position.set(side * 0.082, 0.095, 0.082);
    armPivot.rotation.set(0.28, 0, side * 0.24);
    const arm = new THREE.Mesh(foreLegGeo, skinMat);
    armPivot.add(arm);
    bodyPivot.add(armPivot);
    frontLegs.push(armPivot);
  }

  // Articulated hind legs (thigh + shin) for crouch & mid-air kick
  const thighGeo = new THREE.CylinderGeometry(0.03, 0.02, 0.125, 5);
  thighGeo.translate(0, -0.062, 0);
  const shinGeo = new THREE.CylinderGeometry(0.018, 0.011, 0.125, 5);
  shinGeo.translate(0, -0.062, 0);
  const footGeo = new THREE.ConeGeometry(0.028, 0.068, 4);
  footGeo.rotateX(Math.PI / 2);

  const hindLegs = [];
  for (const side of [-1, 1]) {
    const hipPivot = new THREE.Group();
    hipPivot.position.set(side * 0.092, 0.072, -0.058);
    hipPivot.rotation.y = side * 0.34;

    const thigh = new THREE.Mesh(thighGeo, skinMat);
    hipPivot.add(thigh);

    const kneePivot = new THREE.Group();
    kneePivot.position.set(0, -0.115, 0.015);
    const shin = new THREE.Mesh(shinGeo, skinMat);
    kneePivot.add(shin);

    const foot = new THREE.Mesh(footGeo, skinMat);
    foot.position.set(0, -0.12, 0.028);
    kneePivot.add(foot);

    hipPivot.add(kneePivot);
    bodyPivot.add(hipPivot);
    hindLegs.push({ hipPivot, kneePivot, side });
  }

  // Subtle moonlight highlight so leaping silhouette stays crisp over water
  const glow = new THREE.PointLight(palette.aura, 0.42, 2.2, 1.8);
  glow.position.set(0, 0.28, 0.05);
  bodyPivot.add(glow);

  return { root, bodyPivot, throat, frontLegs, hindLegs };
}

function spawnWaterRipple(ringPool, x, z) {
  const inactive = ringPool.find((r) => !r.active) || ringPool[0];
  inactive.active = true;
  inactive.age = 0;
  inactive.mesh.visible = true;
  inactive.mesh.position.set(x, WATER_Y + 0.006, z);
  inactive.mesh.scale.setScalar(0.28);
  inactive.mesh.material.opacity = 0.58;
}

/**
 * Builds floating lily pads, mossy shore stones, expanding splash ripples,
 * and 3 animated low-poly frogs that leap across the Moonlit Forest Lake.
 */
export function createLakeFrogs3D(scene, { isLowPower = false } = {}) {
  const group = new THREE.Group();

  const padMat = new THREE.MeshStandardMaterial({
    color: '#2d6247',
    emissive: '#163829',
    emissiveIntensity: 0.35,
    roughness: 0.65,
    side: THREE.DoubleSide,
  });

  const flowerMat = new THREE.MeshStandardMaterial({
    color: '#eae5d8',
    emissive: '#b9a3d1',
    emissiveIntensity: 0.38,
    roughness: 0.45,
    flatShading: true,
  });

  const stoneMat = new THREE.MeshStandardMaterial({
    color: '#2c443c',
    roughness: 0.9,
    flatShading: true,
  });

  // Define 3 lily-pad hopping circuits near the camera-facing side of Moonlit Lake
  const FROG_SPECS = [
    {
      // Center-corridor lake frogs (visible between & above Contact cards)
      palette: { skin: '#67ab7a', skinGlow: '#2d5c40', belly: '#e8e2cf', aura: '#ebcf83' },
      waypoints: [
        { x: 0.22, z: -32.6, type: 'pad', radius: 0.34, hasBlossom: true },
        { x: -0.45, z: -34.3, type: 'pad', radius: 0.36 },
        { x: 0.68, z: -34.8, type: 'pad', radius: 0.32 },
        { x: -0.15, z: -33.2, type: 'pad', radius: 0.3 },
      ],
      cycleDuration: 3.6,
      leapDuration: 1.05,
      arcHeight: 0.62,
      timeOffset: 0.4,
    },
    {
      // Left shoreline stones & lily pads
      palette: { skin: '#5a9c72', skinGlow: '#244f38', belly: '#dfe4cf', aura: '#b9a3d1' },
      waypoints: [
        { x: -2.45, z: -31.8, type: 'stone', radius: 0.38 },
        { x: -1.55, z: -33.2, type: 'pad', radius: 0.33, hasBlossom: true },
        { x: -2.65, z: -34.5, type: 'pad', radius: 0.31 },
      ],
      cycleDuration: 4.1,
      leapDuration: 1.1,
      arcHeight: 0.56,
      timeOffset: 1.8,
    },
    {
      // Right reeds edge stones & lily pads
      palette: { skin: '#6eb383', skinGlow: '#2e6145', belly: '#ebdfbf', aura: '#ebcf83' },
      waypoints: [
        { x: 2.35, z: -32.1, type: 'stone', radius: 0.36 },
        { x: 1.65, z: -33.7, type: 'pad', radius: 0.35 },
        { x: 2.7, z: -35.0, type: 'pad', radius: 0.31, hasBlossom: true },
      ],
      cycleDuration: 3.9,
      leapDuration: 1.08,
      arcHeight: 0.58,
      timeOffset: 2.9,
    },
  ];

  const blossomGeo = new THREE.DodecahedronGeometry(0.065, 0);
  blossomGeo.scale(1, 0.55, 1);

  const pads = [];
  const frogs = [];

  const activeSpecs = isLowPower ? FROG_SPECS.slice(0, 2) : FROG_SPECS;

  for (const spec of activeSpecs) {
    const waypointsWithMeshes = spec.waypoints.map((wp, idx) => {
      let mesh;
      let restY = WATER_Y + 0.008;

      if (wp.type === 'stone') {
        const stoneGeo = new THREE.DodecahedronGeometry(wp.radius, 0);
        stoneGeo.scale(1.15, 0.38, 0.95);
        mesh = new THREE.Mesh(stoneGeo, stoneMat);
        restY = WATER_Y + 0.055;
        mesh.position.set(wp.x, WATER_Y + 0.01, wp.z);
        mesh.rotation.y = idx * 1.4;
      } else {
        const padGeo = buildLilyPadGeometry(wp.radius);
        mesh = new THREE.Mesh(padGeo, padMat);
        mesh.position.set(wp.x, WATER_Y + 0.006, wp.z);
        mesh.rotation.y = idx * 1.9 + 0.5;

        if (wp.hasBlossom) {
          const blossom = new THREE.Mesh(blossomGeo, flowerMat);
          blossom.position.set(wp.radius * 0.42, 0.025, wp.radius * 0.28);
          mesh.add(blossom);
        }
      }

      group.add(mesh);
      const padEntry = {
        ...wp,
        mesh,
        baseY: mesh.position.y,
        restY,
        dip: 0,
      };
      pads.push(padEntry);
      return padEntry;
    });

    const frogMesh = buildFrogMesh(spec.palette);
    const startWp = waypointsWithMeshes[0];
    frogMesh.root.position.set(startWp.x, startWp.restY, startWp.z);
    group.add(frogMesh.root);

    frogs.push({
      ...frogMesh,
      waypoints: waypointsWithMeshes,
      cycleDuration: spec.cycleDuration,
      leapDuration: spec.leapDuration,
      arcHeight: spec.arcHeight,
      timeOffset: spec.timeOffset,
      lastCycleIndex: -1,
      launchedThisCycle: false,
      landedThisCycle: false,
      currentYaw: Math.atan2(
        waypointsWithMeshes[1].x - startWp.x,
        waypointsWithMeshes[1].z - startWp.z
      ),
    });
  }

  // Reusable water splash ripple rings
  const ringGeo = new THREE.RingGeometry(0.24, 0.31, 24);
  ringGeo.rotateX(-Math.PI / 2);
  const ringPool = Array.from({ length: isLowPower ? 4 : 6 }, () => {
    const mat = new THREE.MeshBasicMaterial({
      color: '#eae5d8',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(ringGeo, mat);
    mesh.visible = false;
    group.add(mesh);
    return { mesh, active: false, age: 0 };
  });

  scene.add(group);

  let lastElapsed = 0;

  const setStaticPose = () => {
    for (const f of frogs) {
      const wp = f.waypoints[0];
      const next = f.waypoints[1];
      f.root.position.set(wp.x, wp.restY, wp.z);
      f.root.rotation.y = Math.atan2(next.x - wp.x, next.z - wp.z);
      f.bodyPivot.rotation.x = 0;
      f.throat.scale.setScalar(1);
      for (const leg of f.hindLegs) {
        leg.hipPivot.rotation.x = -0.82;
        leg.kneePivot.rotation.x = 1.65;
      }
    }
  };

  const update = (elapsed, scrollProgress = 0, reducedMotion = false) => {
    if (reducedMotion) return;

    const dt = Math.min(0.08, Math.max(0.001, elapsed - lastElapsed));
    lastElapsed = elapsed;

    // Only animate frogs when nearing the Moonlit Lake zone
    if (scrollProgress < 0.62) {
      return;
    }

    // Gentle lily pad bobbing & landing dip recovery
    for (let i = 0; i < pads.length; i += 1) {
      const p = pads[i];
      p.dip *= Math.exp(-dt * 4.5);
      const wave =
        p.type === 'pad' ? Math.sin(elapsed * 1.4 + i * 1.1) * 0.008 : 0;
      p.mesh.position.y = p.baseY + wave - p.dip;
    }

    for (const f of frogs) {
      const total = elapsed + f.timeOffset;
      const cycleIndex = Math.floor(total / f.cycleDuration);
      const localTime = total - cycleIndex * f.cycleDuration;

      if (cycleIndex !== f.lastCycleIndex) {
        f.lastCycleIndex = cycleIndex;
        f.launchedThisCycle = false;
        f.landedThisCycle = false;
      }

      const fromIdx = cycleIndex % f.waypoints.length;
      const toIdx = (cycleIndex + 1) % f.waypoints.length;
      const fromWp = f.waypoints[fromIdx];
      const toWp = f.waypoints[toIdx];
      const nextWp = f.waypoints[(cycleIndex + 2) % f.waypoints.length];

      const targetYaw = Math.atan2(toWp.x - fromWp.x, toWp.z - fromWp.z);
      const idleHold = f.cycleDuration - f.leapDuration;

      if (localTime < idleHold) {
        // Resting calmly on lily pad / stone, turning gently toward next pad before jump
        const waitProgress = localTime / idleHold;
        const preCrouch =
          waitProgress > 0.82 ? Math.sin(((waitProgress - 0.82) / 0.18) * Math.PI * 0.5) : 0;

        if (waitProgress > 0.45) {
          f.currentYaw = lerpAngle(f.currentYaw, targetYaw, 0.08);
        }

        const sitY = fromWp.restY - fromWp.dip - preCrouch * 0.022;
        f.root.position.set(fromWp.x, sitY, fromWp.z);
        f.root.rotation.y = f.currentYaw;
        f.bodyPivot.rotation.x = preCrouch * 0.16;

        // Croaking throat sac puff while resting
        const puff = 1 + Math.max(0, Math.sin(elapsed * 4.2 + f.timeOffset)) * 0.24;
        f.throat.scale.set(puff, puff, puff);

        // Tucked resting hind legs
        for (const leg of f.hindLegs) {
          leg.hipPivot.rotation.x = -0.82 - preCrouch * 0.25;
          leg.kneePivot.rotation.x = 1.68 + preCrouch * 0.25;
        }
        for (const arm of f.frontLegs) {
          arm.rotation.x = 0.28 + preCrouch * 0.2;
        }
      } else {
        // Parabolic frog leap across the Moonlit Lake
        const u = THREE.MathUtils.clamp((localTime - idleHold) / f.leapDuration, 0, 1);

        if (!f.launchedThisCycle && u > 0.03) {
          f.launchedThisCycle = true;
          fromWp.dip = Math.max(fromWp.dip, fromWp.type === 'pad' ? 0.032 : 0);
          spawnWaterRipple(ringPool, fromWp.x, fromWp.z);
        }

        if (!f.landedThisCycle && u >= 0.96) {
          f.landedThisCycle = true;
          toWp.dip = Math.max(toWp.dip, toWp.type === 'pad' ? 0.042 : 0);
          spawnWaterRipple(ringPool, toWp.x, toWp.z);
        }

        const x = THREE.MathUtils.lerp(fromWp.x, toWp.x, u);
        const z = THREE.MathUtils.lerp(fromWp.z, toWp.z, u);
        const baseY = THREE.MathUtils.lerp(fromWp.restY, toWp.restY, u);
        const arc = 4 * f.arcHeight * u * (1 - u);

        f.currentYaw = lerpAngle(f.currentYaw, targetYaw, 0.25);
        f.root.position.set(x, baseY + arc, z);
        f.root.rotation.y = f.currentYaw;

        // Body noses up on takeoff, pitches down toward landing pad
        f.bodyPivot.rotation.x = (0.5 - u) * -0.92;
        f.throat.scale.setScalar(1);

        // Extend muscular hind legs mid-air, tuck smoothly on arrival
        const extension = Math.sin(u * Math.PI);
        for (const leg of f.hindLegs) {
          leg.hipPivot.rotation.x = THREE.MathUtils.lerp(-0.82, 0.85, extension);
          leg.kneePivot.rotation.x = THREE.MathUtils.lerp(1.68, 0.14, extension);
        }
        for (const arm of f.frontLegs) {
          arm.rotation.x = THREE.MathUtils.lerp(0.28, -0.55, extension);
        }

        if (u > 0.94) {
          const nextYaw = Math.atan2(nextWp.x - toWp.x, nextWp.z - toWp.z);
          f.currentYaw = lerpAngle(f.currentYaw, nextYaw, 0.04);
        }
      }
    }

    // Update splash ripples
    for (const r of ringPool) {
      if (!r.active) continue;
      r.age += dt;
      const t = r.age / 1.35;
      if (t >= 1) {
        r.active = false;
        r.mesh.visible = false;
        continue;
      }
      r.mesh.scale.setScalar(0.28 + t * 1.9);
      r.mesh.material.opacity = (1 - t) * (1 - t) * 0.52;
    }
  };

  setStaticPose();
  return { update, setStaticPose };
}
