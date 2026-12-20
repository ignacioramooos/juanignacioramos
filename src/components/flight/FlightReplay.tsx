import { useMemo, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { usePlayback } from "@/hooks/usePlayback";
import { RotateCcw } from "@/components/icons";
import { FlightScene } from "./FlightScene";
import { PRESETS, runSimulation, type TrajectoryPoint } from "./trajectory";
import "./flight.css";

const defaults = { initialVelocity: 180, mass: 6.5, dragCoefficient: 0.25, launchAngle: 48 };
const controls = [
  ["initialVelocity", "Initial velocity", "Velocidad inicial", "m/s", 50, 500, 10],
  ["mass", "Mass", "Masa", "kg", 1, 20, 0.5],
  ["dragCoefficient", "Drag coefficient", "Coeficiente de arrastre", "Cd", 0.1, 1, 0.05],
  ["launchAngle", "Launch angle", "Ángulo inicial", "°", 15, 89, 1],
] as const;

const plots = [
  ["altitude", "Altitude profile", "Altitud", "m", "time"],
  ["altitude", "Trajectory path", "Trayectoria", "m", "horizontalDistance"],
  ["velocity", "Velocity", "Velocidad", "m/s", "time"],
  ["machNumber", "Mach number", "Número de Mach", "", "time"],
] as const;

function Charts({
  data,
  es,
  frame,
  seek,
}: {
  data: TrajectoryPoint[];
  es: boolean;
  frame: number;
  seek: (f: number) => void;
}) {
  const series = useMemo(
    () =>
      plots.map(([key, en, title, unit, axis]) => {
        const max = data.reduce((v, p) => Math.max(v, p[key]), 0);
        const xmax = data[data.length - 1][axis];
        const points = data
          .filter((_, i) => i % 8 === 0 || i === data.length - 1)
          .map((p) => [(400 * p[axis]) / xmax, 116 - (110 * p[key]) / max].join(","))
          .join(" ");
        return { key, en, title, unit, axis, max, xmax, points };
      }),
    [data],
  );
  const current = data[frame];
  return (
    <>
      <p className="text-sm text-muted-foreground">
        {es
          ? "Tocá un gráfico para sincronizar los cuatro con el vuelo."
          : "Select a point on any plot to move through the flight."}
      </p>
      <div className="grid sm:grid-cols-2 gap-8 py-8">
        {series.map(({ key, en, title, unit, axis, max, xmax, points }) => {
          const x = (400 * current[axis]) / xmax;
          const axisUnit = axis === "time" ? "s" : "m";
          return (
            <figure key={en}>
              <figcaption className="flex justify-between">
                {es ? title : en}
                <span className="tabular-nums">
                  {current[key].toFixed(2)} {unit}
                </span>
              </figcaption>
              <div className="relative">
                <svg className="w-full my-2 overflow-visible" viewBox="0 0 400 118" aria-hidden>
                  {[6, 61, 116].map((y) => (
                    <path key={y} d={"M0 " + y + "h400"} stroke="currentColor" opacity=".19" />
                  ))}
                  <polyline points={points} fill="none" stroke="var(--signal)" strokeWidth="1.5" />
                  <line x1={x} x2={x} y1={0} y2={116} stroke="currentColor" opacity=".65" />
                  <circle cx={x} cy={116 - (110 * current[key]) / max} r={3} fill="var(--signal)" />
                </svg>
                <input
                  type="range"
                  className="absolute inset-0 !h-full opacity-0 focus-visible:opacity-100"
                  min="0"
                  max={xmax}
                  step="any"
                  value={current[axis]}
                  aria-label={es ? title : en}
                  aria-valuetext={current[axis].toFixed(2) + " " + axisUnit}
                  onChange={(e) => {
                    const value = +e.target.value;
                    const i = data.findIndex((p) => p[axis] >= value);
                    seek(i === -1 ? 1 : i / (data.length - 1));
                  }}
                />
              </div>
              <div className="flex justify-between text-muted-foreground text-xs tabular-nums">
                <span>0</span>
                <span>
                  {current[axis].toFixed(2)} {axisUnit}
                </span>
                <span>
                  {xmax.toFixed(2)} {axisUnit}
                </span>
              </div>
            </figure>
          );
        })}
      </div>
    </>
  );
}

export function FlightReplay() {
  const es = useLanguage().lang === "es";
  const [params, set] = useState(defaults);
  const playback = usePlayback(9);
  const [showPlots, setShowPlots] = useState(false);
  const data = useMemo(() => runSimulation(params), [params]);
  const { peak, maxSpeed, maxG, end } = useMemo(
    () => ({
      peak: data.reduce((a, b) => (a.altitude > b.altitude ? a : b)),
      maxSpeed: data.reduce((v, p) => Math.max(v, p.velocity), 0),
      maxG: data.reduce((v, p) => Math.max(v, p.acceleration / 9.81), 0),
      end: data[data.length - 1],
    }),
    [data],
  );
  const frame = Math.round(playback.position * (data.length - 1));
  const current = data[frame];
  const reached = peak.altitude > 330 && (current.altitude > 330 || current.time >= peak.time);
  const stats = [
    [es ? "Altitud máxima" : "Max altitude", peak.altitude.toFixed(1) + " m"],
    [es ? "Tiempo al apogeo" : "Apogee time", peak.time.toFixed(2) + " s"],
    [es ? "Alcance" : "Range", end.horizontalDistance.toFixed(1) + " m"],
    [es ? "Velocidad máxima" : "Max velocity", maxSpeed.toFixed(1) + " m/s"],
    [es ? "Duración" : "Flight time", end.time.toFixed(2) + " s"],
    [es ? "Aceleración máxima" : "Peak g-force", maxG.toFixed(2) + " g"],
  ];
  return (
    <div data-ui className="flight" ref={playback.screen}>
      <div className="flight-layout">
        <div className="flight-info">
          <p className="instrument-label">01 / Grand Oral</p>
          <h2>{es ? "¿Más alto que la torre Eiffel?" : "Higher than the Eiffel Tower?"}</h2>
          <p className="text-muted-foreground leading-relaxed">
            {es
              ? "La pregunta que dio origen a mi simulación de trayectoria de cohetes. Esta versión interactiva sigue una masa puntual con gravedad y resistencia del aire en dos dimensiones."
              : "The question behind my model rocketry trajectory simulation. This interactive version follows a point mass in two dimensions under gravity and air resistance."}
          </p>
          <div className="readouts">
            <div>
              <span>{es ? "Altitud" : "Altitude"}</span>
              {current.altitude.toFixed(1)} <small>m</small>
            </div>
            <div>
              <span>{es ? "Velocidad" : "Speed"}</span>
              {current.velocity.toFixed(1)} <small>m/s</small>
            </div>
          </div>
        </div>
        <div className="min-w-0">
          <FlightScene data={data} frame={frame} es={es} />
          <div className="transport">
            <button className="run" onClick={playback.toggle}>
              {playback.playing
                ? es
                  ? "Pausa"
                  : "Pause"
                : playback.position === 1
                  ? es
                    ? "Repetir"
                    : "Replay"
                  : playback.position
                    ? es
                      ? "Seguir"
                      : "Resume"
                    : es
                      ? "Iniciar"
                      : "Launch"}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step=".001"
              value={playback.position}
              aria-label={es ? "Tiempo de vuelo" : "Flight time"}
              aria-valuetext={current.time.toFixed(2) + " s"}
              onChange={(e) => playback.seek(+e.target.value)}
            />
            <span className="font-mono text-xs tabular-nums">{current.time.toFixed(2)} s</span>
            <button
              className="p-2"
              onClick={() => {
                set(defaults);
                playback.seek(0);
              }}
              aria-label={es ? "Restablecer" : "Reset"}
            >
              <RotateCcw size={18} />
            </button>
          </div>
          <p className="flight-note" role="status">
            {reached
              ? es
                ? "¡Tu cohete superó los 330 m de la torre Eiffel!"
                : "Your rocket just surpassed the Eiffel Tower’s 330 m!"
              : es
                ? "Arrastrá para girar la vista · Escalas horizontal y vertical independientes"
                : "Drag to turn the view · Horizontal and vertical scales differ"}
          </p>
        </div>
      </div>
      <details>
        <summary>{es ? "Parámetros y escenarios" : "Parameters and presets"}</summary>
        <div className="flex flex-wrap gap-x-6 gap-y-2 py-5">
          {PRESETS.map((preset, i) => (
            <button
              key={preset.name}
              className="text-sm hover:underline py-2"
              aria-pressed={controls.every(([key]) => params[key] === preset.params[key])}
              onClick={() => {
                set(preset.params);
                playback.seek(0);
              }}
            >
              {es ? ["Conservador", "Alcance óptimo", "Altitud máxima", "Supersónico"][i] : preset.name}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-6">
          {controls.map(([key, en, txt, unit, min, max, step]) => (
            <label key={key}>
              <span className="flex justify-between gap-2 text-sm">
                {es ? txt : en}
                <span>
                  {params[key]} {unit}
                </span>
              </span>
              <input
                type="range"
                value={params[key]}
                min={min}
                max={max}
                step={step}
                onChange={(e) => {
                  set({ ...params, [key]: +e.target.value });
                  playback.seek(0);
                }}
              />
            </label>
          ))}
        </div>
      </details>
      <details onToggle={(e) => setShowPlots(e.currentTarget.open)}>
        <summary>{es ? "Datos de vuelo y gráficos" : "Flight data and graphs"}</summary>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 py-6">
          {stats.map(([label, value]) => (
            <div key={label}>
              <span className="text-sm text-muted-foreground block">{label}</span>
              <span className="text-xl tabular-nums">{value}</span>
            </div>
          ))}
        </div>
        {showPlots && <Charts es={es} data={data} frame={frame} seek={playback.seek} />}
      </details>
    </div>
  );
}
