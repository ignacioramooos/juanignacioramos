import {
  ArrowCounterClockwise,
  ArrowLineDown,
  ArrowsClockwise,
  CornersIn,
  CornersOut,
  Eye,
  EyeSlash,
  Minus,
  Plus,
  Question,
  Scan,
  Tag,
} from "@phosphor-icons/react";
import { useLanguage } from "@/i18n/LanguageContext";
import { PARTS, WATER_STEPS, type PartId } from "./metadata";

interface DhscWorkbenchProps {
  viewHostRef: React.RefObject<HTMLDivElement>;
  stageRef: React.RefObject<HTMLDivElement>;
  loading: boolean;
  webglError: boolean;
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
  onSelectWaterStep: (step: number | null) => void;
  onExplodeChange: (pct: number) => void;
  onTogglePlay: () => void;
  onRestore: () => void;
  onResetCamera: () => void;
  onTopView: () => void;
  onZoom: (factor: number) => void;
  onToggleSpin: () => void;
  onToggleLabels: () => void;
  onToggleFullscreen: () => void;
  onOpenHelp: () => void;
  onJumpToNotes: (sectionId: string) => void;
  onJumpToPhotos: () => void;
}

export function DhscWorkbench({
  viewHostRef,
  stageRef,
  loading,
  webglError,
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
  onSelectWaterStep,
  onExplodeChange,
  onTogglePlay,
  onRestore,
  onResetCamera,
  onTopView,
  onZoom,
  onToggleSpin,
  onToggleLabels,
  onToggleFullscreen,
  onOpenHelp,
  onJumpToNotes,
  onJumpToPhotos,
}: DhscWorkbenchProps) {
  const es = useLanguage().lang === "es";
  const waterActive = waterStep !== null;
  const hideExplode = !!focus && !["body", "condenser", "cooling"].includes(focus);

  return (
    <div id="dhsc-workbench" className="bench-grid">
      <div className="bench-title">
        <p className="instrument-label">DHS-C / TALLERINE 2026 · R2 MODEL</p>
        <h2>{es ? "Destilador solar híbrido" : "Hybrid solar distiller"}</h2>
        <p>
          {es
            ? "Prototipo de Grupo Homo Rodantes (UdelaR) que combina evaporación solar, condensación termoeléctrica y un controlador R2 propuesto. Separá las capas o seguí la ruta del agua."
            : "Built by Grupo Homo Rodantes (UdelaR), pairing solar evaporation with active thermoelectric condensation and a proposed R2 controller. Separate the assembly or trace the water path."}
        </p>

        <div className="dhsc-submodes" role="tablist" aria-label={es ? "Modo de inspección" : "Inspection mode"}>
          <button
            type="button"
            role="tab"
            aria-selected={!waterActive}
            aria-pressed={!waterActive}
            onClick={() => onSelectWaterStep(null)}
          >
            {es ? "Ensamble (07)" : "Assembly (07)"}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={waterActive}
            aria-pressed={waterActive}
            onClick={() => onSelectWaterStep(waterActive ? null : 0)}
          >
            {es ? "Ruta del agua (04)" : "Water path (04)"}
          </button>
        </div>
      </div>

      {/* 3D Canvas Stage */}
      <div className="assembly" ref={stageRef}>
        <div className="relative dhsc-stage">
          <div className="dhsc-canvas-host" ref={viewHostRef}>
            {loading && (
              <div className="dhsc-loading">
                {es ? "Cargando modelo 3D…" : "Loading 3D model…"}
              </div>
            )}
            {webglError && (
              <div className="dhsc-loading">
                {es
                  ? "WebGL 2 no disponible en este navegador. Podés explorar los simuladores, el PCB y la bitácora más abajo."
                  : "WebGL 2 is required for the 3D model. The simulators, PCB inspector, and build log below remain interactive."}
              </div>
            )}
          </div>

          <div className="dhsc-stage-toolbar">
            <div className="dhsc-tool-group">
              <button
                type="button"
                title={es ? "Restablecer cámara" : "Reset camera"}
                aria-label={es ? "Restablecer cámara" : "Reset camera"}
                onClick={onResetCamera}
              >
                <Scan size={16} />
              </button>
              <button
                type="button"
                title={es ? "Vista superior" : "Top view"}
                aria-label={es ? "Vista superior" : "Top view"}
                onClick={onTopView}
              >
                <ArrowLineDown size={16} />
              </button>
              <button
                type="button"
                title={es ? "Acercar" : "Zoom in"}
                aria-label={es ? "Acercar" : "Zoom in"}
                onClick={() => onZoom(1.23)}
              >
                <Plus size={16} />
              </button>
              <button
                type="button"
                title={es ? "Alejar" : "Zoom out"}
                aria-label={es ? "Alejar" : "Zoom out"}
                onClick={() => onZoom(1 / 1.23)}
              >
                <Minus size={16} />
              </button>
            </div>
            <div className="dhsc-tool-group">
              <button
                type="button"
                aria-pressed={spinning}
                title={es ? "Rotación automática" : "Turntable"}
                aria-label={es ? "Rotación automática" : "Turntable"}
                onClick={onToggleSpin}
              >
                <ArrowsClockwise size={16} />
              </button>
              <button
                type="button"
                aria-pressed={labelsOn}
                title={es ? "Etiquetas 3D" : "Part labels"}
                aria-label={es ? "Etiquetas 3D" : "Part labels"}
                onClick={onToggleLabels}
              >
                <Tag size={16} />
              </button>
              <button
                type="button"
                title={es ? "Ayuda de controles" : "Viewer controls"}
                aria-label={es ? "Ayuda de controles" : "Viewer controls"}
                onClick={onOpenHelp}
              >
                <Question size={16} />
              </button>
              <button
                type="button"
                title={fullscreen ? (es ? "Salir de pantalla completa" : "Exit full screen") : (es ? "Pantalla completa" : "Full screen")}
                aria-label={fullscreen ? "Exit full screen" : "Full screen"}
                onClick={onToggleFullscreen}
              >
                {fullscreen ? <CornersIn size={16} /> : <CornersOut size={16} />}
              </button>
            </div>
          </div>
        </div>

        {/* Transport & Explode Slider (matches Pendulum & CondenserView rhythm) */}
        {!waterActive && !hideExplode && (
          <div className="transport mt-5">
            <button type="button" className="run" onClick={onTogglePlay}>
              {playing
                ? es
                  ? "Pausa"
                  : "Pause"
                : explodePct >= 99
                  ? es
                    ? "Cerrar"
                    : "Close"
                  : es
                    ? "Separar"
                    : "Explode"}
            </button>
            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={explodePct}
              aria-label={es ? "Separación del ensamble" : "Assembly separation"}
              aria-valuetext={`${explodePct}%`}
              onChange={(e) => onExplodeChange(Number(e.target.value))}
            />
            <span className="font-mono text-xs tabular-nums w-10 text-right">{explodePct}%</span>
            <button
              type="button"
              className="p-2 text-muted-foreground hover:text-foreground"
              title={es ? "Restaurar ensamble" : "Restore assembly"}
              aria-label={es ? "Restaurar ensamble" : "Restore assembly"}
              onClick={onRestore}
            >
              <ArrowCounterClockwise size={17} />
            </button>
          </div>
        )}

        <div className="assembly-hint mt-2">
          <span>
            {es
              ? "Arrastrá para rotar · Botón derecho para mover · Doble clic para aislar · Esc restablece"
              : "Drag to orbit · Right-drag to pan · Double-click to isolate · Esc resets"}
          </span>
          <button type="button" onClick={onJumpToPhotos}>
            {es ? "Ver fotos del prototipo ↓" : "Prototype photos ↓"}
          </button>
        </div>
      </div>

      {/* Left Column Accordion: 7 Subsystems or 4 Water Path Stages */}
      <div className="layers">
        {!waterActive
          ? PARTS.map((part, i) => {
              const expanded = focus === part.id;
              const isHidden = hiddenParts.has(part.id);
              const name = es ? part.nameEs : part.name;
              const desc = es ? part.descriptionEs : part.description;

              return (
                <div key={part.id} className={isHidden ? "dhsc-layer-muted" : ""}>
                  <div className="dhsc-layer-row">
                    <button
                      type="button"
                      className="dhsc-layer-main"
                      aria-expanded={expanded}
                      onClick={() => onSelectPart(expanded ? null : part.id)}
                    >
                      <span>0{i + 1}</span>
                      {name}
                      <span>{expanded ? "−" : "+"}</span>
                    </button>
                    <button
                      type="button"
                      className="dhsc-layer-eye"
                      aria-label={(isHidden ? (es ? "Mostrar " : "Show ") : (es ? "Ocultar " : "Hide ")) + name}
                      title={isHidden ? (es ? "Mostrar" : "Show") : (es ? "Ocultar" : "Hide")}
                      onClick={() => onToggleHidden(part.id)}
                    >
                      {isHidden ? <EyeSlash size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {expanded && (
                    <div className="dhsc-layer-body">
                      <p>{desc}</p>
                      <div className="dhsc-layer-actions">
                        <button type="button" onClick={() => onJumpToNotes(part.section)}>
                          {part.id === "board"
                            ? es
                              ? "Inspeccionar PCB R2 ↓"
                              : "Inspect R2 PCB ↓"
                            : es
                              ? "Notas de ingeniería ↓"
                              : "Engineering notes ↓"}
                        </button>
                        <button type="button" onClick={() => onSelectPart(null)}>
                          {es ? "Ver ensamble completo" : "Full assembly"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          : WATER_STEPS.map((step, i) => {
              const expanded = waterStep === i;
              return (
                <div key={step.title}>
                  <div className="dhsc-layer-row">
                    <button
                      type="button"
                      className="dhsc-layer-main"
                      aria-expanded={expanded}
                      onClick={() => onSelectWaterStep(i)}
                    >
                      <span style={expanded ? { color: step.color } : undefined}>0{i + 1}</span>
                      {es ? step.titleEs : step.title}
                      <span>{expanded ? "−" : "+"}</span>
                    </button>
                  </div>
                  {expanded && (
                    <div className="dhsc-layer-body">
                      <p>{es ? step.descriptionEs : step.description}</p>
                      <div className="dhsc-layer-actions">
                        {i > 0 && (
                          <button type="button" onClick={() => onSelectWaterStep(i - 1)}>
                            ← {es ? "Anterior" : "Previous"}
                          </button>
                        )}
                        {i < WATER_STEPS.length - 1 ? (
                          <button type="button" onClick={() => onSelectWaterStep(i + 1)}>
                            {es ? "Siguiente etapa" : "Next stage"} →
                          </button>
                        ) : (
                          <button type="button" onClick={() => onSelectWaterStep(null)}>
                            {es ? "Finalizar recorrido" : "Finish tour"}
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
      </div>
    </div>
  );
}
