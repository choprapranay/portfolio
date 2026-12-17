"use client";

import { useEffect, useRef } from "react";

export type Shape = "bat" | "tv" | "phone" | "guitar";

const W = 320;
const H = 200;
const STEP = 5; 
const TAU = Math.PI * 2;

function roundRect(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

function drawShape(c: CanvasRenderingContext2D, shape: Shape) {
  c.fillStyle = "#000";
  c.strokeStyle = "#000";
  c.lineCap = "round";
  if (shape === "bat") {
    c.save();
    c.translate(W / 2, H / 2);
    c.rotate(-0.5);
    c.beginPath();
    c.moveTo(-142, -5);
    c.lineTo(-60, -7);
    c.bezierCurveTo(-20, -8, 0, -19, 40, -20);
    c.lineTo(124, -20);
    c.arc(124, 0, 20, -Math.PI / 2, Math.PI / 2);
    c.lineTo(40, 20);
    c.bezierCurveTo(0, 19, -20, 8, -60, 7);
    c.lineTo(-142, 5);
    c.closePath();
    c.fill();
    c.beginPath();
    c.arc(-144, 0, 9, 0, TAU);
    c.fill();
    c.restore();
  } else if (shape === "tv") {
    roundRect(c, 40, 52, 240, 112, 16);
    c.fill();
    c.globalCompositeOperation = "destination-out";
    roundRect(c, 58, 70, 170, 76, 10);
    c.fill();
    for (const y of [92, 124]) {
      c.beginPath();
      c.arc(254, y, 8, 0, TAU);
      c.fill();
    }
    c.globalCompositeOperation = "source-over";
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(130, 52);
    c.lineTo(96, 14);
    c.moveTo(190, 52);
    c.lineTo(224, 14);
    c.stroke();
    c.fillRect(74, 164, 22, 12);
    c.fillRect(224, 164, 22, 12);
  } else if (shape === "guitar") {
    c.save();
    c.translate(W / 2 - 46, H / 2 + 20);
    c.rotate(-0.75);
    c.beginPath();
    c.arc(-20, 0, 40, 0, TAU);
    c.fill();
    c.beginPath();
    c.arc(32, 0, 29, 0, TAU);
    c.fill();
    c.fillRect(0, -17, 40, 34);
    c.fillRect(50, -6, 78, 12);
    roundRect(c, 124, -12, 30, 24, 5);
    c.fill();
    c.globalCompositeOperation = "destination-out";
    c.beginPath();
    c.arc(8, 0, 12, 0, TAU);
    c.fill();
    c.globalCompositeOperation = "source-over";
    c.restore();
  } else {
    roundRect(c, 102, 10, 116, 180, 20);
    c.fill();
    c.globalCompositeOperation = "destination-out";
    roundRect(c, 112, 34, 96, 132, 8);
    c.fill();
    c.globalCompositeOperation = "source-over";
    roundRect(c, 122, 48, 52, 16, 8);
    c.fill();
    roundRect(c, 146, 72, 52, 16, 8);
    c.fill();
    roundRect(c, 122, 96, 40, 16, 8);
    c.fill();
    roundRect(c, 148, 154, 24, 4, 2);
    c.fill();
  }
}

function samplePoints(shape: Shape) {
  const off = document.createElement("canvas");
  off.width = W;
  off.height = H;
  const c = off.getContext("2d");
  if (!c) return [];
  drawShape(c, shape);
  const data = c.getImageData(0, 0, W, H).data;
  const pts: { x: number; y: number }[] = [];
  let row = 0;
  for (let y = STEP / 2; y < H; y += STEP, row++) {
    for (let x = STEP / 2 + (row % 2 ? STEP / 2 : 0); x < W; x += STEP) {
      if (data[(Math.floor(y) * W + Math.floor(x)) * 4 + 3] > 128) {
        pts.push({ x: x + (Math.random() - 0.5) * 1.6, y: y + (Math.random() - 0.5) * 1.6 });
      }
    }
  }
  return pts;
}

export default function NanoSwarm({
  shape,
  label,
  hot,
}: {
  shape: Shape;
  label: string;
  /** Set true while the row is hovered or focused; the swarm also assembles on its own as it scrolls past. */
  hot: React.RefObject<boolean>;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cs = getComputedStyle(canvas);
    const colors = [cs.getPropertyValue("--maroon").trim() || "#800020", cs.getPropertyValue("--accent").trim() || "#ff6f9a"];

    const pts = samplePoints(shape);
    const n = pts.length;
    // The shape's own bounds, so any shape fills its box (a tall phone as well as a wide TV).
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const q of pts) {
      minX = Math.min(minX, q.x);
      maxX = Math.max(maxX, q.x);
      minY = Math.min(minY, q.y);
      maxY = Math.max(maxY, q.y);
    }
    const bw = Math.max(1, maxX - minX);
    const bh = Math.max(1, maxY - minY);
    const px = new Float32Array(n);
    const py = new Float32Array(n);
    const vx = new Float32Array(n);
    const vy = new Float32Array(n);
    // Per-dot randomness: where it floats, how it drifts, how stiff and late it is, its colour and size.
    const su = new Float32Array(n);
    const sv = new Float32Array(n);
    const speed = new Float32Array(n);
    const phase = new Float32Array(n);
    const stiff = new Float32Array(n);
    const lag = new Float32Array(n);
    const size = new Float32Array(n);
    const group = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      su[i] = Math.min(0.96, Math.max(0.04, 0.5 + (Math.random() + Math.random() + Math.random() - 1.5) * 0.48));
      sv[i] = Math.min(0.96, Math.max(0.04, 0.5 + (Math.random() + Math.random() + Math.random() - 1.5) * 0.48));
      speed[i] = 0.6 + Math.random() * 0.9;
      phase[i] = Math.random() * TAU;
      stiff[i] = 0.045 + Math.random() * 0.03;
      lag[i] = (pts[i].x / W) * 260 + Math.random() * 140; // assembles in a sweep, left to right
      size[i] = 0.85 + Math.random() * 0.3;
      group[i] = Math.random() < 0.22 ? 1 : 0;
    }

    let w = 0;
    let h = 0;
    let dpr = 1;
    let scale = 1;
    let ox = 0;
    let oy = 0;
    let placed = false;

    const home = (i: number, assembled: boolean, t: number) =>
      assembled
        ? [ox + pts[i].x * scale, oy + pts[i].y * scale]
        : [su[i] * w + Math.sin(t * 0.0006 * speed[i] + phase[i]) * 16, sv[i] * h + Math.cos(t * 0.0005 * speed[i] + phase[i]) * 16];

    const paint = (alpha: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const r = Math.min(4.6, Math.max(1.6, STEP * scale * 0.34));
      ctx.globalAlpha = alpha;
      for (let g = 0; g < 2; g++) {
        ctx.fillStyle = colors[g];
        ctx.beginPath();
        for (let i = 0; i < n; i++) {
          if (group[i] !== g) continue;
          const rr = r * size[i];
          ctx.moveTo(px[i] + rr, py[i]);
          ctx.arc(px[i], py[i], rr, 0, TAU);
        }
        ctx.fill();
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      scale = Math.min((w * 0.82) / bw, (h * 0.82) / bh);
      ox = (w - bw * scale) / 2 - minX * scale;
      oy = (h - bh * scale) / 2 - minY * scale;
      if (!placed || reduced) {
        placed = true;
        for (let i = 0; i < n; i++) {
          const [x, y] = home(i, reduced, 0);
          px[i] = x;
          py[i] = y;
        }
      }
      if (reduced) paint(1);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    if (reduced) {
      return () => ro.disconnect(); // the finished object, no motion
    }

    // Pointer: the swarm parts around the cursor, then closes back up.
    const ptr = { x: 0, y: 0, on: false };
    const onMove = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      ptr.x = e.clientX - b.left;
      ptr.y = e.clientY - b.top;
      ptr.on = true;
    };
    const onLeave = () => {
      ptr.on = false;
    };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    let assembled = false;
    let changedAt = -1e9;
    let alpha = 0.55;
    let last = 0;
    let raf = 0;

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      const dt = last ? Math.min(2, (t - last) / 16.67) : 1;
      last = t;

      // Assemble while hovered/focused, or while this row is passing through the middle of the screen.
      const b = canvas.getBoundingClientRect();
      const mid = b.top + b.height / 2;
      const want = hot.current || (mid > innerHeight * 0.2 && mid < innerHeight * 0.8);
      if (want !== assembled) {
        assembled = want;
        changedAt = t;
      }
      alpha += ((assembled ? 1 : 0.55) - alpha) * 0.08 * dt;

      const damp = Math.pow(0.8, dt);
      for (let i = 0; i < n; i++) {
        // A dot still waiting out its lag keeps chasing where it was headed before the change.
        const useAssembled = t - changedAt < lag[i] ? !assembled : assembled;
        const [dx, dy] = home(i, useAssembled, t);
        vx[i] += (dx - px[i]) * stiff[i] * dt;
        vy[i] += (dy - py[i]) * stiff[i] * dt;
        if (ptr.on) {
          const ex = px[i] - ptr.x;
          const ey = py[i] - ptr.y;
          const d = Math.hypot(ex, ey);
          if (d < 64 && d > 0.01) {
            const f = (1 - d / 64) * 1.6 * dt;
            vx[i] += (ex / d) * f;
            vy[i] += (ey / d) * f;
          }
        }
        vx[i] *= damp;
        vy[i] *= damp;
        px[i] += vx[i] * dt;
        py[i] += vy[i] * dt;
      }
      paint(alpha);
    };

    // Only run while the canvas is on screen.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!raf) {
          last = 0;
          raf = requestAnimationFrame(frame);
        }
      } else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(canvas);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [shape, hot]);

  return <canvas ref={ref} role="img" aria-label={label} className="h-full w-full" />;
}
