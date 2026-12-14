import { useMemo, useState } from "react";
import { usePlayback } from "@/hooks/usePlayback";
import { useLanguage } from "@/i18n/LanguageContext";
import { RotateCcw } from "@/components/icons";
import { duration, pendulum, rate } from "./dynamics";

export function Pendulum() {
  const es = useLanguage().lang === "es";
  const [offset, setOffset] = useState(0.1);
  const a = useMemo(() => pendulum(0), []);
  const b = useMemo(() => pendulum(offset), [offset]);
  const playback = usePlayback(duration);
  const n = Math.round(playback.position * duration * rate);
  const crossing = useMemo(
    () => a.findIndex((p, i) => Math.hypot(p.tipX - b[i].tipX, p.tipY - b[i].tipY) >= 1),
    [a, b],
  );
  const gap = Math.hypot(a[n].tipX - b[n].tipX, a[n].tipY - b[n].tipY);
  return (
    <div className="bench-grid">
      <div className="bench-title">
        <p className="instrument-label">{es ? "Mecánica" : "Mechanics"} / 02</p>
        <h2>{es ? "Dos péndulos, una diferencia mínima" : "Two pendulums, a fraction apart"}</h2>
        <p>
          {es
            ? "Dos péndulos dobles parten del reposo. Solo cambia el ángulo del primer brazo. ¿Cuánto tardan las puntas en separarse un metro?"
            : "Two double pendulums start at rest. Only the first arm’s angle differs. How long until their tips are a metre apart?"}
        </p>
      </div>
      <div ref={playback.screen} className="assembly">
        <svg
          viewBox="-236 -225 472 450"
          className="w-full max-h-[56vh]"
          role="img"
          aria-label={es ? "Trazas de ambos péndulos" : "Paths of both pendulums"}
        >
          <g stroke="currentColor" strokeWidth=".6" opacity=".23" fill="none">
            <circle r="200" />
            <circle r="100" strokeDasharray="3 5" />
            <path d="M0 -210V210M-210 0H210" strokeDasharray="2 4" />
            {Array.from({ length: 120 }, (_, i) => (
              <path key={i} transform={"rotate(" + i * 3 + ")"} d={i % 5 ? "M0 200v3" : "M0 200v7"} />
            ))}
          </g>
          {[a, b].map((path, i) => {
            const p = path[n];
            const slice = n === 0 ? path : path.slice(Math.max(0, n - 660), n + 1);
            const color = i ? "var(--signal)" : "var(--trace)";
            const points = slice
              .map(({ tipX, tipY }) => (tipX * 100).toFixed(2) + "," + (tipY * 100).toFixed(2))
              .join(" ");
            return (
              <g key={i} stroke={color} fill="none" strokeLinejoin="round">
                <polyline points={points} strokeWidth="1.1" opacity={n === 0 ? 0.42 : 0.85} />
                <path
                  d={"M0 0 L" + p.x * 100 + " " + p.y * 100 + " L" + p.tipX * 100 + " " + p.tipY * 100}
                  strokeWidth="2"
                />
                <circle cx={p.x * 100} cy={p.y * 100} r="4.5" fill="hsl(var(--background))" strokeWidth="2" />
                <circle cx={p.tipX * 100} cy={p.tipY * 100} r="6" fill={color} />
              </g>
            );
          })}
          <circle r="4" fill="currentColor" />
        </svg>
        <div className="transport mt-5">
          <button className="run" onClick={playback.toggle}>
            {playback.playing
              ? es
                ? "Pausa"
                : "Pause"
              : n === 0
                ? es
                  ? "Soltar"
                  : "Release"
                : playback.position === 1
                  ? es
                    ? "Repetir"
                    : "Replay"
                  : es
                    ? "Seguir"
                    : "Resume"}
          </button>
          <input
            aria-label={es ? "Tiempo" : "Time"}
            type="range"
            value={n}
            min="0"
            max={duration * rate}
            aria-valuetext={(n / rate).toFixed(2) + " s"}
            onChange={(e) => playback.seek(+e.target.value / (duration * rate))}
          />
          <span className="font-mono text-xs">{(n / rate).toFixed(2)} s</span>
          <button
            className="p-2"
            aria-label={es ? "Reiniciar" : "Reset"}
            onClick={() => {
              setOffset(0.1);
              playback.seek(0);
            }}
          >
            <RotateCcw />
          </button>
        </div>
        <p className="flight-note">
          {!n
            ? es
              ? "Vista previa · Recorrido completo en 24 segundos"
              : "Preview · Both paths over 24 seconds"
            : (es ? "Distancia entre puntas" : "Tip separation") + " · " + gap.toFixed(3) + " m"}
        </p>
      </div>
      <div className="pendulum-settings">
        <label>
          <span className="flex justify-between gap-4">
            {es ? "Diferencia inicial" : "Initial difference"}
            <span>{offset.toFixed(2)}°</span>
          </span>
          <input
            type="range"
            min="0"
            max="2"
            step=".01"
            value={offset}
            onChange={(e) => {
              setOffset(+e.target.value);
              playback.seek(0);
            }}
          />
        </label>
        <div className="flex justify-between text-sm my-4 tabular-nums">
          <span style={{ color: "var(--trace)" }}>A · 132.00°</span>
          <span style={{ color: "var(--signal)" }}>B · {(132 + offset).toFixed(2)}°</span>
        </div>
        {n > 0 && crossing >= 0 && n >= crossing && (
          <button
            className="border-b mb-5 pb-1 text-sm"
            onClick={() => playback.seek(crossing / (rate * duration))}
          >
            {es ? "Primer metro" : "First metre"} · {(crossing / rate).toFixed(2)} s ↗
          </button>
        )}
        {n === duration * rate && crossing < 0 && (
          <p className="mb-5">
            {es ? "No llegaron a separarse un metro." : "The tips stayed less than one metre apart."}
          </p>
        )}
        <p>
          {es
            ? "Cada brazo mide 1 m y cada masa es de 1 kg. Los brazos inferiores parten a 95°. Integramos las ecuaciones sin rozamiento con Runge–Kutta de cuarto orden a 360 pasos por segundo."
            : "Each arm is 1 m long, each mass 1 kg. Both lower arms start at 95°. A fourth-order Runge–Kutta solver takes 360 steps per second, with no friction."}
        </p>
      </div>
    </div>
  );
}
