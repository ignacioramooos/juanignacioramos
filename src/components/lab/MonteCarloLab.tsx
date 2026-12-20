import { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play } from "@/components/icons";
import { useLanguage } from "@/i18n/LanguageContext";
import { MonteCarloPlot } from "@/components/atlas/MonteCarloPlot";
import {
  BIN_COUNT,
  N_MAX,
  createMonteCarloEngine,
  evaluateMonteCarlo,
} from "@/components/atlas/monteCarlo";
import "@/components/atlas/waypoints.css";

export function MonteCarloLab() {
  const es = useLanguage().lang === "es";
  const [progress, setProgress] = useState(0.55);
  const [playing, setPlaying] = useState(false);
  const rafRef = useRef<number>();
  const lastRef = useRef<number>();

  const engine = useMemo(() => createMonteCarloEngine(), []);
  const estimate = useMemo(() => evaluateMonteCarlo(engine, progress), [engine, progress]);
  const { flight } = engine;

  useEffect(() => {
    if (!playing) return;
    lastRef.current = performance.now();

    const tick = (now: number) => {
      const dt = (now - (lastRef.current ?? now)) / 1000;
      lastRef.current = now;
      setProgress((prev) => {
        const next = prev + dt * 0.14;
        if (next >= 1) {
          setPlaying(false);
          return 1;
        }
        return next;
      });
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [playing]);

  const togglePlay = () => {
    if (!playing && progress >= 0.999) {
      setProgress(0);
    }
    setPlaying((p) => !p);
  };

  return (
    <section className="mc-lab">
      <div className="mc-lab-head">
        <div>
          <p className="instrument-label">{es ? "Integración numérica" : "Numerical integration"}</p>
          <h2>{es ? "Monte Carlo con signo" : "Signed Monte Carlo"}</h2>
        </div>
        <button
          type="button"
          className="mc-play-btn"
          onClick={togglePlay}
          aria-pressed={playing}
          aria-label={playing ? (es ? "Pausar" : "Pause") : (es ? "Reproducir convergencia" : "Play convergence")}
        >
          {playing ? <Pause size={14} /> : <Play size={14} />}
          <span>{playing ? (es ? "Pausar" : "Pause") : (es ? "Converger" : "Sweep")}</span>
        </button>
      </div>

      <div className="mc-lab-stage">
        <MonteCarloPlot
          progress={progress}
          ariaLabel={
            es
              ? `Integración Monte Carlo con signo (${estimate.n} muestras)`
              : `Signed Monte Carlo integration (${estimate.n} samples)`
          }
        />
        <div className="mc-lab-scrubber">
          <input
            type="range"
            min={0}
            max={1}
            step={0.001}
            value={progress}
            onChange={(e) => {
              setPlaying(false);
              setProgress(+e.target.value);
            }}
            aria-label={es ? "Cantidad de muestras Monte Carlo" : "Monte Carlo sample count"}
          />
          <div className="mc-lab-meta">
            <span>N_MAX {N_MAX.toLocaleString("en-US")}</span>
            <span>B {BIN_COUNT}</span>
            <span>t_ap {flight.tApogee.toFixed(2)} s</span>
            <span>h_exact {Math.round(flight.hApogee).toLocaleString("en-US")} m</span>
            <span>A_box {Math.round(flight.boxArea).toLocaleString("en-US")} m</span>
          </div>
        </div>
      </div>
    </section>
  );
}
