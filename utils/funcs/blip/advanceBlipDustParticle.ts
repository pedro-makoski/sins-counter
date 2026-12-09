import type { BlipDustParticle } from "./createBlipDustParticles";

export function advanceBlipDustParticle(
  particle: BlipDustParticle,
  deltaMs: number,
): BlipDustParticle {
  const nextElapsedMs = particle.elapsedMs + deltaMs;

  if (nextElapsedMs < particle.delayMs) {
    return {
      ...particle,
      elapsedMs: nextElapsedMs,
      opacity: 0,
    };
  }

  const activeMs = nextElapsedMs - particle.delayMs;
  const progress = Math.min(1, activeMs / particle.lifeMs);
  const stepScale = deltaMs / 16.67;
  const breezeBoost = 1 + progress * 1.4;
  const nextDriftPhase = particle.driftPhase + particle.driftSpeed * deltaMs;
  const nextX =
    particle.x +
    particle.velocityX * breezeBoost * stepScale +
    Math.cos(nextDriftPhase) * particle.driftAmplitude * stepScale;
  const nextY =
    particle.y +
    particle.velocityY * breezeBoost * stepScale +
    Math.sin(nextDriftPhase) * particle.driftAmplitude * stepScale;
  const fadeInFactor = Math.min(1, progress / 0.12);
  const fadeOutFactor = Math.pow(1 - progress, 1.45);
  const nextOpacity = Math.max(
    0,
    particle.maxOpacity * fadeInFactor * fadeOutFactor,
  );

  return {
    ...particle,
    x: nextX,
    y: nextY,
    driftPhase: nextDriftPhase,
    rotation: particle.rotation + particle.rotationSpeed * stepScale,
    size: Math.max(0.5, particle.size * (1 - 0.006 * stepScale)),
    opacity: nextOpacity,
    elapsedMs: nextElapsedMs,
  };
}
