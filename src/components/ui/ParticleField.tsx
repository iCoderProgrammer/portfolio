"use client";

import { useEffect, useRef } from "react";

/**
 * Lightweight "constellation" background — floating particles linked by
 * distance-based lines, with a subtle mouse pull. Pure Canvas 2D (no deps),
 * DPR-aware, pauses when the tab is hidden, and respects reduced-motion.
 *
 * Rendered fixed behind all content (see layout). pointer-events-none so it
 * never blocks scrolling, clicks, or text selection.
 */
export function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvasEl = canvasRef.current;
    if (!canvasEl) return;
    const context = canvasEl.getContext("2d", { alpha: true });
    if (!context) return;
    // Non-null bindings so the render closures keep their narrowed types.
    const canvas: HTMLCanvasElement = canvasEl;
    const ctx: CanvasRenderingContext2D = context;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    // On phones/touch the per-frame full-screen repaint dominates the
    // throttled main thread — render one elegant static frame instead.
    const isMobile =
      window.matchMedia("(max-width: 767px)").matches ||
      window.matchMedia("(pointer: coarse)").matches;
    const staticOnly = reduceMotion || isMobile;

    // Brand palette (indigo / violet / cyan) used for particle glow.
    const colors = [
      [99, 102, 241],
      [168, 85, 247],
      [6, 182, 212],
    ] as const;

    type P = { x: number; y: number; vx: number; vy: number; r: number; c: number };
    let particles: P[] = [];
    let w = 0;
    let h = 0;
    let dpr = 1;
    const mouse = { x: -9999, y: -9999 };

    const LINK_DIST = 130; // px at which two particles connect
    const MOUSE_DIST = 150; // mouse influence radius

    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    // Particle count scales with viewport area, capped for perf.
    function targetCount() {
      const area = w * h;
      const base = Math.round(area / 18000);
      const cap = w < 640 ? 34 : w < 1024 ? 60 : 90;
      return Math.max(14, Math.min(cap, base));
    }

    function seed() {
      const n = targetCount();
      particles = Array.from({ length: n }, () => ({
        x: rand(0, w),
        y: rand(0, h),
        vx: rand(-0.25, 0.25),
        vy: rand(-0.25, 0.25),
        r: rand(1, 2.4),
        c: Math.floor(Math.random() * colors.length),
      }));
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    }

    function step() {
      for (const p of particles) {
        // Gentle mouse pull.
        const mdx = mouse.x - p.x;
        const mdy = mouse.y - p.y;
        const md2 = mdx * mdx + mdy * mdy;
        if (md2 < MOUSE_DIST * MOUSE_DIST) {
          const d = Math.sqrt(md2) || 1;
          const f = (1 - d / MOUSE_DIST) * 0.4;
          p.vx += (mdx / d) * f * 0.05;
          p.vy += (mdy / d) * f * 0.05;
        }

        p.x += p.vx;
        p.y += p.vy;

        // Soft speed clamp so the mouse pull never accelerates forever.
        p.vx *= 0.99;
        p.vy *= 0.99;

        // Bounce off edges to stay in frame.
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        p.x = Math.max(0, Math.min(w, p.x));
        p.y = Math.max(0, Math.min(h, p.y));
      }
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);

      // Links.
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > LINK_DIST * LINK_DIST) continue;
          const d = Math.sqrt(d2);
          const alpha = (1 - d / LINK_DIST) * 0.22;
          ctx.strokeStyle = `rgba(139, 128, 246, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Particles with a soft glow (two stacked fills — cheaper than shadowBlur).
      for (const p of particles) {
        const [r, g, bl] = colors[p.c];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${bl}, 0.08)`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${bl}, 0.9)`;
        ctx.fill();
      }
    }

    let raf = 0;
    let running = false;
    function loop() {
      step();
      draw();
      raf = requestAnimationFrame(loop);
    }
    function start() {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(loop);
    }
    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    // Pause when the tab is hidden — no wasted CPU/GPU.
    function onVisibility() {
      if (document.hidden) stop();
      else if (!staticOnly) start();
    }

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resize();
        if (staticOnly) draw(); // repaint the single frame at the new size
      }, 150);
    };

    resize();

    // Defer starting the animation loop until the main thread is idle, so it
    // never competes with hydration / LCP on first load.
    type IdleWin = Window & {
      requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
    };
    let idleId = 0;
    const startWhenIdle = () => {
      const w = window as IdleWin;
      if (w.requestIdleCallback) idleId = w.requestIdleCallback(start, { timeout: 800 });
      else idleId = window.setTimeout(start, 400);
    };

    if (staticOnly) {
      // Static single frame — elegant, zero per-frame cost.
      draw();
    } else {
      startWhenIdle();
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerleave", onLeave);
      document.addEventListener("visibilitychange", onVisibility);
    }
    window.addEventListener("resize", onResize);

    return () => {
      stop();
      window.clearTimeout(idleId);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-70 [mask-image:radial-gradient(120%_120%_at_50%_0%,#000_55%,transparent_100%)]"
    />
  );
}