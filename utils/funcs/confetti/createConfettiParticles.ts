export interface ConfettiParticle {
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  size: number;
  aspectRatio: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  drag: number;
  gravity: number;
}

const CONFETTI_COLORS: readonly string[] = [
  "#f59e0b",
  "#10b981",
  "#3b82f6",
  "#ec4899",
  "#8b5cf6",
  "#ef4444",
  "#14b8a6",
  "#eab308",
];

function createSingleParticle(
  originX: number,
  originY: number,
  angle: number,
  speed: number,
): ConfettiParticle {
  const colorIndex = Math.floor(Math.random() * CONFETTI_COLORS.length);

  return {
    x: originX,
    y: originY,
    velocityX: Math.cos(angle) * speed,
    velocityY: Math.sin(angle) * speed,
    size: 6 + Math.random() * 6,
    aspectRatio: 0.45 + Math.random() * 0.55,
    color: CONFETTI_COLORS[colorIndex],
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.24,
    opacity: 1,
    drag: 0.985,
    gravity: 0.22 + Math.random() * 0.08,
  };
}

export function createConfettiParticles(
  viewportWidth: number,
  viewportHeight: number,
  totalCount = 140,
): ConfettiParticle[] {
  const particles: ConfettiParticle[] = [];
  const halfCount = Math.floor(totalCount / 2);

  for (let index = 0; index < halfCount; index += 1) {
    const leftAngle = -Math.PI * 0.42 + (Math.random() - 0.5) * 0.7;
    const leftSpeed = 10 + Math.random() * 14;
    particles.push(
      createSingleParticle(
        viewportWidth * 0.15,
        viewportHeight * 0.78,
        leftAngle,
        leftSpeed,
      ),
    );
  }

  for (let index = halfCount; index < totalCount; index += 1) {
    const rightAngle = -Math.PI * 0.58 + (Math.random() - 0.5) * 0.7;
    const rightSpeed = 10 + Math.random() * 14;
    particles.push(
      createSingleParticle(
        viewportWidth * 0.85,
        viewportHeight * 0.78,
        rightAngle,
        rightSpeed,
      ),
    );
  }

  return particles;
}
