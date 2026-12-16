import { useMemo, useState } from "react";
import { RotateCcw } from "@/components/icons";
import { cycle, sensible } from "./engine/energy.js";

interface Preset {
  name: string;
  nameEs: string;
  heat: number;
  cool: number;
  reserve: number;
  aux: number;
}

const PRESETS: Preset[] = [
  { name: "Report baseline", nameEs: "Base del informe", heat: 3, cool: 5, reserve: 30, aux: 0 },
  { name: "Solar peak assist", nameEs: "Asistencia solar", heat: 2, cool: 6, reserve: 30, aux: 85 },
  { name: "Extended cooling", nameEs: "Enfriamiento largo", heat: 1, cool: 10, reserve: 35, aux: 85 },
  { name: "Shallow discharge", nameEs: "Reserva conservadora", heat: 3, cool: 5, reserve: 50, aux: 120 },
];

export function DhscDutyBench({ es }: { es: boolean }) {
  const [heat, setHeat] = useState(3);
  const [cool, setCool] = useState(5);
  const [reserve, setReserve] = useState(30);
  const [aux, setAux] = useState(0);

  const overheadA = aux / 1000;
  const result = useMemo(() => cycle(heat, cool, reserve, overheadA), [heat, cool, reserve, overheadA]);
  const wellWarmup = useMemo(() => sensible(1.7, 40, 69.8), []);

  // Build SVG waveform across one 7 Ah battery discharge down to reserve
  const waveform = useMemo(() => {
    const iHeat = 5.82 + overheadA;
    const iCool = 2.78 + overheadA;
    const maxI = 7.2;
    const totalMin = Math.max(8, Math.min(240, result.minutes));
    const period = heat + cool;
    const fullCycles = Math.min(28, Math.ceil(totalMin / period));

    const pulsePts: string[] = [];
    const socPts: string[] = [`0,${14 + (0 / 100) * 96}`];
    let t = 0;
    let usedAh = 0;

    const xOf = (min: number) => ((min / totalMin) * 520).toFixed(1);
    const yCur = (amp: number) => (116 - (Math.min(amp, maxI) / maxI) * 98).toFixed(1);
    const ySoc = (ah: number) => (14 + (ah / 7) * 102).toFixed(1);

    for (let k = 0; k < fullCycles && t < totalMin; k++) {
      const hEnd = Math.min(totalMin, t + heat);
      pulsePts.push(`${xOf(t)},${yCur(iHeat)}`, `${xOf(hEnd)},${yCur(iHeat)}`);
      usedAh += (iHeat * (hEnd - t)) / 60;
      socPts.push(`${xOf(hEnd)},${ySoc(usedAh)}`);
      t = hEnd;
      if (t >= totalMin) break;

      const cEnd = Math.min(totalMin, t + cool);
      pulsePts.push(`${xOf(t)},${yCur(iCool)}`, `${xOf(cEnd)},${yCur(iCool)}`);
      usedAh += (iCool * (cEnd - t)) / 60;
      socPts.push(`${xOf(cEnd)},${ySoc(usedAh)}`);
      t = cEnd;
    }

    const reserveY = (14 + ((100 - reserve) / 100) * 102).toFixed(1);
    return {
      pulsePath: pulsePts.join(" "),
      socPath: socPts.join(" "),
      reserveY,
      totalMin,
      iHeat,
      iCool,
    };
  }, [heat, cool, reserve, overheadA, result.minutes]);

  const resetDefaults = () => {
    setHeat(3);
    setCool(5);
    setReserve(30);
    setAux(0);
  };

  return (
    <section id="energy" className="dhsc-section">
      <div className="dhsc-section-head">
        <div>
          <p className="instrument-label">
            02 / {es ? "ENERGÍA Y CALORIMETRÍA · BUS 12 V" : "ENERGETICS & CALORIMETRY · 12 V BUS"}
          </p>
          <h2>{es ? "Ciclo de trabajo y autonomía" : "Duty cycle and thermal budget"}</h2>
        </div>
        <p className="dhsc-lead">
          {es
            ? "Un panel de 10 W entrega ~9,36 W pico, pero el pulso activo demanda hasta 69,8 W en calentamiento y 33,4 W en condensación. Por eso el sistema alterna etapas sobre un banco de 12 V · 7 Ah mientras el segundo banco carga."
            : "A single 10 W panel peaks near 9.36 W, whereas active bursts draw 69.8 W for heating and 33.4 W for cooling + circulation. The machine therefore alternates stages on one 12 V · 7 Ah bank while the second bank charges."}
        </p>
      </div>

      {/* Presets */}
      <div className="dhsc-presets">
        {PRESETS.map((p) => {
          const active = p.heat === heat && p.cool === cool && p.reserve === reserve && p.aux === aux;
          return (
            <button
              key={p.name}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setHeat(p.heat);
                setCool(p.cool);
                setReserve(p.reserve);
                setAux(p.aux);
              }}
            >
              {es ? p.nameEs : p.name}
            </button>
          );
        })}
        <button
          type="button"
          className="ml-auto inline-flex items-center gap-1.5 text-xs text-muted-foreground"
          onClick={resetDefaults}
          aria-label={es ? "Restablecer parámetros" : "Reset parameters"}
        >
          <RotateCcw size={14} />
          <span>{es ? "Restablecer" : "Reset"}</span>
        </button>
      </div>

      <div className="dhsc-energy-grid">
        {/* Sliders */}
        <div className="dhsc-sliders">
          <label>
            <span className="flex justify-between text-sm">
              <span>{es ? "Pulso de calentamiento (5,82 A)" : "Heating burst (5.82 A)"}</span>
              <span className="font-mono tabular-nums">{heat} min</span>
            </span>
            <input
              type="range"
              min={1}
              max={10}
              step={1}
              value={heat}
              onChange={(e) => setHeat(Number(e.target.value))}
            />
          </label>

          <label>
            <span className="flex justify-between text-sm">
              <span>{es ? "Condensación + bomba (2,78 A)" : "Cooling + pump (2.78 A)"}</span>
              <span className="font-mono tabular-nums">{cool} min</span>
            </span>
            <input
              type="range"
              min={1}
              max={15}
              step={1}
              value={cool}
              onChange={(e) => setCool(Number(e.target.value))}
            />
          </label>

          <label>
            <span className="flex justify-between text-sm">
              <span>{es ? "Reserva de batería (7 Ah)" : "Battery reserve floor (7 Ah)"}</span>
              <span className="font-mono tabular-nums">{reserve}%</span>
            </span>
            <input
              type="range"
              min={20}
              max={70}
              step={5}
              value={reserve}
              onChange={(e) => setReserve(Number(e.target.value))}
            />
          </label>

          <label>
            <span className="flex justify-between text-sm">
              <span>{es ? "Consumo de control y bobinas" : "Controller & relay overhead"}</span>
              <span className="font-mono tabular-nums">{aux} mA</span>
            </span>
            <input
              type="range"
              min={0}
              max={1000}
              step={25}
              value={aux}
              onChange={(e) => setAux(Number(e.target.value))}
            />
          </label>
        </div>

        {/* Waveform & State-of-Charge Plot */}
        <figure className="dhsc-waveform">
          <figcaption className="flex flex-wrap justify-between gap-2 text-xs text-muted-foreground mb-2">
            <span>
              {es
                ? "Tren de corriente por rama (A) y descarga sobre 1 banco de 7 Ah"
                : "Branch current pulse train (A) & single-bank 7 Ah discharge"}
            </span>
            <span className="font-mono tabular-nums">
              {waveform.iHeat.toFixed(2)} A / {waveform.iCool.toFixed(2)} A
            </span>
          </figcaption>
          <svg
            viewBox="0 0 520 128"
            className="w-full overflow-visible"
            role="img"
            aria-label={es ? "Perfil de corriente y descarga del ciclo" : "Duty-cycle current and discharge profile"}
          >
            {[14, 65, 116].map((y) => (
              <line key={y} x1="0" x2="520" y1={y} y2={y} stroke="currentColor" opacity="0.14" />
            ))}
            {/* Reserve floor */}
            <line
              x1="0"
              x2="520"
              y1={waveform.reserveY}
              y2={waveform.reserveY}
              stroke="currentColor"
              opacity="0.38"
              strokeDasharray="4 4"
            />
            {/* Current step train */}
            <polyline
              points={waveform.pulsePath}
              fill="none"
              stroke="var(--signal)"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            {/* Battery SoC trajectory */}
            <polyline
              points={waveform.socPath}
              fill="none"
              stroke="currentColor"
              opacity="0.55"
              strokeWidth="1.4"
              strokeDasharray="2 3"
            />
          </svg>
          <div className="flex justify-between text-xs text-muted-foreground font-mono tabular-nums mt-2">
            <span>0 min · 100% SoC</span>
            <span>
              {es ? "Piso reserva" : "Reserve"} {reserve}% ({result.usable.toFixed(2)} Ah {es ? "útiles" : "usable"})
            </span>
            <span>{result.minutes.toFixed(1)} min</span>
          </div>
        </figure>
      </div>

      {/* Key Calculated Readouts */}
      <div className="dhsc-stat-strip">
        <div>
          <span>{es ? "Autonomía por banco" : "Single-bank runtime"}</span>
          <strong>
            {result.minutes.toFixed(1)} <small>min</small>
          </strong>
        </div>
        <div>
          <span>{es ? "Ciclos completos" : "Complete cycles"}</span>
          <strong>{result.count.toFixed(2)}</strong>
        </div>
        <div>
          <span>{es ? "Carga por ciclo" : "Charge per cycle"}</span>
          <strong>
            {result.charge.toFixed(3)} <small>Ah</small>
          </strong>
        </div>
        <div>
          <span>{es ? "Demanda media" : "Mean electrical draw"}</span>
          <strong>
            {result.watts.toFixed(1)} <small>W</small>
          </strong>
        </div>
        <div>
          <span>{es ? "Pozo 1,7 L (20→60 °C)" : "1.7 L hot well (20→60 °C)"}</span>
          <strong>
            {(wellWarmup.hours * 60).toFixed(0)} <small>min @ 70 W</small>
          </strong>
        </div>
      </div>
    </section>
  );
}
