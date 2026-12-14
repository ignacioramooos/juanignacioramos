import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";
import { softwareGlobe } from "./skyFallback";
import { createEarth, places, project } from "./earth";

const centre = (index: number) => ({ lon: places[index].lon - 12, lat: places[index].lat + (index ? -8 : 20) });

export function Globe({ index, select }: { index: number; select: (i: number) => void }) {
  const { lang } = useLanguage();
  const reduce = useReducedMotion();
  const fallback = useRef<HTMLCanvasElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const hotspot = useRef<HTMLDivElement>(null);
  const satellite = useRef<SVGGElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const target = useRef({ ...centre(0), index: 0 });
  const invalidate = useRef(() => {});
  const drag = useRef<{ x: number; y: number; lon: number; lat: number } | null>(null);

  useEffect(() => {
    target.current = { ...centre(index), index };
    invalidate.current();
  }, [index]);

  useEffect(() => {
    const el = canvas.current!;
    const node = viewport.current!;
    let frame = 0,
      last = 0,
      time = 0,
      visible = false;
    let { lon, lat } = target.current;
    const schedule = () => {
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(render);
    };
    invalidate.current = schedule;
    let earth = createEarth(el, schedule);
    let software = earth ? undefined : softwareGlobe(fallback.current!, schedule);
    const lost = (e: Event) => {
      e.preventDefault();
      earth?.dispose();
      earth = undefined;
      software ??= softwareGlobe(fallback.current!, schedule);
      schedule();
    };
    const restore = () => {
      earth = createEarth(el, schedule);
      if (earth) {
        software?.dispose();
        software = undefined;
      }
      schedule();
    };
    const render = (now: number) => {
      frame = 0;
      if (!visible || document.hidden) return;
      const delta = Math.min((now - last) * 0.001, 0.055);
      const aim = target.current;
      const turn = (aim.lon - lon) % 360;
      const dx = turn > 180 ? turn - 360 : turn < -180 ? turn + 360 : turn;
      const dy = aim.lat - lat;
      if (!reduce && !drag.current && Math.abs(dx) + Math.abs(dy) < 0.1 && now - last < 40) return schedule();
      last = now;
      if (!reduce) time += delta;
      const k = reduce || !earth ? 1 : 1 - Math.exp(-delta * (drag.current ? 23 : 5.3));
      lon += dx * k;
      lat += dy * k;
      const yaw = lon + Math.sin(time * 0.22) * 1.6;
      if (earth) earth.draw(yaw, lat, time);
      else software?.draw(yaw, lat, !!drag.current);
      node.classList.toggle("atlas-flat", !earth);
      const marker = project(places[aim.index], yaw, lat);
      const pin = hotspot.current!;
      pin.style.opacity = String(Math.min(1, Math.max(0, marker.z * 6)));
      pin.style.transform = "translate(" + (50 + 41 * marker.x) + "%," + (50 - 41 * marker.y) + "%)";
      const angle = time * 0.24 + 2.58;
      const orb = satellite.current!;
      orb.setAttribute("transform", "translate(" + 600 * Math.cos(angle) + " " + 130 * Math.sin(angle) + ")");
      orb.style.opacity = Math.sin(angle) < 0 && Math.abs(Math.cos(angle)) < 0.68 ? "0" : "1";
      if (!reduce && earth) schedule();
    };
    const size = new ResizeObserver(() => {
      el.width = el.height = Math.min(1450, Math.round(el.clientWidth * Math.min(devicePixelRatio, 2)));
      schedule();
    });
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    view.observe(node);
    size.observe(el);
    el.addEventListener("webglcontextlost", lost);
    el.addEventListener("webglcontextrestored", restore);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      cancelAnimationFrame(frame);
      view.disconnect();
      size.disconnect();
      el.removeEventListener("webglcontextlost", lost);
      el.removeEventListener("webglcontextrestored", restore);
      document.removeEventListener("visibilitychange", schedule);
      earth?.dispose();
      software?.dispose();
    };
  }, [reduce]);

  const hint =
    lang === "es"
      ? "Arrastrá para girar. Usá las flechas para cambiar de lugar."
      : "Drag to rotate. Use arrow keys to switch locations.";
  return (
    <div
      ref={viewport}
      className="atlas"
      role="group"
      tabIndex={0}
      aria-label={hint}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          select((index + (e.key === "ArrowRight" ? 1 : 2)) % 3);
        }
        if (e.key === "Home") {
          e.preventDefault();
          target.current = { ...centre(index), index };
          invalidate.current();
        }
      }}
      onPointerDown={(e) => {
        if (!e.isPrimary || e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { x: e.clientX, y: e.clientY, ...target.current };
      }}
      onPointerMove={(e) => {
        if (!drag.current || !e.isPrimary) return;
        const d = drag.current,
          scale = 170 / e.currentTarget.clientWidth;
        target.current.lon = d.lon + (d.x - e.clientX) * scale;
        target.current.lat = Math.min(80, Math.max(-80, d.lat + (e.clientY - d.y) * scale));
        invalidate.current();
      }}
      onLostPointerCapture={() => {
        drag.current = null;
        invalidate.current();
      }}
      onDoubleClick={() => {
        target.current = { ...centre(index), index };
        invalidate.current();
      }}
    >
      <svg className="orbit" viewBox="-500 -500 1000 1000" aria-hidden>
        <g fill="none" stroke="currentColor">
          <path d="M-600 0a600 130 0 0 1 1200 0" opacity=".48" transform="rotate(-32)" />
          <ellipse rx="540" ry="258" opacity=".33" strokeDasharray="3 7" transform="rotate(36)" />
        </g>
      </svg>
      <canvas ref={canvas} aria-hidden />
      <canvas ref={fallback} className="software-earth" aria-hidden />
      <svg className="orbit" viewBox="-500 -500 1000 1000" aria-hidden>
        <g transform="rotate(-32)">
          <path d="M-600 0a600 130 0 0 0 1200 0" fill="none" stroke="#eedaba" strokeWidth="1.15" opacity=".72" />
          <g ref={satellite}>
            <circle r="12" fill="none" stroke="var(--signal)" opacity=".6" />
            <circle r="5" fill="var(--signal)" />
          </g>
        </g>
      </svg>
      <div ref={hotspot} aria-hidden className="atlas-pin">
        <i />
        <span>{places[index].name}</span>
      </div>
    </div>
  );
}
