import { useEffect, useRef } from "react";
import { advanceBlipDustParticle } from "@/utils/funcs/blip/advanceBlipDustParticle";
import {
  createBlipDustParticles,
  type BlipDustParticle,
  type BlipRect,
} from "@/utils/funcs/blip/createBlipDustParticles";

interface ExameBlipOverlayProps {
  active: boolean;
  rects: BlipRect[];
  onComplete: () => void;
}

export function ExameBlipOverlay({
  active,
  rects,
  onComplete,
}: ExameBlipOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (!active || typeof window === "undefined") {
      return;
    }

    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d");

    if (!context) {
      return;
    }

    const updateCanvasSize = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * pixelRatio);
      canvas.height = Math.floor(window.innerHeight * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    updateCanvasSize();
    window.addEventListener("resize", updateCanvasSize);

    let particles: BlipDustParticle[] = createBlipDustParticles(rects);

    if (particles.length === 0) {
      window.removeEventListener("resize", updateCanvasSize);
      onCompleteRef.current();
      return;
    }

    let animationFrameId = 0;
    let lastTimestamp = window.performance.now();

    const renderFrame = (timestamp: number) => {
      const deltaMs = Math.min(48, Math.max(8, timestamp - lastTimestamp));
      lastTimestamp = timestamp;

      context.clearRect(0, 0, window.innerWidth, window.innerHeight);

      const nextParticles: BlipDustParticle[] = [];

      for (const particle of particles) {
        const updated = advanceBlipDustParticle(particle, deltaMs);
        const isFinished =
          updated.elapsedMs >= updated.delayMs + updated.lifeMs;

        if (isFinished) {
          continue;
        }

        if (updated.opacity > 0.01) {
          context.save();
          context.globalAlpha = updated.opacity;
          context.translate(updated.x, updated.y);
          context.rotate(updated.rotation);
          context.fillStyle = updated.color;
          context.fillRect(
            -updated.size / 2,
            -updated.size / 2,
            updated.size,
            updated.size * 0.8,
          );
          context.restore();
        }

        nextParticles.push(updated);
      }

      particles = nextParticles;

      if (particles.length > 0) {
        animationFrameId = window.requestAnimationFrame(renderFrame);
        return;
      }

      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      onCompleteRef.current();
    };

    animationFrameId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.removeEventListener("resize", updateCanvasSize);
      window.cancelAnimationFrame(animationFrameId);
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };
  }, [active, rects]);

  if (!active) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
