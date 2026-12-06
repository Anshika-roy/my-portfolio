import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './FireflyCanvas.css';

const MOBILE_BREAKPOINT = 768;
const MAX_TRAIL_PARTICLES = 44;
const MAX_RIPPLES = 10;

// Midnight Botanical Garden golden firefly & moonlight tones
const FIREFLY_COLORS = [
  '235, 207, 131', // Firefly gold (#EBCF83)
  '246, 214, 126', // Warm amber gold
  '234, 229, 216', // Soft moonlight (#EAE5D8)
];

const TRAIL_COLORS = [
  '235, 207, 131', // Firefly gold (#EBCF83)
  '234, 229, 216', // Soft moonlight (#EAE5D8)
];

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function getTargetFireflyCount(width, desktopCount, mobileCount) {
  return width < MOBILE_BREAKPOINT ? mobileCount : desktopCount;
}

function createAmbientFirefly(width, height, index) {
  const isBrightDrifter = index % 7 === 0;
  const isTinyMote = !isBrightDrifter && index % 4 === 0;

  return {
    x: Math.random() * width,
    y: Math.random() * height,
    baseVx: isBrightDrifter
      ? randomBetween(0.28, 0.5) * (Math.random() > 0.5 ? 1 : -1)
      : randomBetween(-0.18, 0.18),
    baseVy: isBrightDrifter
      ? randomBetween(-0.14, 0.08)
      : randomBetween(-0.16, 0.11),
    wanderPhase: randomBetween(0, Math.PI * 2),
    wanderSpeed: randomBetween(0.01, 0.025),
    radius: isBrightDrifter
      ? randomBetween(2.8, 4.1)
      : isTinyMote
        ? randomBetween(0.95, 1.45)
        : randomBetween(1.6, 2.7),
    pulsePhase: randomBetween(0, Math.PI * 2),
    pulseSpeed: isBrightDrifter
      ? randomBetween(0.022, 0.036)
      : randomBetween(0.014, 0.032),
    isBright: isBrightDrifter,
    isMote: isTinyMote,
    color: isBrightDrifter
      ? FIREFLY_COLORS[0]
      : isTinyMote
        ? FIREFLY_COLORS[2]
        : FIREFLY_COLORS[Math.floor(Math.random() * FIREFLY_COLORS.length)],
  };
}

function createTrailParticle(x, y) {
  return {
    x: x + randomBetween(-6, 6),
    y: y + randomBetween(-6, 6),
    vx: randomBetween(-0.36, 0.36),
    vy: randomBetween(-0.66, -0.14),
    radius: randomBetween(1.4, 2.8),
    life: 1,
    decay: randomBetween(0.018, 0.03),
    color: TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)],
  };
}

function createClickRipple(x, y) {
  return {
    x,
    y,
    radius: 5,
    maxRadius: randomBetween(34, 48),
    life: 1,
    color: FIREFLY_COLORS[Math.floor(Math.random() * FIREFLY_COLORS.length)],
  };
}

function drawGlowParticle(ctx, x, y, radius, colorRgb, alpha, hasBrightCore = false) {
  if (alpha <= 0.01) return;

  const haloRadius = radius * (hasBrightCore ? 6.0 : 4.6);
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, haloRadius);
  gradient.addColorStop(0, `rgba(${colorRgb}, ${Math.min(1, alpha)})`);
  gradient.addColorStop(0.28, `rgba(${colorRgb}, ${alpha * 0.58})`);
  gradient.addColorStop(0.66, `rgba(${colorRgb}, ${alpha * 0.18})`);
  gradient.addColorStop(1, `rgba(${colorRgb}, 0)`);

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, haloRadius, 0, Math.PI * 2);
  ctx.fill();

  if (hasBrightCore) {
    ctx.fillStyle = `rgba(255, 249, 224, ${Math.min(1, alpha * 0.95)})`;
    ctx.beginPath();
    ctx.arc(x, y, radius * 0.56, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawCursorLight(ctx, x, y, intensity) {
  if (intensity <= 0.01) return;

  const lightRadius = 190;
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, lightRadius);
  gradient.addColorStop(0, `rgba(235, 207, 131, ${0.22 * intensity})`);
  gradient.addColorStop(0.32, `rgba(235, 207, 131, ${0.1 * intensity})`);
  gradient.addColorStop(0.7, `rgba(135, 159, 140, ${0.035 * intensity})`);
  gradient.addColorStop(1, 'rgba(235, 207, 131, 0)');

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, lightRadius, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * Reusable HTML5 Canvas layer rendering:
 * 1. Varied golden forest fireflies with natural blinking & brighter cross-screen drifters
 * 2. Subtle floating moonlight dust motes
 * 3. Soft radial golden cursor light and fading particle trail
 */
export function FireflyCanvas({
  desktopCount = 52,
  mobileCount = 22,
  enableCursorLight = true,
  enableTrail = true,
}) {
  const canvasRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrameId = null;

    const fireflies = Array.from(
      { length: getTargetFireflyCount(width, desktopCount, mobileCount) },
      (_, index) => createAmbientFirefly(width, height, index)
    );
    const trail = [];
    const ripples = [];

    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    const pointer = {
      targetX: width * 0.5,
      targetY: height * 0.4,
      x: width * 0.5,
      y: height * 0.4,
      active: false,
      glowIntensity: 0,
      lastSpawnTime: 0,
    };

    const syncFireflyCount = () => {
      const targetCount = getTargetFireflyCount(width, desktopCount, mobileCount);
      while (fireflies.length < targetCount) {
        fireflies.push(createAmbientFirefly(width, height, fireflies.length));
      }
      if (fireflies.length > targetCount) {
        fireflies.length = targetCount;
      }
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      syncFireflyCount();
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    if (prefersReducedMotion) {
      ctx.clearRect(0, 0, width, height);
      for (const fly of fireflies) {
        drawGlowParticle(
          ctx,
          fly.x,
          fly.y,
          fly.radius,
          fly.color,
          fly.isBright ? 0.72 : fly.isMote ? 0.3 : 0.48,
          fly.isBright
        );
      }
      return () => {
        window.removeEventListener('resize', resizeCanvas);
      };
    }

    const handlePointerMove = (event) => {
      if (!hasFinePointer) return;

      pointer.targetX = event.clientX;
      pointer.targetY = event.clientY;
      pointer.active = true;

      if (!enableTrail) return;

      const now = performance.now();
      if (now - pointer.lastSpawnTime > 26) {
        trail.push(createTrailParticle(event.clientX, event.clientY));
        if (trail.length > MAX_TRAIL_PARTICLES) {
          trail.shift();
        }
        pointer.lastSpawnTime = now;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handlePointerDown = (event) => {
      ripples.push(createClickRipple(event.clientX, event.clientY));
      if (ripples.length > MAX_RIPPLES) {
        ripples.shift();
      }
      for (let i = 0; i < 6; i += 1) {
        const spark = createTrailParticle(event.clientX, event.clientY);
        const angle = (Math.PI * 2 * i) / 6 + randomBetween(-0.25, 0.25);
        spark.vx = Math.cos(angle) * randomBetween(0.45, 1.15);
        spark.vy = Math.sin(angle) * randomBetween(0.45, 1.15) - 0.25;
        trail.push(spark);
      }
      while (trail.length > MAX_TRAIL_PARTICLES + 18) {
        trail.shift();
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      pointer.x += (pointer.targetX - pointer.x) * 0.14;
      pointer.y += (pointer.targetY - pointer.y) * 0.14;
      pointer.glowIntensity +=
        ((pointer.active ? 1 : 0) - pointer.glowIntensity) * 0.08;

      if (hasFinePointer && enableCursorLight) {
        drawCursorLight(ctx, pointer.x, pointer.y, pointer.glowIntensity);
      }

      for (const fly of fireflies) {
        fly.wanderPhase += fly.wanderSpeed;
        fly.pulsePhase += fly.pulseSpeed;

        fly.x += fly.baseVx + Math.cos(fly.wanderPhase) * (fly.isBright ? 0.25 : 0.15);
        fly.y += fly.baseVy + Math.sin(fly.wanderPhase * 0.85) * 0.14;

        if (fly.x < -24) fly.x = width + 24;
        if (fly.x > width + 24) fly.x = -24;
        if (fly.y < -24) fly.y = height + 24;
        if (fly.y > height + 24) fly.y = -24;

        const wave = (Math.sin(fly.pulsePhase) + 1) * 0.5;
        const blink = wave * wave;
        const alpha = fly.isBright
          ? 0.26 + blink * 0.72
          : fly.isMote
            ? 0.12 + blink * 0.34
            : 0.15 + blink * 0.65;

        drawGlowParticle(
          ctx,
          fly.x,
          fly.y,
          fly.radius * (0.85 + blink * 0.28),
          fly.color,
          alpha,
          fly.isBright
        );
      }

      for (let i = trail.length - 1; i >= 0; i -= 1) {
        const spark = trail[i];
        spark.x += spark.vx;
        spark.y += spark.vy;
        spark.life -= spark.decay;

        if (spark.life <= 0) {
          trail.splice(i, 1);
          continue;
        }

        const smoothFade = spark.life * spark.life;
        drawGlowParticle(
          ctx,
          spark.x,
          spark.y,
          spark.radius * (0.45 + spark.life * 0.55),
          spark.color,
          smoothFade * 0.8,
          true
        );
      }

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const ripple = ripples[i];
        ripple.life -= 0.026;
        ripple.radius += (ripple.maxRadius - ripple.radius) * 0.1;

        if (ripple.life <= 0) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.strokeStyle = `rgba(${ripple.color}, ${(ripple.life * ripple.life * 0.52).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      animationFrameId = window.requestAnimationFrame(renderFrame);
    };

    animationFrameId = window.requestAnimationFrame(renderFrame);

    return () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [prefersReducedMotion, desktopCount, mobileCount, enableCursorLight, enableTrail]);

  return <canvas ref={canvasRef} className="firefly-canvas" aria-hidden="true" />;
}
