import { useEffect, useRef } from "react";
import { advanceConfettiParticle } from "@/utils/funcs/confetti/advanceConfettiParticle";
import {
  createConfettiParticles,
  type ConfettiParticle,
} from "@/utils/funcs/confetti/createConfettiParticles";

interface ConfettiOverlayProps {
  active: boolean;
}

export function ConfettiOverlay({ active }: ConfettiOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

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
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    updateCanvasSize();
    window.addEventListener("resize", updateCanvasSize);

    let particles: ConfettiParticle[] = createConfettiParticles(
      canvas.width,
      canvas.height,
    );
    let animationFrameId = 0;

    const renderFrame = () => {
      context.clearRect(0, 0, canvas.width, canvas.height);

      const nextParticles: ConfettiParticle[] = [];

      for (const particle of particles) {
        const updated = advanceConfettiParticle(particle);

        if (updated.opacity <= 0.01 || updated.y > canvas.height + 40) {
          continue;
        }

        context.save();
        context.globalAlpha = updated.opacity;
        context.translate(updated.x, updated.y);
        context.rotate(updated.rotation);
        context.fillStyle = updated.color;
        context.fillRect(
          -updated.size / 2,
          -(updated.size * updated.aspectRatio) / 2,
          updated.size,
          updated.size * updated.aspectRatio,
        );
        context.restore();

        nextParticles.push(updated);
      }

      particles = nextParticles;

      if (particles.length > 0) {
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    animationFrameId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.removeEventListener("resize", updateCanvasSize);
      window.cancelAnimationFrame(animationFrameId);
      context.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [active]);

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
