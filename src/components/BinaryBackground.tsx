import { useEffect, useRef } from "react";
import { useTheme } from "../hooks/useTheme";

interface BitCell {
  value: "0" | "1";
  pulse: number; // 0 = resting, >0 = subtle Steel Blue highlight fade
}

export function BinaryBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cellSpacing = 34;
    const fontSize = 11;

    let cols = 0;
    let rows = 0;
    let grid: BitCell[] = [];
    let rafId = 0;
    let lastFlipTime = 0;

    const baseColor = theme === "dark" ? "142, 157, 181" : "71, 85, 105";
    const accentColor = theme === "dark" ? "96, 165, 250" : "29, 78, 216";
    const baseAlpha = theme === "dark" ? 0.065 : 0.055;
    const pulseBoost = theme === "dark" ? 0.24 : 0.18;

    const initGrid = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / cellSpacing) + 1;
      rows = Math.ceil(height / cellSpacing) + 1;

      grid = Array.from({ length: cols * rows }, () => ({
        value: Math.random() > 0.5 ? "1" : "0",
        pulse: Math.random() > 0.97 ? 0.7 : 0,
      }));
    };

    const draw = (timestamp: number) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);

      // Flip a few scattered bits calmly every ~550ms
      if (!prefersReducedMotion && timestamp - lastFlipTime > 550) {
        lastFlipTime = timestamp;
        const flipCount = Math.max(3, Math.floor(grid.length * 0.004));
        for (let i = 0; i < flipCount; i++) {
          const idx = Math.floor(Math.random() * grid.length);
          const cell = grid[idx];
          if (cell) {
            cell.value = cell.value === "0" ? "1" : "0";
            cell.pulse = 1;
          }
        }
      }

      ctx.font = `400 ${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cell = grid[r * cols + c];
          if (!cell) continue;

          if (cell.pulse > 0 && !prefersReducedMotion) {
            cell.pulse = Math.max(0, cell.pulse - 0.014);
          }

          const x = c * cellSpacing + cellSpacing * 0.5;
          const y = r * cellSpacing + cellSpacing * 0.5;

          if (cell.pulse > 0.02) {
            ctx.fillStyle = `rgba(${accentColor}, ${(baseAlpha + cell.pulse * pulseBoost).toFixed(3)})`;
          } else {
            ctx.fillStyle = `rgba(${baseColor}, ${baseAlpha})`;
          }

          ctx.fillText(cell.value, x, y);
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    initGrid();
    rafId = window.requestAnimationFrame(draw);

    const handleResize = () => {
      initGrid();
      if (prefersReducedMotion) {
        draw(0);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, [theme]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      {/* Subtle blueprint vignette so typography remains effortlessly legible */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 50% 0%, hsl(var(--primary) / 0.07), transparent 65%), radial-gradient(circle at 50% 50%, transparent 45%, hsl(var(--background) / 0.85) 100%)",
        }}
      />
    </div>
  );
}