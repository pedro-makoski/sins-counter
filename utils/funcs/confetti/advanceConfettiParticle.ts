import type { ConfettiParticle } from "./createConfettiParticles";

export function advanceConfettiParticle(
  particle: ConfettiParticle,
): ConfettiParticle {
  const nextVelocityX = particle.velocityX * particle.drag;
  const nextVelocityY = particle.velocityY * particle.drag + particle.gravity;

  return {
    ...particle,
    x: particle.x + nextVelocityX,
    y: particle.y + nextVelocityY,
    velocityX: nextVelocityX,
    velocityY: nextVelocityY,
    rotation: particle.rotation + particle.rotationSpeed,
    opacity: Math.max(0, particle.opacity - 0.006),
  };
}
