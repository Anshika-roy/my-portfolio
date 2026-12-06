import * as THREE from 'three';
import { getTerrainHeight, getTrailCenterX } from './createForestEnvironment';

const DEER_SCROLL_ACTIVE_END = 0.23;
const DEER_SCROLL_FADE_END = 0.28;

function lerpAngle(current, target, alpha) {
  let diff = target - current;
  while (diff < -Math.PI) diff += Math.PI * 2;
  while (diff > Math.PI) diff -= Math.PI * 2;
  return current + diff * alpha;
}

function buildAntlerSide(sideSign, antlerMat) {
  const antlerGroup = new THREE.Group();

  const mainBeamGeo = new THREE.CylinderGeometry(0.008, 0.015, 0.32, 5);
  mainBeamGeo.translate(0, 0.16, 0);
  const mainBeam = new THREE.Mesh(mainBeamGeo, antlerMat);
  mainBeam.rotation.z = -sideSign * 0.42;
  mainBeam.rotation.x = -0.18;
  antlerGroup.add(mainBeam);

  const browTineGeo = new THREE.CylinderGeometry(0.004, 0.009, 0.13, 5);
  browTineGeo.translate(0, 0.065, 0);
  const browTine = new THREE.Mesh(browTineGeo, antlerMat);
  browTine.position.set(sideSign * 0.045, 0.1, -0.015);
  browTine.rotation.x = 0.72;
  browTine.rotation.z = -sideSign * 0.25;
  antlerGroup.add(browTine);

  const crownTineGeo = new THREE.CylinderGeometry(0.004, 0.009, 0.15, 5);
  crownTineGeo.translate(0, 0.075, 0);
  const crownTine = new THREE.Mesh(crownTineGeo, antlerMat);
  crownTine.position.set(sideSign * 0.095, 0.22, -0.035);
  crownTine.rotation.x = 0.28;
  crownTine.rotation.z = sideSign * 0.18;
  antlerGroup.add(crownTine);

  return antlerGroup;
}

function createArticulatedLeg(isFront, coatMat, hoofMat) {
  const hipPivot = new THREE.Group();

  const upperLen = isFront ? 0.23 : 0.25;
  const upperGeo = new THREE.CylinderGeometry(
    isFront ? 0.042 : 0.056,
    0.03,
    upperLen,
    6
  );
  upperGeo.translate(0, -upperLen * 0.5, 0);
  const upperMesh = new THREE.Mesh(upperGeo, coatMat);
  hipPivot.add(upperMesh);

  const kneePivot = new THREE.Group();
  kneePivot.position.set(0, -upperLen + 0.015, 0);

  const lowerLen = isFront ? 0.23 : 0.24;
  const lowerGeo = new THREE.CylinderGeometry(0.025, 0.017, lowerLen, 5);
  lowerGeo.translate(0, -lowerLen * 0.5, 0);
  const lowerMesh = new THREE.Mesh(lowerGeo, coatMat);
  kneePivot.add(lowerMesh);

  const hoofGeo = new THREE.ConeGeometry(0.022, 0.045, 5);
  hoofGeo.translate(0, 0.022, 0);
  const hoofMesh = new THREE.Mesh(hoofGeo, hoofMat);
  hoofMesh.position.set(0, -lowerLen - 0.015, 0.006);
  kneePivot.add(hoofMesh);

  hipPivot.add(kneePivot);
  return { hipPivot, kneePivot };
}

function buildDeerMesh() {
  const root = new THREE.Group();
  const bodyRoot = new THREE.Group();
  bodyRoot.position.y = 0.47;
  root.add(bodyRoot);

  const coatMat = new THREE.MeshStandardMaterial({
    color: '#c2cdc0',
    emissive: '#355246',
    emissiveIntensity: 0.36,
    roughness: 0.62,
    flatShading: true,
    transparent: false,
    opacity: 1,
  });

  const creamMat = new THREE.MeshStandardMaterial({
    color: '#eae5d8',
    emissive: '#586d60',
    emissiveIntensity: 0.28,
    roughness: 0.68,
    flatShading: true,
    transparent: false,
    opacity: 1,
  });

  const hoofMat = new THREE.MeshStandardMaterial({
    color: '#1f3028',
    roughness: 0.85,
    transparent: false,
    opacity: 1,
  });

  const antlerMat = new THREE.MeshStandardMaterial({
    color: '#ebcf83',
    emissive: '#ebcf83',
    emissiveIntensity: 0.72,
    roughness: 0.32,
    transparent: false,
    opacity: 1,
  });

  const fadeMaterials = [coatMat, creamMat, hoofMat, antlerMat];

  // Torso (facing +Z locally)
  const torsoGeo = new THREE.CylinderGeometry(0.145, 0.165, 0.58, 7);
  torsoGeo.rotateX(Math.PI / 2);
  torsoGeo.scale(0.86, 1.08, 1);
  const torso = new THREE.Mesh(torsoGeo, coatMat);
  bodyRoot.add(torso);

  const chestGeo = new THREE.DodecahedronGeometry(0.145, 0);
  chestGeo.scale(0.82, 1.05, 1.05);
  const chest = new THREE.Mesh(chestGeo, coatMat);
  chest.position.set(0, 0.025, 0.21);
  bodyRoot.add(chest);

  const chestTuftGeo = new THREE.ConeGeometry(0.088, 0.22, 6);
  chestTuftGeo.rotateX(Math.PI + 0.35);
  const chestTuft = new THREE.Mesh(chestTuftGeo, creamMat);
  chestTuft.position.set(0, -0.02, 0.295);
  bodyRoot.add(chestTuft);

  const rumpGeo = new THREE.DodecahedronGeometry(0.15, 0);
  rumpGeo.scale(0.86, 1.0, 1.08);
  const rump = new THREE.Mesh(rumpGeo, coatMat);
  rump.position.set(0, 0.02, -0.22);
  bodyRoot.add(rump);

  // Tufted white woodland tail
  const tailGeo = new THREE.ConeGeometry(0.042, 0.14, 5);
  tailGeo.translate(0, 0.06, 0);
  const tail = new THREE.Mesh(tailGeo, creamMat);
  tail.position.set(0, 0.075, -0.34);
  tail.rotation.x = -0.95;
  bodyRoot.add(tail);

  // Neck & Head pivot
  const neckPivot = new THREE.Group();
  neckPivot.position.set(0, 0.08, 0.24);
  neckPivot.rotation.x = 0.28;
  bodyRoot.add(neckPivot);

  const neckGeo = new THREE.CylinderGeometry(0.062, 0.102, 0.34, 7);
  neckGeo.translate(0, 0.16, 0);
  const neck = new THREE.Mesh(neckGeo, coatMat);
  neckPivot.add(neck);

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.31, 0.02);
  headPivot.rotation.x = -0.22;
  neckPivot.add(headPivot);

  const craniumGeo = new THREE.DodecahedronGeometry(0.082, 0);
  craniumGeo.scale(0.82, 0.92, 1.12);
  const cranium = new THREE.Mesh(craniumGeo, coatMat);
  headPivot.add(cranium);

  const snoutGeo = new THREE.CylinderGeometry(0.028, 0.064, 0.18, 6);
  snoutGeo.rotateX(Math.PI / 2 + 0.16);
  const snout = new THREE.Mesh(snoutGeo, coatMat);
  snout.position.set(0, -0.022, 0.115);
  headPivot.add(snout);

  const noseGeo = new THREE.DodecahedronGeometry(0.022, 0);
  const nose = new THREE.Mesh(noseGeo, hoofMat);
  nose.position.set(0, -0.036, 0.205);
  headPivot.add(nose);

  const earGeo = new THREE.ConeGeometry(0.028, 0.11, 4);
  earGeo.translate(0, 0.055, 0);
  const leftEar = new THREE.Mesh(earGeo, coatMat);
  leftEar.position.set(0.055, 0.052, -0.025);
  leftEar.rotation.set(-0.28, 0, -0.62);

  const rightEar = new THREE.Mesh(earGeo, coatMat);
  rightEar.position.set(-0.055, 0.052, -0.025);
  rightEar.rotation.set(-0.28, 0, 0.62);
  headPivot.add(leftEar, rightEar);

  // Luminous golden antlers
  const leftAntler = buildAntlerSide(1, antlerMat);
  leftAntler.position.set(0.036, 0.068, -0.01);
  const rightAntler = buildAntlerSide(-1, antlerMat);
  rightAntler.position.set(-0.036, 0.068, -0.01);
  headPivot.add(leftAntler, rightAntler);

  // 4 Articulated Legs
  const frontLeft = createArticulatedLeg(true, coatMat, hoofMat);
  frontLeft.hipPivot.position.set(0.082, 0.45, 0.22);

  const frontRight = createArticulatedLeg(true, coatMat, hoofMat);
  frontRight.hipPivot.position.set(-0.082, 0.45, 0.22);

  const backLeft = createArticulatedLeg(false, coatMat, hoofMat);
  backLeft.hipPivot.position.set(0.09, 0.46, -0.23);

  const backRight = createArticulatedLeg(false, coatMat, hoofMat);
  backRight.hipPivot.position.set(-0.09, 0.46, -0.23);

  root.add(
    frontLeft.hipPivot,
    frontRight.hipPivot,
    backLeft.hipPivot,
    backRight.hipPivot
  );

  // Warm soft spirit glow beneath antlers
  const auraLight = new THREE.PointLight('#ebcf83', 0.72, 4.2, 1.7);
  auraLight.position.set(0, 1.02, 0.25);
  root.add(auraLight);

  return {
    root,
    bodyRoot,
    neckPivot,
    headPivot,
    tail,
    leftEar,
    rightEar,
    auraLight,
    fadeMaterials,
    legs: { frontLeft, frontRight, backLeft, backRight },
  };
}

/**
 * Creates a luminous low-poly spirit deer that accompanies the visitor across
 * the opening scroll sections (Hero -> About -> Skills) before stepping quietly
 * back into the woodland trees.
 */
export function createForestDeer3D(scene) {
  const deer = buildDeerMesh();
  scene.add(deer.root);

  // Winding diagonal clearing path visible across the first ~2–3 scroll sections
  const deerPath = new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.48, 0, 1.3), // Hero right meadow clearing (beside headline)
    new THREE.Vector3(0.05, 0, 0.2), // Diagonal right-to-left meadow crossing
    new THREE.Vector3(-1.65, 0, -1.75), // Broadside silhouette beside About clearing
    new THREE.Vector3(0.35, 0, -5.2), // Sweeping left-to-right into deeper woodland
    new THREE.Vector3(getTrailCenterX(-8.6) + 4.8, 0, -8.6), // Stepping deep into right pines
  ]);

  const posTmp = new THREE.Vector3();
  const tanTmp = new THREE.Vector3();
  const prevPos = deerPath.getPointAt(0);

  let smoothedPathT = 0;
  let currentYaw = -0.68;
  let stridePhase = 0;
  let smoothedSpeed = 0;
  let lastElapsed = 0;

  const setOpacity = (alpha) => {
    const visible = alpha > 0.01;
    deer.root.visible = visible;
    if (!visible) return;

    const fading = alpha < 0.99;
    for (const mat of deer.fadeMaterials) {
      if (mat.transparent !== fading) {
        mat.transparent = fading;
        mat.needsUpdate = true;
      }
      mat.opacity = alpha;
    }
    deer.root.scale.setScalar(0.84 + 0.16 * alpha);
    deer.auraLight.intensity = 0.72 * alpha;
  };

  const placeAt = (pathT, yawAngle, stride, speedNorm, elapsed, alpha = 1) => {
    const clampedT = THREE.MathUtils.clamp(pathT, 0, 1);
    deerPath.getPointAt(clampedT, posTmp);
    const groundY = getTerrainHeight(posTmp.x, posTmp.z);

    // Subtle hoof bounce while trotting + gentle breathing rise
    const stepBounce = Math.abs(Math.sin(stride)) * 0.032 * speedNorm;
    const idleBreath = Math.sin(elapsed * 1.45) * 0.008;

    deer.root.position.set(posTmp.x, groundY + stepBounce, posTmp.z);
    deer.root.rotation.y = yawAngle;

    deer.bodyRoot.position.y = 0.47 + idleBreath;
    deer.bodyRoot.rotation.x = Math.sin(stride * 2) * 0.025 * speedNorm;

    // Gentle neck poise & curious glance
    const walkNeckBob = Math.sin(stride * 2 + 0.6) * 0.055 * speedNorm;
    const idleGlanceYaw = Math.sin(elapsed * 0.55) * 0.14 * (1 - speedNorm * 0.6);
    const idleGlancePitch = Math.sin(elapsed * 0.9) * 0.035;
    deer.neckPivot.rotation.x = 0.28 + walkNeckBob + idleGlancePitch;
    deer.headPivot.rotation.y = idleGlanceYaw;

    // Subtle ear twitch & white tail wag
    deer.leftEar.rotation.z = -0.62 + Math.sin(elapsed * 2.1) * 0.04;
    deer.rightEar.rotation.z = 0.62 - Math.cos(elapsed * 1.7) * 0.035;
    deer.tail.rotation.z = Math.sin(elapsed * 3.2 + stride) * 0.14;

    // Diagonal trot gait: FL + BR paired, FR + BL paired, blending into calm stance
    const swingAmp = 0.48 * speedNorm;
    const idleWeight = 1 - speedNorm;
    const applyLegPose = (leg, phaseOffset, isFront, idleOffset = 0) => {
      const s = Math.sin(stride + phaseOffset);
      const lift = Math.max(0, s);
      leg.hipPivot.rotation.x = s * swingAmp + idleOffset * idleWeight;
      leg.kneePivot.rotation.x = isFront
        ? lift * 0.52 * speedNorm
        : -lift * 0.36 * speedNorm;
    };

    applyLegPose(deer.legs.frontLeft, 0, true, -0.05);
    applyLegPose(deer.legs.backRight, 0.2, false, 0.07);
    applyLegPose(deer.legs.frontRight, Math.PI, true, 0.09);
    applyLegPose(deer.legs.backLeft, Math.PI + 0.2, false, -0.06);

    setOpacity(alpha);
  };

  const setStaticPose = (scrollProgress = 0) => {
    const pathT = THREE.MathUtils.clamp(scrollProgress / DEER_SCROLL_ACTIVE_END, 0, 1);
    const fade =
      scrollProgress <= DEER_SCROLL_ACTIVE_END
        ? 1
        : 1 -
          THREE.MathUtils.clamp(
            (scrollProgress - DEER_SCROLL_ACTIVE_END) /
              (DEER_SCROLL_FADE_END - DEER_SCROLL_ACTIVE_END),
            0,
            1
          );

    deerPath.getTangentAt(pathT, tanTmp);
    const idleYaw = pathT < 0.03 ? -0.68 : Math.atan2(tanTmp.x, tanTmp.z);
    placeAt(pathT, idleYaw, 0.35, 0.35, 0, fade);
  };

  const update = (elapsed, scrollProgress = 0, reducedMotion = false) => {
    if (reducedMotion) {
      setStaticPose(scrollProgress);
      return;
    }

    const dt = Math.min(0.05, Math.max(0.001, elapsed - lastElapsed));
    lastElapsed = elapsed;

    const targetPathT = THREE.MathUtils.clamp(
      scrollProgress / DEER_SCROLL_ACTIVE_END,
      0,
      1
    );
    const followEase = 1 - Math.exp(-dt * 5.0);
    smoothedPathT += (targetPathT - smoothedPathT) * followEase;

    const fadeProgress =
      scrollProgress <= DEER_SCROLL_ACTIVE_END
        ? 0
        : THREE.MathUtils.clamp(
            (scrollProgress - DEER_SCROLL_ACTIVE_END) /
              (DEER_SCROLL_FADE_END - DEER_SCROLL_ACTIVE_END),
            0,
            1
          );
    const alpha = 1 - fadeProgress;

    if (alpha <= 0.01) {
      setOpacity(0);
      return;
    }

    deerPath.getPointAt(smoothedPathT, posTmp);
    const dx = posTmp.x - prevPos.x;
    const dz = posTmp.z - prevPos.z;
    const frameDist = Math.hypot(dx, dz);
    prevPos.copy(posTmp);

    const instantSpeed = frameDist / dt;
    const targetSpeedNorm = THREE.MathUtils.clamp(instantSpeed * 0.52, 0, 1);
    smoothedSpeed += (targetSpeedNorm - smoothedSpeed) * 0.14;

    if (frameDist > 0.0008) {
      const moveYaw = Math.atan2(dx, dz);
      currentYaw = lerpAngle(currentYaw, moveYaw, 0.12);
    } else if (smoothedPathT < 0.03) {
      // Return gently to picturesque clearing pose at page top
      currentYaw = lerpAngle(currentYaw, -0.68, 0.04);
    } else {
      deerPath.getTangentAt(smoothedPathT, tanTmp);
      currentYaw = lerpAngle(currentYaw, Math.atan2(tanTmp.x, tanTmp.z), 0.04);
    }

    stridePhase += dt * (2.6 + smoothedSpeed * 8.2);
    placeAt(smoothedPathT, currentYaw, stridePhase, smoothedSpeed, elapsed, alpha);
  };

  setStaticPose(0);
  return { update, setStaticPose };
}
