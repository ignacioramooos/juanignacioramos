import { useMemo, useState } from "react";
import { ArrowUp, DownloadSimple } from "@phosphor-icons/react";
import pcbText from "./data/DHS-C-R2.kicad_pcb?raw";
import componentText from "./data/components.csv?raw";
import pinText from "./data/pins.csv?raw";
import powerPathSvg from "./data/power-path.svg?raw";
import routes from "./data/routes.json";
import { parts, padList } from "./engine/board.js";
import { FIRMWARE_STATES } from "./metadata";

type InspectorMode = "component" | "sequence";
type LayerView = "all" | 0 | 2 | 1;

interface BoardPart {
  ref: string;
  type: string;
  value: string;
  x: number;
  y: number;
  w: number;
  h: number;
  pads: [string, number, number][];
}

const typedParts = parts as BoardPart[];

const QUICK_REFS = ["K1", "K2", "K3", "K4", "K5", "K6", "U1", "U2", "M1", "M2", "J7", "J8"];

export function DhscPcbBench({
  es,
  onLocateIn3D,
}: {
  es: boolean;
  onLocateIn3D: () => void;
}) {
  const [mode, setMode] = useState<InspectorMode>("component");
  const [layer, setLayer] = useState<LayerView>("all");
  const [inspectRef, setInspectRef] = useState("K1");
  const [stateIdx, setStateIdx] = useState(4); // Default sequence view: Active condensation

  const downloads = useMemo(() => {
    const pcbUrl = URL.createObjectURL(new Blob([pcbText], { type: "application/octet-stream" }));
    const compUrl = URL.createObjectURL(new Blob([componentText], { type: "text/csv" }));
    const pinUrl = URL.createObjectURL(new Blob([pinText], { type: "text/csv" }));
    const diagramUrl = URL.createObjectURL(new Blob([powerPathSvg], { type: "image/svg+xml" }));
    return { pcbUrl, compUrl, pinUrl, diagramUrl };
  }, []);

  const selectedPart = typedParts.find((p) => p.ref === inspectRef) ?? typedParts[0];
  const fwState = FIRMWARE_STATES[stateIdx];

  const activeNets = useMemo(() => {
    if (mode === "sequence") return new Set(fwState.activeNets);
    return new Set(selectedPart ? selectedPart.pads.map((a) => a[0]) : []);
  }, [mode, fwState, selectedPart]);

  const activeRefs = useMemo(() => {
    if (mode === "sequence") return new Set(fwState.activeRefs);
    return new Set(selectedPart ? [selectedPart.ref] : []);
  }, [mode, fwState, selectedPart]);

  const visibleTracks = useMemo(() => {
    if (layer === "all") return routes.tracks;
    return routes.tracks.filter((t) => t.layer === layer);
  }, [layer]);

  return (
    <section id="pcb" className="dhsc-section">
      <div className="dhsc-section-head">
        <div>
          <p className="instrument-label">
            03 / {es ? "PROPUESTA ELECTRÓNICA · PORTADORA R2 (200 × 140 MM)" : "ELECTRONICS PROPOSAL · R2 CARRIER (200 × 140 MM)"}
          </p>
          <h2>{es ? "Controlador R2 e inspector de pistas" : "Custom R2 controller & net inspector"}</h2>
        </div>
        <p className="dhsc-lead">
          {es
            ? "Reemplaza la placa manual en micarta por una portadora KiCad de 4 capas: transferencia sin carga entre bancos (K1), diodo-OR auxiliar (D1/D2 → M2), seis canales ULN2803A y permisos físicos en serie para calentadores (J7) y caudal Peltier (J8)."
            : "Replaces the hand-wired micarta board with a 4-layer KiCad carrier: break-before-make bank transfer (K1), diode-OR logic supply (D1/D2 → M2), six ULN2803A channels, and hardwired coil interlocks for immersion (J7) and block flow (J8)."}
        </p>
      </div>

      {/* Mode & Layer Controls */}
      <div className="dhsc-pcb-bar">
        <div className="dhsc-presets !border-0 !py-0">
          <button
            type="button"
            aria-pressed={mode === "component"}
            onClick={() => setMode("component")}
          >
            {es ? "Inspeccionar componente" : "Inspect component"}
          </button>
          <button
            type="button"
            aria-pressed={mode === "sequence"}
            onClick={() => setMode("sequence")}
          >
            {es ? "Simular secuencia R2 (05)" : "Simulate R2 states (05)"}
          </button>
        </div>

        <div className="dhsc-layer-pills" role="group" aria-label={es ? "Capas de cobre" : "Copper layers"}>
          {(
            [
              ["all", es ? "Todas" : "All layers"],
              [0, es ? "F.Cu (Sup.)" : "Front Cu"],
              [2, es ? "In2.Cu" : "Inner Cu"],
              [1, es ? "B.Cu (Inf.)" : "Back Cu"],
            ] as const
          ).map(([val, label]) => (
            <button
              key={String(val)}
              type="button"
              aria-pressed={layer === val}
              onClick={() => setLayer(val)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="dhsc-pcb-grid">
        {/* Interactive PCB Canvas */}
        <div className="dhsc-pcb-board-wrap">
          <svg
            className="dhsc-pcb-svg"
            viewBox="-2 -2 204 144"
            role="img"
            aria-label={es ? "Ruteo y componentes de la placa R2" : "Proposed R2 PCB routing and components"}
          >
            <rect x="0" y="0" width="200" height="140" rx="3" fill="#052923" stroke="#1d6a5e" strokeWidth="0.45" />
            {[[5, 5], [195, 5], [5, 135], [195, 135]].map(([hx, hy]) => (
              <circle key={`${hx}-${hy}`} cx={hx} cy={hy} r="1.9" fill="#021714" stroke="#8abeb5" strokeWidth="0.5" />
            ))}

            {visibleTracks.map((t, idx) => {
              const lit = activeNets.has(t.net);
              const baseStroke =
                t.layer === 0 ? "#3da595" : t.layer === 2 ? "#2b7e96" : "#247064";
              const baseOpacity =
                lit ? 1 : layer === "all" && t.layer !== 0 ? 0.34 : 0.62;
              return (
                <path
                  key={idx}
                  d={`M${t.from.join(" ")} L${t.to.join(" ")}`}
                  stroke={lit ? "#ffd384" : baseStroke}
                  strokeOpacity={baseOpacity}
                  strokeWidth={t.width}
                  strokeLinecap="round"
                />
              );
            })}

            {typedParts.map((a) => {
              const highlighted = activeRefs.has(a.ref);
              return (
                <g
                  key={a.ref}
                  data-ref={a.ref}
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    setMode("component");
                    setInspectRef(a.ref);
                  }}
                >
                  <rect
                    x={a.x - a.w / 2}
                    y={a.y - a.h / 2}
                    width={a.w}
                    height={a.h}
                    fill={highlighted ? "#19c0a8" : "#074943"}
                    fillOpacity={highlighted ? 0.72 : 0.56}
                    stroke={highlighted ? "#ffd384" : "#b3dcd5"}
                    strokeWidth={highlighted ? 0.35 : 0.18}
                    rx={0.6}
                  />
                  <text
                    x={a.x}
                    y={a.y + 0.8}
                    fill="#ffffff"
                    textAnchor="middle"
                    fontSize={2.35}
                    fontFamily="ui-monospace, monospace"
                  >
                    {a.ref}
                  </text>
                </g>
              );
            })}

            {[...padList, ...routes.vias].map((a, idx) => {
              const lit = activeNets.has(a.net);
              return (
                <circle
                  key={idx}
                  cx={a.x}
                  cy={a.y}
                  r={(a.diameter || 1) * 0.46}
                  fill={lit ? "#ffbf55" : "#bfd6d2"}
                  fillOpacity={lit ? 1 : 0.78}
                  pointerEvents="none"
                />
              );
            })}
          </svg>

          <div className="dhsc-pcb-quick">
            {QUICK_REFS.map((ref) => (
              <button
                key={ref}
                type="button"
                aria-pressed={mode === "component" && inspectRef === ref}
                onClick={() => {
                  setMode("component");
                  setInspectRef(ref);
                }}
              >
                {ref}
              </button>
            ))}
            <button
              type="button"
              className="ml-auto dhsc-locate-3d"
              onClick={onLocateIn3D}
            >
              {es ? "Ver placa en 3D" : "Locate in 3D"} <ArrowUp size={13} />
            </button>
          </div>
        </div>

        {/* Right Readout Column: Component Inspector OR Firmware State Sequence */}
        <div className="dhsc-pcb-panel">
          {mode === "component" ? (
            <>
              <div className="dhsc-pcb-select-row">
                <label htmlFor="dhsc-part-select" className="instrument-label">
                  {es ? "Componente seleccionado" : "Selected footprint"}
                </label>
                <select
                  id="dhsc-part-select"
                  value={inspectRef}
                  onChange={(e) => setInspectRef(e.target.value)}
                >
                  {typedParts.map((p) => (
                    <option key={p.ref} value={p.ref}>
                      {p.ref} · {p.value}
                    </option>
                  ))}
                </select>
              </div>

              <div className="dhsc-part-meta">
                <div>
                  <span>{es ? "Referencia" : "Reference"}</span>
                  <strong>{selectedPart.ref}</strong>
                </div>
                <div>
                  <span>{es ? "Función" : "Function"}</span>
                  <strong>{selectedPart.value}</strong>
                </div>
                <div>
                  <span>{es ? "Envolvente" : "Envelope"}</span>
                  <strong>
                    {selectedPart.w.toFixed(1)}×{selectedPart.h.toFixed(1)} mm
                  </strong>
                </div>
              </div>

              <div className="dhsc-pin-grid" aria-label={es ? "Asignación de pines" : "Pin assignments"}>
                {selectedPart.pads.map(([net], idx) => (
                  <div key={idx} className="dhsc-pin-chip">
                    <span>#{idx + 1}</span>
                    <code>{net}</code>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="dhsc-seq-list">
              <p className="instrument-label mb-2">
                {es ? "Estados del controlador R2" : "R2 operating states"}
              </p>
              {FIRMWARE_STATES.map((st, idx) => {
                const active = idx === stateIdx;
                return (
                  <button
                    key={st.id}
                    type="button"
                    className={`dhsc-seq-item ${active ? "is-active" : ""}`}
                    aria-pressed={active}
                    onClick={() => setStateIdx(idx)}
                  >
                    <div className="flex justify-between items-baseline gap-2 w-full">
                      <strong>{es ? st.nameEs : st.name}</strong>
                      <code className="text-xs">{st.pins}</code>
                    </div>
                    {active && (
                      <>
                        <span className="dhsc-seq-relays">{st.relays}</span>
                        <p>{es ? st.summaryEs : st.summary}</p>
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* CAD & Schedule Exports */}
          <div className="dhsc-export-row">
            <a href={downloads.pcbUrl} download="DHS-C-R2.kicad_pcb">
              <DownloadSimple size={15} /> KiCad PCB
            </a>
            <a href={downloads.pinUrl} download="pins.csv">
              <DownloadSimple size={15} /> pins.csv
            </a>
            <a href={downloads.compUrl} download="components.csv">
              <DownloadSimple size={15} /> BOM.csv
            </a>
          </div>
        </div>
      </div>

      {/* Expandable Functional Power-Path Diagram */}
      <details className="dhsc-disclosure">
        <summary>
          {es
            ? "Esquema funcional de potencia e interbloqueos (power-path.svg)"
            : "Functional power-path & hardware interlock schematic"}
        </summary>
        <div className="py-6">
          <a
            href={downloads.diagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="dhsc-power-svg-wrap"
          >
            <img
              src={downloads.diagramUrl}
              alt={
                es
                  ? "Diagrama funcional de potencia R2 e interfaces de control"
                  : "R2 power paths and controller interfaces"
              }
            />
          </a>
        </div>
      </details>
    </section>
  );
}
