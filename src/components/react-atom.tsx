"use client";

import { useEffect, useRef } from "react";

type Vec = [number, number, number];
type Rgb = number[];

const TAU = Math.PI * 2;
const SEGMENTS = 120;
const TILT = Math.asin(0.38); // flattens each ring to the React logo's proportions
const RINGS = [0, Math.PI / 3, -Math.PI / 3];
const ELECTRON_COLORS = [
  [255, 92, 122], // coral pink
  [255, 190, 40], // yellow
  [24, 184, 120], // green
];

/** Point at angle `a` on a ring, before the whole atom is rotated. */
function ringPoint(a: number, roll: number): Vec {
  const x = Math.cos(a);
  const y = Math.sin(a) * Math.sin(TILT);
  const z = Math.sin(a) * Math.cos(TILT);
  return [x * Math.cos(roll) - y * Math.sin(roll), x * Math.sin(roll) + y * Math.cos(roll), z];
}

function rotate([x, y, z]: Vec, rx: number, ry: number): Vec {
  const x1 = x * Math.cos(ry) + z * Math.sin(ry);
  const z1 = z * Math.cos(ry) - x * Math.sin(ry);
  return [x1, y * Math.cos(rx) - z1 * Math.sin(rx), y * Math.sin(rx) + z1 * Math.cos(rx)];
}

const parseRgb = (color: string): Rgb => (color.match(/[\d.]+/g) ?? ["0", "0", "0"]).slice(0, 3).map(Number);
const mix = (from: Rgb, to: Rgb, t: number) => `rgb(${from.map((v, i) => Math.round(v + (to[i] - v) * t)).join(",")})`;

/** A 3D React logo on a canvas. Drag to spin it; it springs back to the logo when released. */
export function ReactAtom() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;
    let time = 0;
    let rx = 0;
    let ry = 0;
    let vx = 0;
    let vy = 0;
    let drag: { id: number; x: number; y: number } | null = null;

    const draw = () => {
      const size = canvas.clientWidth;
      const dpr = Math.min(devicePixelRatio, 2);
      const pixels = Math.round(size * dpr);
      if (canvas.width !== pixels) canvas.width = canvas.height = pixels;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      const accent = parseRgb(getComputedStyle(canvas).color);
      const bg = parseRgb(getComputedStyle(canvas).backgroundColor);
      const radius = size * 0.4;
      const project = (v: Vec) => {
        const [x, y, z] = rotate(v, rx, ry);
        const scale = 3.6 / (3.6 - z);
        return { x: size / 2 + x * radius * scale, y: size / 2 + y * radius * scale, z, scale };
      };

      type Point = ReturnType<typeof project>;
      const ball = (p: Point, r: number, color: Rgb) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * p.scale + size * 0.01, 0, TAU);
        ctx.fillStyle = mix(bg, accent, 0);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * p.scale, 0, TAU);
        ctx.fillStyle = mix(bg, color, 0.65 + 0.35 * Math.min(1, p.z + 1));
        ctx.fill();
      };
      const line = (a: Point, b: Point, width: number, color: string) => {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.lineWidth = width;
        ctx.strokeStyle = color;
        ctx.stroke();
      };

      // Segments overlap their neighbours a little so no seams show.
      const segments = RINGS.flatMap((roll) =>
        Array.from({ length: SEGMENTS }, (_, i) => {
          const a = project(ringPoint(((i - 0.5) / SEGMENTS) * TAU, roll));
          const b = project(ringPoint(((i + 1.5) / SEGMENTS) * TAU, roll));
          return { a, b, z: (a.z + b.z) / 2, width: size * 0.021 * a.scale };
        }),
      ).sort((m, n) => m.z - n.z);
      const electrons = RINGS.map((roll, i) => ({
        ...project(ringPoint(0.7 + i * 2.1 + time * (1.1 + i * 0.15), roll)),
        color: ELECTRON_COLORS[i],
      }));
      const paintRings = (part: typeof segments) =>
        part.forEach(({ a, b, z, width }) => line(a, b, width, mix(bg, accent, 0.3 + 0.7 * Math.min(1, (z + 1) / 2))));

      // Back half, nucleus, then the front half with a thin gap cut around it so it reads as in front.
      const front = segments.filter((seg) => seg.z >= 0);
      paintRings(segments.filter((seg) => seg.z < 0));
      electrons.filter((e) => e.z < -0.25).forEach((e) => ball(e, size * 0.032, e.color));
      ball(project([0, 0, 0]), size * 0.075, accent);
      front.forEach(({ a, b, z, width }) => line(a, b, width + size * 0.02 * Math.min(1, z * 3), mix(bg, accent, 0)));
      // The gap can clip the back rings where the halves join, so repaint just that edge.
      paintRings(segments.filter((seg) => seg.z >= -0.06));
      electrons.filter((e) => e.z >= -0.25).forEach((e) => ball(e, size * 0.032, e.color));
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.032);
      last = now;
      if (!reduced.matches) time += dt;
      if (!drag) {
        // Damped spring toward a gentle sway around the front-facing logo.
        const targetX = Math.sin(time * 0.7) * 0.16;
        const targetY = Math.sin(time * 0.55) * 0.4;
        vx += ((targetX - rx) * 9 - vx * 2.4) * dt;
        vy += ((targetY - ry) * 9 - vy * 2.4) * dt;
        rx += vx * dt;
        ry += vy * dt;
      }
      draw();
      frame = requestAnimationFrame(tick);
    };

    const onDown = (e: PointerEvent) => {
      if (drag || e.button !== 0) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
      vx = vy = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerId !== drag?.id) return;
      const dx = (e.clientX - drag.x) * 0.01;
      const dy = (drag.y - e.clientY) * 0.01;
      ry += dx;
      rx += dy;
      vy = Math.max(-14, Math.min(14, dx * 60));
      vx = Math.max(-14, Math.min(14, dy * 60));
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
    };
    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== drag?.id) return;
      drag = null;
      if (reduced.matches) vx = vy = 0;
    };

    // Only animate while the atom is on screen.
    const observer = new IntersectionObserver((entries) => {
      cancelAnimationFrame(frame);
      if (entries[entries.length - 1].isIntersecting) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });

    draw();
    observer.observe(canvas);
    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <div aria-hidden className="mx-auto w-full max-w-72 select-none lg:max-w-[460px]">
      <canvas ref={ref} className="block aspect-square w-full cursor-grab touch-pan-y bg-tint-blue text-accent active:cursor-grabbing" />
      <p className="text-center text-sm text-muted">Go on, spin it.</p>
    </div>
  );
}
