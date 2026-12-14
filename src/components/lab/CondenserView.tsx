import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";
import { useReducedMotion } from "framer-motion";
import { initialView, type View } from "./view";
import { useLanguage } from "@/i18n/LanguageContext";
import { RotateCcw } from "../icons";

type Model = ReturnType<typeof import("./condenser").mountModel>;

export function CondenserView({ view, setView }: { view: View; setView: Dispatch<SetStateAction<View>> }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const model = useRef<Model>();
  const target = useRef(view);
  const schedule = useRef(() => {});
  const drag = useRef<{ x: number; y: number; yaw: number; pitch: number }>();
  const [state, status] = useState<"loading" | "ready" | "fallback">("loading");
  const reduce = useReducedMotion();
  const es = useLanguage().lang === "es";

  useEffect(() => {
    target.current = view;
    schedule.current();
  }, [view]);

  useEffect(() => {
    const el = canvas.current!;
    let alive = true,
      frame = 0,
      visible = false,
      last = 0,
      turn = 0;
    const pose = { ...target.current };
    const update = () => {
      if (!frame && visible && !document.hidden && model.current) frame = requestAnimationFrame(draw);
    };
    schedule.current = update;
    const draw = (now: number) => {
      frame = 0;
      if (!visible || document.hidden) return;
      const dt = Math.min(0.04, (now - last) * 0.001);
      last = now;
      let moving = false;
      for (const key of ["yaw", "pitch", "spread"] as const) {
        const difference = target.current[key] - pose[key];
        if (reduce || Math.abs(difference) < 0.0005) pose[key] = target.current[key];
        else {
          pose[key] += difference * (1 - Math.exp(-dt * (drag.current ? 32 : 13)));
          moving = true;
        }
      }
      if (target.current.running) turn -= dt * 4.5;
      pose.selected = target.current.selected;
      model.current?.render(pose, turn);
      if (moving || target.current.running) update();
    };
    const resize = new ResizeObserver(update);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    const fallback = () => {
      if (alive) status("fallback");
    };
    const load = async () => {
      if (!el.getContext("webgl2", { alpha: true, antialias: true })) return fallback();
      const { mountModel } = await import("./condenser");
      if (!alive) return;
      model.current = mountModel(el);
      status("ready");
      update();
    };
    void load().catch(fallback);
    const lost = (event: Event) => {
      event.preventDefault();
      fallback();
    };
    const restored = () => {
      status("ready");
      update();
    };
    el.addEventListener("webglcontextlost", lost);
    el.addEventListener("webglcontextrestored", restored);
    document.addEventListener("visibilitychange", update);
    resize.observe(el);
    observer.observe(el);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", update);
      el.removeEventListener("webglcontextlost", lost);
      el.removeEventListener("webglcontextrestored", restored);
      model.current?.dispose();
      model.current = undefined;
    };
  }, [reduce]);

  return (
    <div className="assembly">
      <div className="relative">
        <canvas
          className="condenser"
          ref={canvas}
          role="group"
          aria-label={es ? "Giralo con las flechas" : "Rotate with the arrow keys"}
          tabIndex={state === "ready" ? 0 : -1}
          onKeyDown={(e) => {
            if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
            e.preventDefault();
            const dx = e.key === "ArrowLeft" ? -0.18 : e.key === "ArrowRight" ? 0.18 : 0;
            const dy = e.key === "ArrowDown" ? -0.16 : e.key === "ArrowUp" ? 0.16 : 0;
            setView((v) => ({ ...v, yaw: v.yaw + dx, pitch: Math.max(-1.24, Math.min(1.24, v.pitch + dy)) }));
          }}
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = { x: e.clientX, y: e.clientY, yaw: view.yaw, pitch: view.pitch };
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (!d || !e.isPrimary) return;
            const yaw = d.yaw - (e.clientX - d.x) * 0.008;
            const pitch = Math.min(1.24, Math.max(-1.24, d.pitch + (e.clientY - d.y) * 0.008));
            setView((v) => ({ ...v, yaw, pitch }));
          }}
          onPointerUp={(e) => {
            const d = drag.current;
            if (!d || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 5) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const part = model.current?.hit((e.clientX - rect.x) / rect.width, (e.clientY - rect.y) / rect.height);
            if (part !== undefined) setView((v) => ({ ...v, selected: part === v.selected ? -1 : part }));
          }}
          onLostPointerCapture={() => {
            drag.current = undefined;
          }}
        />
        {state === "loading" && (
          <span className="absolute inset-0 grid place-items-center text-muted-foreground">
            {es ? "Cargando modelo…" : "Loading model…"}
          </span>
        )}
        {state === "fallback" && (
          <svg
            viewBox="0 0 480 280"
            className="absolute inset-0 w-full h-full"
            role="img"
            aria-label={es ? "Esquema del condensador" : "Condenser diagram"}
          >
            {["#84c6ec", "#e7dfcc", "#8c9cb1", "#50617a"].map((c, i) => (
              <g
                key={c}
                transform={"translate(" + (233 + (i - 1.5) * (22 + 60 * view.spread)) + " 140) skewY(-25)"}
                stroke={i === view.selected ? "var(--signal)" : c}
                fill={c}
              >
                <rect x="-54" y="-85" width="108" height="170" fillOpacity=".34" strokeWidth="3" />
                {i === 2 &&
                  Array.from({ length: 11 }, (_, j) => <path key={j} d={"M" + (j * 9 - 45) + " -80v160"} />)}
                {i === 3 && <ellipse rx="49" ry="75" fillOpacity=".5" />}
                <text fontSize="20" textAnchor="middle" stroke="none" fill="currentColor" y="-100">
                  0{i + 1}
                </text>
              </g>
            ))}
          </svg>
        )}
        <button
          className="view-mode"
          onClick={() => setView(initialView)}
          aria-label={es ? "Restablecer vista" : "Reset view"}
        >
          <RotateCcw size={21} />
        </button>
      </div>
      <div className="assembly-hint">
        <p>
          {state === "fallback"
            ? es
              ? "Esquema en 2D"
              : "2D schematic"
            : es
              ? "Arrastrá para girar · Tocá una pieza"
              : "Drag to rotate · Select a part"}
        </p>
        {state === "ready" && (
          <button aria-pressed={view.running} onClick={() => setView((v) => ({ ...v, running: !v.running }))}>
            {es
              ? view.running
                ? "Detener ventilador"
                : "Activar ventilador"
              : view.running
                ? "Stop fan"
                : "Start fan"}
          </button>
        )}
      </div>
      <label className="assembly-slider">
        {es ? "Armado" : "Assembled"}
        <input
          aria-label={es ? "Separación" : "Separation"}
          type="range"
          min="0"
          max="1"
          step=".01"
          value={view.spread}
          onChange={(e) => {
            const spread = +e.target.value;
            setView((v) => ({ ...v, spread }));
          }}
        />
        {es ? "Despiece" : "Exploded"}
      </label>
    </div>
  );
}
