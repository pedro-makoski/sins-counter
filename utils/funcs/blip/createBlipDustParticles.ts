export interface BlipRect {
  left: number;
  top: number;
  width: number;
  height: number;
  delayMs: number;
}

export interface BlipDustParticle {
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  driftPhase: number;
  driftSpeed: number;
  driftAmplitude: number;
  size: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  maxOpacity: number;
  delayMs: number;
  elapsedMs: number;
  lifeMs: number;
}

const BLIP_DUST_COLORS: readonly string[] = [
  "#71717a",
  "#52525b",
  "#a1a1aa",
  "#d4d4d8",
  "#3f3f46",
  "#a8a29e",
  "#78716c",
  "#d6d3d1",
];

const MAX_TOTAL_PARTICLES = 900;
const PARTICLES_PER_CARD = 150;

function createSingleDustParticle(rect: BlipRect): BlipDustParticle {
  const normalizedX = Math.random();
  const normalizedY = Math.random();
  const originX = rect.left + normalizedX * rect.width;
  const originY = rect.top + normalizedY * rect.height;
  const sweepDelayMs = (1 - normalizedX) * 320 + Math.random() * 140;
  const colorIndex = Math.floor(Math.random() * BLIP_DUST_COLORS.length);

  return {
    x: originX,
    y: originY,
    velocityX: 0.45 + Math.random() * 1.45,
    velocityY: -(0.35 + Math.random() * 1.1),
    driftPhase: Math.random() * Math.PI * 2,
    driftSpeed: 0.004 + Math.random() * 0.006,
    driftAmplitude: 0.25 + Math.random() * 0.55,
    size: 1.6 + Math.random() * 3.2,
    color: BLIP_DUST_COLORS[colorIndex],
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.14,
    opacity: 0,
    maxOpacity: 0.65 + Math.random() * 0.35,
    delayMs: rect.delayMs + sweepDelayMs,
    elapsedMs: 0,
    lifeMs: 650 + Math.random() * 480,
  };
}

export function createBlipDustParticles(rects: BlipRect[]): BlipDustParticle[] {
  if (rects.length === 0) {
    return [];
  }

  const countPerCard = Math.max(
    45,
    Math.min(
      PARTICLES_PER_CARD,
      Math.floor(MAX_TOTAL_PARTICLES / rects.length),
    ),
  );
  const particles: BlipDustParticle[] = [];

  for (const rect of rects) {
    for (let index = 0; index < countPerCard; index += 1) {
      particles.push(createSingleDustParticle(rect));
    }
  }

  return particles;
}
