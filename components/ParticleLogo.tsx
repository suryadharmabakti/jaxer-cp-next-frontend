"use client";

import { useEffect, useRef } from "react";

type P = { x: number; y: number; hx: number; hy: number; vx: number; vy: number; c: string; r: number };

/**
 * Rebuilds /img/jaxer.png out of thousands of particles sampled from its own pixels.
 * Particles assemble on load, scatter away from the cursor, then spring back home.
 */
export default function ParticleLogo({ src = "/img/jaxer.png" }: { src?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let particles: P[] = [];
    let raf = 0;
    let w = 0;
    let h = 0;
    const mouse = { x: -9999, y: -9999 };
    const img = new Image();
    img.src = src;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = wrap.clientWidth;
      h = wrap.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Crop the PNG's empty margins: the mark sits roughly in its central square.
      const crop = { sx: img.width * 0.18, sy: 0, sw: img.width * 0.64, sh: img.height };
      const size = Math.min(w, h);
      const scale = size / Math.max(crop.sw, crop.sh);
      const dw = crop.sw * scale;
      const dh = crop.sh * scale;
      const ox = (w - dw) / 2;
      const oy = (h - dh) / 2;

      const off = document.createElement("canvas");
      off.width = Math.ceil(dw);
      off.height = Math.ceil(dh);
      const octx = off.getContext("2d", { willReadFrequently: true })!;
      octx.drawImage(img, crop.sx, crop.sy, crop.sw, crop.sh, 0, 0, dw, dh);
      const data = octx.getImageData(0, 0, off.width, off.height).data;

      const step = Math.max(4, Math.round(size / 95));
      const next: P[] = [];
      for (let y = 0; y < off.height; y += step) {
        for (let x = 0; x < off.width; x += step) {
          const i = (y * off.width + x) * 4;
          const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
          // keep only the blue mark: skip transparent and near-white pixels
          if (a < 120 || (r > 225 && g > 225 && b > 225) || b < r + 25) continue;
          const hx = ox + x;
          const hy = oy + y;
          next.push({
            hx, hy,
            x: reduced ? hx : Math.random() * w,
            y: reduced ? hy : Math.random() * h,
            vx: 0, vy: 0,
            c: `rgb(${r},${g},${b})`,
            r: step * 0.42,
          });
        }
      }
      particles = next;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        if (!reduced) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          const R = 90;
          if (d2 < R * R) {
            const d = Math.sqrt(d2) || 1;
            const f = (R - d) / R;
            p.vx += (dx / d) * f * 4.2;
            p.vy += (dy / d) * f * 4.2;
          }
          p.vx += (p.hx - p.x) * 0.045;
          p.vy += (p.hy - p.y) * 0.045;
          p.vx *= 0.82;
          p.vy *= 0.82;
          p.x += p.vx;
          p.y += p.vy;
        }
        ctx.fillStyle = p.c;
        ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };

    const ro = new ResizeObserver(() => {
      if (!img.complete) return;
      build();
      if (reduced) draw();
    });

    img.onload = () => {
      build();
      draw();
      ro.observe(wrap);
    };

    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [src]);

  return (
    <div ref={wrapRef} className="relative aspect-square w-full">
      <canvas ref={canvasRef} className="absolute inset-0 touch-none" role="img" aria-label="Jaxer logo made of particles" />
    </div>
  );
}
