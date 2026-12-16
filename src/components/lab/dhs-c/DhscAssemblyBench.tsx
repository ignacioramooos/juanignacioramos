import type { RefObject } from "react";
import {
  ArrowLineDown,
  ArrowRight,
  ArrowsClockwise,
  CaretLeft,
  CaretRight,
  CornersIn,
  CornersOut,
  Eye,
  EyeSlash,
  Minus,
  Plus,
  SelectionSlash,
  Tag,
} from "@phosphor-icons/react";
import { RotateCcw } from "@/components/icons";
import {
  ASSEMBLY_METRICS,
  PARTS,
  WATER_STEPS,
  type PartId,
  type TelemetryMetric,
} from "./metadata";

interface DhscAssemblyBenchProps {
  es: boolean;
  stageRef: RefObject<HTMLDivElement>;
  viewHostRef: RefObject<HTMLDivElement>;
  loading: boolean;
  webglFallback: boolean;
  focus: PartId | null;
  waterStep: number | null;
  hiddenParts: Set<PartId>;
  explodePct: number;
  playing: boolean;
  spinning: boolean;
  labelsOn: boolean;
  fullscreen: boolean;
  onSelectPart: (id: PartId | null) => void;
  onToggleHidden: (id: PartId) => void;
  onWaterStep: (idx: number | null) => void;
  onExplodeChange: (pct: number) => void;
  onTogglePlay: () => void;
  onRestore: () => void;
  onResetCamera: () => void;
  onTopView: () => void;
  onZoom: (factor: number) => void;
  onToggleSpin: () => void;
  onToggleLabels: () => void;
  onToggleFullscreen: () => void;
  onOpenChapter: (sectionId: string) => void;
}

function Schematic2D({
  es,
  focus,
  explodePct,
  hiddenParts,
  waterStep,
  onSelectPart,
}: {
  es: boolean;
  focus: PartId | null;
  explodePct: number;
  hiddenParts: Set<PartId>;
  waterStep: number | null;
  onSelectPart: (id: PartId | null) => void;
}) {
  const s = explodePct / 100;
  const hi = (id: PartId) =>
    focus === id ? "var(--signal)" : "currentColor";
  const op = (id: PartId) =>
    hiddenParts.has(id) ? 0.12 : focus && focus !== id ? 0.28 : 0.85;

  return (
    <svg
      viewBox="0 0 640 400"
      className="dhsc-schematic"
      role="img"
      aria-label={es ? "Esquema seccional del destilador DHS-C" : "DHS-C distiller cross-section schematic"}
    >
      {/* 07 Housing & Lid */}
      <g
        opacity={op("body")}
        stroke={hi("body")}
        fill="none"
        style={{ cursor: "pointer" }}
        onClick={() => onSelectPart(focus === "body" ? null : "body")}
      >
        <rect x="86" y={168 - s * 22} width="468" height="10" rx="2" strokeWidth="1.5" />
        <path d="M96 182 L106 348 L534 348 L544 182" strokeWidth="1.6" />
        <text x="530" y={160 - s * 22} fontSize="10" textAnchor="end" fill="currentColor" stroke="none" className="font-mono">
          07 {es ? "CARCASA 20 L" : "20 L SHELL"}
        </text>
      </g>

      {/* 01 Condenser Head */}
      <g
        transform={`translate(0, ${-s * 68})`}
        opacity={op("condenser")}
        stroke={hi("condenser")}
        fill="none"
        style={{ cursor: "pointer" }}
        onClick={() => onSelectPart(focus === "condenser" ? null : "condenser")}
      >
        <polygon points="118,158 192,72 266,158" strokeWidth="1.8" fill="currentColor" fillOpacity="0.07" />
        <polyline points="134,154 192,88 250,154" strokeWidth="1.4" strokeDasharray="3 2" />
        <text x="192" y="60" fontSize="10" textAnchor="middle" fill="currentColor" stroke="none" className="font-mono">
          01 {es ? "CONDENSADOR v12" : "v12 CONDENSER"}
        </text>
      </g>

      {/* 02 Cooling Loop */}
      <g
        transform={`translate(0, ${-s * 42})`}
        opacity={op("cooling")}
        stroke={waterStep === 0 ? "#0067eb" : hi("cooling")}
        fill="none"
        style={{ cursor: "pointer" }}
        onClick={() => onSelectPart(focus === "cooling" ? null : "cooling")}
      >
        <rect x="138" y="102" width="18" height="22" strokeWidth="1.6" />
        <rect x="228" y="102" width="18" height="22" strokeWidth="1.6" />
        <path d="M246 113 C296 113, 304 304, 344 304" strokeWidth="1.5" strokeDasharray="4 3" />
        <path d="M138 113 C106 113, 114 226, 134 226" strokeWidth="1.5" strokeDasharray="4 3" />
      </g>

      {/* 03 Solar Basin */}
      <g
        transform={`translate(0, ${-s * 12})`}
        opacity={op("basin")}
        stroke={waterStep === 2 ? "#d96208" : hi("basin")}
        fill="none"
        style={{ cursor: "pointer" }}
        onClick={() => onSelectPart(focus === "basin" ? null : "basin")}
      >
        <rect x="256" y="212" width="268" height="24" strokeWidth="1.6" fill="currentColor" fillOpacity="0.09" />
        <line x1="256" y1="238" x2="524" y2="238" strokeWidth="2.4" />
        <text x="390" y="228" fontSize="10" textAnchor="middle" fill="currentColor" stroke="none" className="font-mono">
          03 {es ? "CUBETA SOLAR" : "SOLAR BASIN"}
        </text>
      </g>

      {/* 04 Water Chambers */}
      <g
        opacity={op("chambers")}
        stroke={waterStep === 1 || waterStep === 3 ? "var(--signal)" : hi("chambers")}
        fill="none"
        style={{ cursor: "pointer" }}
        onClick={() => onSelectPart(focus === "chambers" ? null : "chambers")}
      >
        <rect x="114" y="192" width="44" height="144" strokeWidth="1.4" />
        <rect x="162" y="192" width="46" height="144" strokeWidth="1.5" fill="currentColor" fillOpacity="0.06" />
        <rect x="212" y="192" width="40" height="144" strokeWidth="1.4" />
        <circle cx="185" cy="304" r="7" strokeWidth="1.5" />
        <text x="185" y="366" fontSize="10" textAnchor="middle" fill="currentColor" stroke="none" className="font-mono">
          04 {es ? "3 CÁMARAS" : "3 WELLS"}
        </text>
      </g>

      {/* 05 Power & Pump */}
      <g
        transform={`translate(0, ${s * 24})`}
        opacity={op("power")}
        stroke={hi("power")}
        fill="none"
        style={{ cursor: "pointer" }}
        onClick={() => onSelectPart(focus === "power" ? null : "power")}
      >
        <rect x="272" y="274" width="66" height="58" strokeWidth="1.6" />
        <rect x="346" y="290" width="42" height="42" rx="6" strokeWidth="1.6" />
        <text x="305" y="307" fontSize="10" textAnchor="middle" fill="currentColor" stroke="none" className="font-mono">
          05 12V×2
        </text>
      </g>

      {/* 06 Control PCB */}
      <g
        transform={`translate(${s * 26}, ${s * 36})`}
        opacity={op("board")}
        stroke={hi("board")}
        fill="none"
        style={{ cursor: "pointer" }}
        onClick={() => onSelectPart(focus === "board" ? null : "board")}
      >
        <rect x="404" y="278" width="114" height="54" rx="3" strokeWidth="1.8" fill="currentColor" fillOpacity="0.08" />
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <rect key={k} x={413 + k * 17} y="286" width="12" height="14" strokeWidth="1.1" />
        ))}
        <text x="461" y="322" fontSize="10" textAnchor="middle" fill="currentColor" stroke="none" className="font-mono">
          06 R2 PCB
        </text>
      </g>
    </svg>
  );
}

export function DhscAssemblyBench({
  es,
  stageRef,
  viewHostRef,
  loading,
  webglFallback,
  focus,
  waterStep,
  hiddenParts,
  explodePct,
  playing,
  spinning,
  labelsOn,
  fullscreen,
  onSelectPart,
  onToggleHidden,
  onWaterStep,
  onExplodeChange,
  onTogglePlay,
  onRestore,
  onResetCamera,
  onTopView,
  onZoom,
  onToggleSpin,
  onToggleLabels,
  onToggleFullscreen,
  onOpenChapter,
}: DhscAssemblyBenchProps) {
  const activePart = focus ? PARTS.find((p) => p.id === focus) ?? null : null;
  const activeWater = waterStep !== null ? WATER_STEPS[waterStep] : null;
  const cutaway = hiddenParts.has("body");

  const metrics: TelemetryMetric[] = activePart
    ? activePart.metrics
    : activeWater
      ? [
          {
            value: `0${(waterStep ?? 0) + 1} / 04`,
            label: activeWater.title,
            labelEs: activeWater.titleEs,
          },
          {
            value: activeWater.metric,
            label: activeWater.metricLabel,
            labelEs: activeWater.metricLabelEs,
          },
        ]
      : ASSEMBLY_METRICS;

  const runLabel = playing
    ? es
      ? "Pausa"
      : "Pause"
    : explodePct >= 99
      ? es
        ? "Armar"
        : "Assemble"
      : explodePct > 0
        ? es
          ? "Expandir"
          : "Expand"
        : es
          ? "Despiece"
          : "Disassemble";

  const statusText = webglFallback
    ? es
      ? "Esquema en 2D · Tocá un subsistema o usá el deslizador de despiece"
      : "2D schematic · Select any subsystem or drag the separation slider"
    : activePart
      ? `${es ? "Aislado" : "Isolated"}: ${es ? activePart.nameEs : activePart.name} · ${
          es ? "Esc o clic nuevamente para ver todo el ensamble" : "Press Esc or click again for full assembly"
        }`
      : activeWater
        ? `${es ? "Ruta del agua" : "Water path"} 0${(waterStep ?? 0) + 1}/04 · ${
            es ? activeWater.titleEs : activeWater.title
          }`
        : es
          ? "Arrastrá o usá las flechas para girar · Doble clic en una pieza para aislarla"
          : "Drag or use arrow keys to rotate · Double-click any part to isolate";

  return (
    <section id="assembly" className="bench-grid dhsc-bench-grid">
      {/* Editorial introduction + live telemetry */}
      <div className="bench-title dhsc-bench-intro">
        <p className="instrument-label">
          01 / DHS-C · {es ? "GRUPO HOMO RODANTES · UDELAR" : "GRUPO HOMO RODANTES · UDELAR"}
        </p>
        <h2>{es ? "Destilador solar híbrido" : "Hybrid solar distiller"}</h2>
        <p>
          {es
            ? "Una cubeta solar negra evapora agua salina mientras dos celdas Peltier refrigeradas por agua enfrían las pendientes de aluminio bajo el punto de rocío. Exterior fiel al prototipo de taller; interior con la placa R2 propuesta."
            : "A shallow black basin evaporates saline water under sunlight while two water-cooled Peltier modules chill sloped aluminum plates below the dew point — retaining the real workshop exterior around the proposed R2 controller."}
        </p>

        <div className="readouts dhsc-readouts" aria-live="polite">
          {metrics.map((m) => (
            <div key={m.label}>
              <span>{es ? m.labelEs : m.label}</span>
              {m.value} {m.unit && <small>{m.unit}</small>}
            </div>
          ))}
        </div>
      </div>

      {/* Frameless 3D Drafting Stage + Native Portfolio Transport */}
      <div
        ref={stageRef}
        className={`assembly dhsc-assembly-stage ${fullscreen ? "is-fullscreen" : ""}`}
      >
        <div className="dhsc-stage-toolbar">
          <div className="dhsc-tool-cluster">
            <button
              type="button"
              aria-pressed={cutaway}
              onClick={() => onToggleHidden("body")}
              title={es ? "Ocultar carcasa exterior para ver el interior" : "Peel outer shell to inspect interior"}
            >
              <SelectionSlash size={15} />
              <span>{es ? "Corte interior" : "Cutaway"}</span>
            </button>
            {!webglFallback && (
              <>
                <button
                  type="button"
                  onClick={onTopView}
                  title={es ? "Vista superior" : "Top view"}
                >
                  <ArrowLineDown size={15} />
                  <span className="hidden sm:inline">{es ? "Superior" : "Top"}</span>
                </button>
                <button
                  type="button"
                  aria-pressed={spinning}
                  onClick={onToggleSpin}
                  title={es ? "Rotación continua" : "Turntable"}
                >
                  <ArrowsClockwise size={15} />
                  <span className="hidden sm:inline">{es ? "Girar" : "Orbit"}</span>
                </button>
                <button
                  type="button"
                  aria-pressed={labelsOn}
                  onClick={onToggleLabels}
                  title={es ? "Etiquetas 3D" : "Part labels"}
                  aria-label={es ? "Etiquetas" : "Part labels"}
                >
                  <Tag size={15} />
                </button>
              </>
            )}
          </div>

          <div className="dhsc-tool-cluster">
            {!webglFallback && (
              <>
                <button
                  type="button"
                  onClick={() => onZoom(1.23)}
                  aria-label={es ? "Acercar" : "Zoom in"}
                  title={es ? "Acercar" : "Zoom in"}
                >
                  <Plus size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => onZoom(1 / 1.23)}
                  aria-label={es ? "Alejar" : "Zoom out"}
                  title={es ? "Alejar" : "Zoom out"}
                >
                  <Minus size={15} />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onResetCamera}
              aria-label={es ? "Restablecer vista" : "Reset view"}
              title={es ? "Restablecer vista" : "Reset view"}
            >
              <RotateCcw size={16} />
            </button>
            {!webglFallback && (
              <button
                type="button"
                onClick={onToggleFullscreen}
                aria-label={
                  fullscreen
                    ? es
                      ? "Salir de pantalla completa"
                      : "Exit full screen"
                    : es
                      ? "Pantalla completa"
                      : "Full screen"
                }
                title={fullscreen ? (es ? "Salir" : "Exit") : es ? "Pantalla completa" : "Full screen"}
              >
                {fullscreen ? <CornersIn size={16} /> : <CornersOut size={16} />}
              </button>
            )}
          </div>
        </div>

        <div className="relative dhsc-drafting-field">
          <div
            ref={viewHostRef}
            className="dhsc-view-host"
            hidden={webglFallback}
          />
          {loading && !webglFallback && (
            <div className="dhsc-stage-overlay">
              {es ? "Cargando geometría CAD y texturas…" : "Loading CAD geometry and textures…"}
            </div>
          )}
          {webglFallback && (
            <Schematic2D
              es={es}
              focus={focus}
              explodePct={explodePct}
              hiddenParts={hiddenParts}
              waterStep={waterStep}
              onSelectPart={onSelectPart}
            />
          )}
        </div>

        <div className="transport dhsc-transport">
          <button
            type="button"
            className="run"
            onClick={onTogglePlay}
            disabled={waterStep !== null}
          >
            {runLabel}
          </button>
          <input
            id="dhsc-explode"
            type="range"
            min={0}
            max={100}
            step={1}
            value={explodePct}
            disabled={waterStep !== null}
            aria-label={es ? "Separación del ensamble" : "Assembly separation"}
            aria-valuetext={`${explodePct}%`}
            onChange={(e) => onExplodeChange(Number(e.target.value))}
          />
          <span className="font-mono text-xs tabular-nums w-10 text-right">
            {explodePct}%
          </span>
          <button
            type="button"
            className="p-2"
            onClick={onRestore}
            aria-label={es ? "Restaurar ensamble" : "Restore assembly"}
            title={es ? "Restaurar ensamble" : "Restore assembly"}
          >
            <RotateCcw size={18} />
          </button>
        </div>

        <p className="flight-note" role="status">
          {statusText}
        </p>
      </div>

      {/* Subsystem & Water-Path Editorial Index */}
      <div className="dhsc-index-col">
        <div className="dhsc-lens-switch" role="tablist" aria-label={es ? "Modo de inspección" : "Inspection mode"}>
          <button
            type="button"
            role="tab"
            aria-selected={waterStep === null}
            aria-pressed={waterStep === null}
            onClick={() => {
              if (waterStep !== null) onWaterStep(null);
            }}
          >
            {es ? "Subsistemas (07)" : "Subsystems (07)"}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={waterStep !== null}
            aria-pressed={waterStep !== null}
            onClick={() => onWaterStep(waterStep === null ? 0 : null)}
          >
            {es ? "Ruta del agua (04)" : "Water path (04)"}
          </button>
        </div>

        {waterStep === null ? (
          <div className="layers dhsc-layers">
            {PARTS.map((part, idx) => {
              const isSelected = focus === part.id;
              const isHidden = hiddenParts.has(part.id);
              const label = es ? part.nameEs : part.name;
              return (
                <div key={part.id} className={isHidden ? "is-muted" : ""}>
                  <div className="dhsc-layer-header">
                    <button
                      type="button"
                      className="dhsc-layer-trigger"
                      aria-expanded={isSelected}
                      onClick={() => onSelectPart(isSelected ? null : part.id)}
                    >
                      <span>0{idx + 1}</span>
                      {label}
                      <span>{isSelected ? "−" : "+"}</span>
                    </button>
                    <button
                      type="button"
                      className="dhsc-eye-toggle"
                      aria-label={
                        (isHidden ? (es ? "Mostrar " : "Show ") : es ? "Ocultar " : "Hide ") + label
                      }
                      title={isHidden ? (es ? "Mostrar" : "Show") : es ? "Ocultar" : "Hide"}
                      onClick={() => onToggleHidden(part.id)}
                    >
                      {isHidden ? <EyeSlash size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {isSelected && (
                    <div className="dhsc-layer-body">
                      <p>{es ? part.descriptionEs : part.description}</p>
                      <button
                        type="button"
                        className="dhsc-inline-jump"
                        onClick={() => onOpenChapter(part.section)}
                      >
                        {es ? "Leer capítulo de ingeniería" : "Read engineering chapter"} <ArrowRight size={14} />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="layers dhsc-layers dhsc-water-layers">
            {WATER_STEPS.map((step, idx) => {
              const active = waterStep === idx;
              return (
                <div key={step.title}>
                  <button
                    type="button"
                    className="dhsc-layer-trigger"
                    aria-expanded={active}
                    onClick={() => onWaterStep(idx)}
                  >
                    <span style={{ color: step.color }}>0{idx + 1}</span>
                    {es ? step.titleEs : step.title}
                    <span>{active ? "●" : "→"}</span>
                  </button>
                  {active && (
                    <div className="dhsc-layer-body">
                      <p>{es ? step.descriptionEs : step.description}</p>
                      <div className="dhsc-water-nav">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => onWaterStep(idx - 1)}
                        >
                          <CaretLeft size={14} /> {es ? "Anterior" : "Previous"}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            idx === WATER_STEPS.length - 1 ? onWaterStep(null) : onWaterStep(idx + 1)
                          }
                        >
                          {idx === WATER_STEPS.length - 1
                            ? es
                              ? "Volver al ensamble"
                              : "Back to assembly"
                            : es
                              ? "Siguiente etapa"
                              : "Next stage"}{" "}
                          <CaretRight size={14} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
