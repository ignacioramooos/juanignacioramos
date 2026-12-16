import { useState } from "react";
import { RotateCcw } from "@/components/icons";
import { useLanguage } from "@/i18n/LanguageContext";
import { cycle, sensible } from "./engine/energy.js";

const HEATER_WATTS = 12 * 5.82;
const COOLING_WATTS = 12 * 2.78;

export function DhscEnergyLab() {
  const es = useLanguage().lang === "es";
  const [heat, setHeat] = useState(3);
  const [cool, setCool] = useState(5);
  const [reserve, setReserve] = useState(30);
  const [aux, setAux] = useState(0);
  const [mass, setMass] = useState(1.5);
  const [rise, setRise] = useState(18);

  const budget = cycle(heat, cool, reserve, aux / 1000);
  const auxWatts = 12 * (aux / 1000);
  const heatBranchWatts = HEATER_WATTS + auxWatts;
  const coolBranchWatts = COOLING_WATTS + auxWatts;
  const meanHeaterWatts = HEATER_WATTS * (heat / (heat + cool));
  const thermal = sensible(mass, rise, Math.max(1, meanHeaterWatts));

  const totalMin = heat + cool;
  const heatPct = (heat / totalMin) * 100;
  const heatBarH = Math.min(82, (heatBranchWatts / 90) * 76);
  const coolBarH = Math.min(82, (coolBranchWatts / 90) * 76);

  const applyPreset = (h: number, c: number, r: number, a: number, m: number, dt: number) => {
    setHeat(h);
    setCool(c);
    setReserve(r);
    setAux(a);
    setMass(m);
    setRise(dt);
  };

  return (
    <section id="dhsc-energy" className="dhsc-section">
      <div className="dhsc-section-head">
        <div>
          <p className="instrument-label">
            {es ? "TERMODINÁMICA Y ENERGÍA / CICLO DE TRABAJO" : "THERMODYNAMICS & POWER / DUTY CYCLE"}
          </p>
          <h2>
            {es
              ? "Una batería, alternando calor y condensación"
              : "One battery, alternating heat and condensation"}
          </h2>
          <p className="text-muted-foreground max-w-2xl leading-relaxed">
            {es
              ? "Modelá el presupuesto de una batería de 12 V y 7 Ah sin aporte solar simultáneo, junto con el tiempo de calentamiento sensible para la lámina de agua de la cubeta."
              : "Model a single 12 V, 7 Ah lead-acid bank without simultaneous solar input, paired with sensible calorimetry for warming the shallow solar basin."}
          </p>
        </div>
        <div className="dhsc-presets">
          <button type="button" onClick={() => applyPreset(3, 5, 30, 0, 1.5, 18)}>
            {es ? "Base del informe (3/5 min)" : "Report baseline (3/5 min)"}
          </button>
          <button type="button" onClick={() => applyPreset(2, 8, 30, 120, 1.0, 15)}>
            {es ? "Prioridad enfriamiento (2/8 min)" : "Cooling-heavy (2/8 min)"}
          </button>
          <button type="button" onClick={() => applyPreset(5, 4, 20, 80, 2.5, 25)}>
            {es ? "Prueba profunda (20% res.)" : "Deep reserve (20% floor)"}
          </button>
        </div>
      </div>

      <div className="dhsc-energy-grid">
        <div className="dhsc-sliders">
          {[
            {
              id: "heat",
              label: es ? "Fase de calentamiento (5.82 A)" : "Heating phase (5.82 A)",
              min: 1,
              max: 10,
              step: 1,
              value: heat,
              unit: "min",
              set: setHeat,
            },
            {
              id: "cool",
              label: es ? "Enfriamiento + bomba (2.78 A)" : "Cooling + pump phase (2.78 A)",
              min: 1,
              max: 15,
              step: 1,
              value: cool,
              unit: "min",
              set: setCool,
            },
            {
              id: "reserve",
              label: es ? "Reserva mínima de batería" : "Battery reserve floor",
              min: 20,
              max: 70,
              step: 1,
              value: reserve,
              unit: "%",
              set: setReserve,
            },
            {
              id: "aux",
              label: es ? "Consumo auxiliar (control + relés)" : "Controller & relay overhead",
              min: 0,
              max: 1000,
              step: 20,
              value: aux,
              unit: "mA",
              set: setAux,
            },
            {
              id: "mass",
              label: es ? "Masa de agua en cubeta" : "Basin water fill mass",
              min: 0.5,
              max: 5,
              step: 0.25,
              value: mass,
              unit: "kg",
              set: setMass,
            },
            {
              id: "rise",
              label: es ? "Salto térmico ΔT objetivo" : "Target temperature rise ΔT",
              min: 5,
              max: 45,
              step: 1,
              value: rise,
              unit: "°C",
              set: setRise,
            },
          ].map((f) => (
            <label key={f.id}>
              <span>
                {f.label}
                <strong className="tabular-nums">
                  {f.value} {f.unit}
                </strong>
              </span>
              <input
                type="range"
                min={f.min}
                max={f.max}
                step={f.step}
                value={f.value}
                onChange={(e) => f.set(Number(e.target.value))}
              />
            </label>
          ))}
          <button
            type="button"
            className="dhsc-reset-inline"
            onClick={() => applyPreset(3, 5, 30, 0, 1.5, 18)}
          >
            <RotateCcw /> {es ? "Restablecer valores" : "Reset parameters"}
          </button>
        </div>

        <div className="dhsc-energy-output">
          <div className="dhsc-waveform" aria-label={es ? "Perfil de potencia por ciclo" : "Single-cycle power profile"}>
            <div className="dhsc-waveform-head">
              <span>{es ? "Perfil de potencia en un ciclo" : "Single-cycle power profile"}</span>
              <span className="tabular-nums">
                {totalMin} min · {budget.charge.toFixed(3)} Ah/{es ? "ciclo" : "cycle"}
              </span>
            </div>
            <svg viewBox="0 0 400 105" className="w-full overflow-visible">
              <line x1="0" y1="92" x2="400" y2="92" stroke="currentColor" opacity="0.2" />
              <rect
                x="0"
                y={92 - heatBarH}
                width={(400 * heatPct) / 100 - 2}
                height={heatBarH}
                rx="3"
                fill="var(--signal)"
                fillOpacity="0.88"
              />
              <rect
                x={(400 * heatPct) / 100 + 2}
                y={92 - coolBarH}
                width={(400 * (100 - heatPct)) / 100 - 2}
                height={coolBarH}
                rx="3"
                fill="currentColor"
                fillOpacity="0.22"
              />
              <text x="6" y={84 - heatBarH} fontSize="10.5" fill="currentColor" opacity="0.85">
                {es ? "Calor" : "Heat"} · {heatBranchWatts.toFixed(1)} W ({heat}m)
              </text>
              <text
                x={(400 * heatPct) / 100 + 8}
                y={84 - coolBarH}
                fontSize="10.5"
                fill="currentColor"
                opacity="0.7"
              >
                {es ? "Frío + bomba" : "Cool + pump"} · {coolBranchWatts.toFixed(1)} W ({cool}m)
              </text>
            </svg>
          </div>

          <div className="readouts dhsc-readouts-grid">
            <div>
              {budget.minutes.toFixed(1)} <small>min</small>
              <span>{es ? "Autonomía ideal (1 banco)" : "Ideal runtime (1 bank)"}</span>
            </div>
            <div>
              {budget.count.toFixed(2)}
              <span>
                {es ? "Ciclos completos" : "Completed cycles"} ({budget.usable.toFixed(2)} Ah {es ? "útiles" : "usable"})
              </span>
            </div>
            <div>
              {budget.watts.toFixed(1)} <small>W</small>
              <span>{es ? "Demanda media del ciclo" : "Mean cycle demand"}</span>
            </div>
            <div>
              {thermal.hours.toFixed(2)} <small>h</small>
              <span>
                {es ? "Calentamiento sensible" : "Sensible warm-up"} ({(thermal.joules / 1000).toFixed(0)} kJ)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
