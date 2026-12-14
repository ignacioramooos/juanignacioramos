import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/components/ThemeProvider";
import type { TrajectoryPoint } from "./trajectory";

type Point = [number, number];

function paint(
  canvas: HTMLCanvasElement,
  data: TrajectoryPoint[],
  frame: number,
  yaw: number,
  dark: boolean,
  es: boolean,
) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.clientWidth,
    h = canvas.clientHeight,
    dpr = Math.min(2, devicePixelRatio);
  if (!w || !h) return;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const ink = dark ? "#d7e3f6" : "#263041";
  const amber = dark ? "#ffc089" : "#90492c";
  const blue = dark ? "#92bff5" : "#376591";
  const last = data[data.length - 1],
    apex = data.reduce((a, b) => (a.altitude > b.altitude ? a : b));
  const altitude = Math.max(370, apex.altitude);
  const dist = last.horizontalDistance;
  // Fit the horizontal and vertical axes independently so even short flights are legible.
  const theta = (yaw * Math.PI) / 180;
  const project = (x: number, y: number, z = 0): Point => [
    w * (0.5 + x * Math.cos(theta) - z * Math.sin(theta)),
    h * (0.765 - (0.58 * y) / altitude - 0.34 * (z * Math.cos(theta) + x * Math.sin(theta))),
  ];
  const pt = (p: TrajectoryPoint, y = p.altitude) => project((0.79 * p.horizontalDistance) / dist - 0.395, y);
  function line(points: Point[], color: string, alpha = 1, thickness = 1, dash: number[] = []) {
    ctx!.beginPath();
    ctx!.globalAlpha = alpha;
    ctx!.strokeStyle = color;
    ctx!.lineWidth = thickness;
    ctx!.setLineDash(dash);
    points.forEach(([x, y], i) => (i ? ctx!.lineTo(x, y) : ctx!.moveTo(x, y)));
    ctx!.stroke();
    ctx!.setLineDash([]);
    ctx!.globalAlpha = 1;
  }
  function label(text: string, [x, y]: Point, color: string, align: CanvasTextAlign = "center") {
    ctx!.font = (w < 490 ? "10" : "11") + "px ui-monospace,monospace";
    ctx!.fillStyle = color;
    ctx!.textAlign = align;
    ctx!.fillText(text, x, y);
  }
  function dot([x, y]: Point, r: number, color: string) {
    ctx!.fillStyle = color;
    ctx!.beginPath();
    ctx!.arc(x, y, r, 0, Math.PI * 2);
    ctx!.fill();
  }

  // A wire relief of imaginary terrain. Only the vertical scale is shared with the tower.
  for (let i = -18; i <= 18; i++) {
    const points: Point[] = [];
    for (let j = -60; j <= 60; j++) {
      const x = j * 0.01,
        z = i * 0.026;
      const bump =
        0.55 +
        0.22 * Math.cos(21 * x + 4 * z) +
        0.12 * Math.sin(55 * x - 11 * z) +
        0.06 * Math.sin(125 * x + z * 35) +
        0.03 * Math.sin(279 * x - z * 21);
      const elevation = Math.max(0, z - 0.08) * bump * 0.67;
      points.push(project(x, altitude * elevation, z));
    }
    line(points, blue, (i > 3 ? 0.27 : 0.14) * (1 - Math.abs(i) / 21), 0.85);
  }
  for (let i = -20; i <= 20; i++) line([project(i * 0.028, 0, -0.5), project(i * 0.028, 0, 0.08)], blue, 0.095);
  const base = pt(data[0], 0),
    end = pt(last, 0);
  line([base, end], ink, 0.42, 0.8);
  label("0 m", [base[0], base[1] + 20], ink);
  label(Math.round(dist) + " m", [end[0], end[1] + 20], ink);

  // Tapered lattice, decks and spire in the same projected coordinate system.
  const x0 = -0.228;
  const meters = (0.58 * h) / altitude;
  const tower = (u: number, v: number): Point => {
    const [x, y] = project(x0, v);
    return [x + u * meters, y];
  };
  const radii = [62, 53, 44, 35, 28, 22, 17, 14, 12, 10, 9, 8, 7, 6, 5, 4];
  for (const sign of [-1, 1]) {
    for (let i = 1; i < radii.length; i++) {
      const a = radii[i - 1] * sign,
        b = radii[i] * sign,
        y = (i - 1) * 19;
      const lo = tower(a, y),
        hi = tower(b, y + 19),
        li = tower(a * 0.63, y),
        ti = tower(b * 0.63, y + 19);
      line([lo, hi, li, ti, lo], ink, 0.75, 1);
      line([lo, li], ink, 0.7);
    }
  }
  for (const [v, r] of [
    [57, 35],
    [115, 19],
    [277, 9],
    [285, 6],
  ])
    line([tower(-r, v), tower(r, v)], ink, 0.91, 2.4);
  line([tower(0, 285), tower(0, 330)], ink, 0.85, 1.4);
  const top = tower(0, 330);
  line([project(-0.47, 330), project(0.44, 330)], blue, 0.6, 1, [4, 5]);
  dot(top, 2, blue);
  label("330 m", [top[0] - 7, top[1] - 9], blue, "right");

  const trace: Point[] = [],
    trail: Point[] = [];
  const stride = Math.ceil(data.length / 360);
  for (let i = 0; i < data.length; i += stride) {
    trace.push(pt(data[i]));
    if (i <= frame) trail.push(pt(data[i]));
  }
  trace.push(end);
  const current = data[frame],
    head = pt(current);
  trail.push(head);
  line(trace, amber, 0.73, 1.25, [4, 5]);
  line(trail, amber, 1, 1.9);
  line([head, pt(current, 0)], ink, 0.46, 1, [2, 4]);
  const peak = pt(apex);
  dot(peak, 2.6, amber);
  label((es ? "APOGEO " : "APOGEE ") + apex.altitude.toFixed(1) + " m", [peak[0], peak[1] - 16], amber);
  dot(head, 11, amber + "33");
  dot(head, 4.1, amber);
}

export function FlightScene({ data, frame, es }: { data: TrajectoryPoint[]; frame: number; es: boolean }) {
  const { theme } = useTheme();
  const ref = useRef<HTMLCanvasElement>(null);
  const [yaw, setYaw] = useState(26);
  const start = useRef(0);
  const [size, setSize] = useState(0);
  useEffect(() => {
    const observer = new ResizeObserver(() => setSize((s) => s + 1));
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    paint(ref.current!, data, frame, yaw, theme === "dark", es);
  }, [data, frame, yaw, theme, es, size]);
  return (
    <div className="relative">
      <canvas
        ref={ref}
        className="flight-sky"
        role="img"
        aria-label={es ? "Trayectoria y altura de la torre Eiffel" : "Trajectory and height of the Eiffel Tower"}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          start.current = yaw - e.clientX * 0.32;
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId))
            setYaw(Math.max(-54, Math.min(54, start.current + e.clientX * 0.32)));
        }}
      />
      <button className="view-mode" onClick={() => setYaw(yaw ? 0 : 26)}>
        {yaw ? (es ? "Vista lateral" : "Side view") : es ? "Perspectiva" : "Perspective"} ↗
      </button>
    </div>
  );
}
