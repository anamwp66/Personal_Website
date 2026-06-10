import React, { useEffect, useRef } from "react";

type PixelTrailProps = {
  pixelSize?: number;
  fadeDuration?: number;
  delay?: number;
  pixelClassName?: string;
};

export const PixelTrail: React.FC<PixelTrailProps> = ({
  pixelSize = 32,
  fadeDuration = 0,
  delay = 500,
  pixelClassName = "bg-white",
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activePixelsRef = useRef<Map<string, { col: number; row: number; t: number }>>(new Map());

  // Determine standard color based on tailwind bg classes, default to pure white.
  // We can support red color, white color, or others nicely.
  let fillStyle = "rgba(255, 255, 255, 1)";
  if (pixelClassName.includes("[#FF2222]") || pixelClassName.includes("red")) {
    fillStyle = "rgba(255, 34, 34, 1)";
  } else if (pixelClassName.includes("white")) {
    fillStyle = "rgba(255, 255, 255, 1)";
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      // Ensure mouse is inside the container
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (x < 0 || x > rect.width || y < 0 || y > rect.height) return;

      const col = Math.floor(x / pixelSize);
      const row = Math.floor(y / pixelSize);
      const key = `${col}-${row}`;

      activePixelsRef.current.set(key, { col, row, t: performance.now() });
    };

    // Look for the closest ancestor that is actually interactive (doesn't have pointer-events-none)
    let container: HTMLElement | null = canvas.parentElement;
    while (container && container.classList.contains("pointer-events-none")) {
      container = container.parentElement;
    }

    if (container) {
      container.addEventListener("pointermove", onPointerMove);
      // Also capture initial/touch moves
      container.addEventListener("pointerdown", onPointerMove);
    }

    const render = (now: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const activePixels = activePixelsRef.current;
      for (const [key, item] of activePixels.entries()) {
        const elapsed = now - item.t;
        let opacity = 1;

        // delay sets how long before transparency begins
        // fadeDuration is how quickly we fade out to 0 opacity
        const effectiveFadeDuration = fadeDuration || 600;

        if (elapsed > delay) {
          const fadeProgress = (elapsed - delay) / effectiveFadeDuration;
          opacity = 1 - fadeProgress;
        }

        if (opacity <= 0) {
          activePixels.delete(key);
        } else {
          // Replace alpha value
          const alphaColor = fillStyle.replace("1)", `${opacity * 0.45})`);
          ctx.fillStyle = alphaColor;
          
          const x = item.col * pixelSize;
          const y = item.row * pixelSize;
          
          // Render pixel square
          ctx.fillRect(x + 1, y + 1, pixelSize - 2, pixelSize - 2);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      if (container) {
        container.removeEventListener("pointermove", onPointerMove);
        container.removeEventListener("pointerdown", onPointerMove);
      }
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, [pixelSize, fadeDuration, delay, fillStyle]);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full block pointer-events-none z-0" 
    />
  );
};
