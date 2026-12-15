import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";
import { softwareGlobe } from "./skyFallback";
import { createEarth, places, project, view as centre } from "./earth";

const Launch = lazy(() => import("./Launch"));

export function Globe({ index, select }: { index: number; select: (i: number) => void }) {
  const { lang } = useLanguage();
  const reduce = useReducedMotion();
  const fallback = useRef<HTMLCanvasElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const pins = useRef<(HTMLDivElement | null)[]>([]);
  const live = useRef({ yaw: 0, lat: 0 });
  const [launching, setLaunching] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const target = useRef({ ...centre(0), index: 0 });
  const invalidate = useRef(() => {});
  const drag = useRef<{ x: number; y: number; lon: number; lat: number } | null>(null);

  useEffect(() => {
    target.current = { ...centre(index), index };
    invalidate.current();
  }, [index]);

  // The hidden rocket: turn back to Montevideo, then fly.
  useEffect(() => {
    const go = () => {
      select(0);
      setLaunching(true);
    };
    window.addEventListener("jir:launch", go);
    return () => window.removeEventListener("jir:launch", go);
  }, [select]);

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
      live.current = { yaw, lat };
      places.forEach((place, i) => {
        const pin = pins.current[i];
        if (!pin) return;
        const marker = project(place, yaw, lat);
        pin.style.opacity = String(Math.min(1, Math.max(0, marker.z * 6)));
        pin.style.visibility = marker.z > 0.02 ? "visible" : "hidden";
        pin.style.transform = "translate(" + (50 + 41 * marker.x) + "%," + (50 - 41 * marker.y) + "%)";
      });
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
      <canvas ref={canvas} aria-hidden />
      <canvas ref={fallback} className="software-earth" aria-hidden />
      {launching && (
        <Suspense fallback={null}>
          <Launch view={live} still={!!reduce} done={() => setLaunching(false)} />
        </Suspense>
      )}
      {places.map((place, i) => (
        <div key={place.name} ref={(node) => (pins.current[i] = node)} className="atlas-pin" data-active={i === index}>
          <button
            aria-label={place.name}
            aria-pressed={i === index}
            tabIndex={i === index ? -1 : 0}
            onPointerDown={(e) => e.stopPropagation()}
            onDoubleClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
            onClick={() => select(i)}
          />
          <i aria-hidden />
          {i === index && <span aria-hidden>{place.name}</span>}
        </div>
      ))}
    </div>
  );
}
