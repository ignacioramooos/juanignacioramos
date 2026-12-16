import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowCounterClockwise,
  ArrowLeft,
  ArrowLineDown,
  ArrowRight,
  ArrowUpRight,
  ArrowsClockwise,
  BatteryMedium,
  BookOpen,
  CaretLeft,
  CaretRight,
  CaretUp,
  CornersIn,
  CornersOut,
  Cpu,
  Cube,
  Drop,
  Eye,
  EyeSlash,
  Images,
  Minus,
  Mouse,
  Package,
  Path,
  Pause,
  Play,
  Plus,
  Question,
  Rows,
  Scan,
  Stack,
  Tag,
  Triangle,
  Waves,
  X,
} from "@phosphor-icons/react";
import { useLanguage } from "@/i18n/LanguageContext";
import { PARTS, PHOTOS, WATER_STEPS, type PartId } from "./metadata";
import { DhscEngineering } from "./DhscEngineering";
import { DhscWorkshop } from "./DhscWorkshop";
import "./dhsc.css";

type ViewerApi = Awaited<ReturnType<typeof import("./engine/scene.js")["scene"]>>;
type TabPage = "explorer" | "engineering" | "workshop";

function PartIcon({ id }: { id: PartId }) {
  switch (id) {
    case "condenser":
      return <Triangle size={17} />;
    case "cooling":
      return <Path size={17} />;
    case "basin":
      return <Waves size={17} />;
    case "chambers":
      return <Rows size={17} />;
    case "power":
      return <BatteryMedium size={17} />;
    case "board":
      return <Cpu size={17} />;
    case "body":
      return <Package size={17} />;
  }
}

export function DhscExplorer() {
  const es = useLanguage().lang === "es";
  const shellRef = useRef<HTMLDivElement>(null);
  const viewHostRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<ViewerApi | null>(null);
  const animRef = useRef<number>(0);

  const [page, setPage] = useState<TabPage>("explorer");
  const [section, setSection] = useState<string>("overview");
  const [loading, setLoading] = useState(true);
  const [webglError, setWebglError] = useState(false);

  const [focus, setFocus] = useState<PartId | null>(null);
  const [waterStep, setWaterStep] = useState<number | null>(null);
  const [hiddenParts, setHiddenParts] = useState<Set<PartId>>(new Set());
  const [partsOpen, setPartsOpen] = useState(() =>
    typeof window !== "undefined" ? !window.matchMedia("(max-width: 760px)").matches : true,
  );
  const [explodePct, setExplodePct] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [labelsOn, setLabelsOn] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);

  const [helpOpen, setHelpOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);

  const explodeRef = useRef(0);
  const focusRef = useRef<PartId | null>(null);

  const stopAnim = useCallback(() => {
    if (animRef.current) {
      cancelAnimationFrame(animRef.current);
      animRef.current = 0;
    }
    setPlaying(false);
  }, []);

  const applyExplode = useCallback((val: number) => {
    const rounded = Math.round(val);
    explodeRef.current = rounded;
    setExplodePct(rounded);
    viewerRef.current?.explode(val / 100);
  }, []);

  const selectPart = useCallback(
    (id: PartId | null) => {
      if (!viewerRef.current) return;
      stopAnim();
      setWaterStep(null);
      viewerRef.current.flow(null);

      const wasUnfocused = !focusRef.current && !!id;
      focusRef.current = id;
      setFocus(id);
      viewerRef.current.select(id);

      if (id) {
        setHiddenParts((prev) => {
          if (!prev.has(id)) return prev;
          const next = new Set(prev);
          next.delete(id);
          return next;
        });
        if (wasUnfocused && id === "condenser" && explodeRef.current === 0) {
          applyExplode(52);
        }
      } else {
        setPartsOpen(
          typeof window !== "undefined" ? !window.matchMedia("(max-width: 760px)").matches : true,
        );
      }
    },
    [applyExplode, stopAnim],
  );

  const explainWater = useCallback(
    (stepIdx: number | null) => {
      if (!viewerRef.current) return;
      if (stepIdx === null || stepIdx < 0 || stepIdx >= WATER_STEPS.length) {
        selectPart(null);
        return;
      }
      stopAnim();
      setWaterStep(stepIdx);
      focusRef.current = null;
      setFocus(null);
      viewerRef.current.hidden.clear();
      setHiddenParts(new Set());
      applyExplode(0);
      viewerRef.current.select(null);
      viewerRef.current.spin(false);
      setSpinning(false);
      viewerRef.current.flow(stepIdx);
    },
    [applyExplode, selectPart, stopAnim],
  );

  // Mount Three.js scene once
  useEffect(() => {
    const host = viewHostRef.current;
    if (!host) return;
    let alive = true;

    const init = async () => {
      try {
        const probe = document.createElement("canvas");
        if (!probe.getContext("webgl2")) {
          if (alive) {
            setWebglError(true);
            setLoading(false);
          }
          return;
        }
        const { scene } = await import("./engine/scene.js");
        if (!alive) return;
        const api = await scene(host, (id: PartId | null) => selectPart(id));
        if (!alive) {
          api.dispose?.();
          return;
        }
        viewerRef.current = api;
        setLoading(false);
      } catch {
        if (alive) {
          setWebglError(true);
          setLoading(false);
        }
      }
    };

    void init();

    return () => {
      alive = false;
      stopAnim();
      viewerRef.current?.dispose?.();
      viewerRef.current = null;
    };
  }, [selectPart, stopAnim]);

  // Pause WebGL render loop when viewing Engineering or Build log
  useEffect(() => {
    viewerRef.current?.pause(page !== "explorer");
    if (page !== "explorer") stopAnim();
  }, [page, stopAnim]);

  // Keyboard shortcuts (Escape, lightbox arrows)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (helpOpen) setHelpOpen(false);
        else if (photoIndex !== null) setPhotoIndex(null);
        else if (page === "explorer" && (focusRef.current || waterStep !== null)) {
          selectPart(null);
        }
      } else if (photoIndex !== null && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        e.preventDefault();
        const delta = e.key === "ArrowLeft" ? -1 : 1;
        setPhotoIndex((prev) =>
          prev === null ? null : (prev + delta + PHOTOS.length) % PHOTOS.length,
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [helpOpen, photoIndex, page, waterStep, selectPart]);

  // Fullscreen state sync
  useEffect(() => {
    const onFs = () => setFullscreen(document.fullscreenElement === shellRef.current);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const togglePlay = () => {
    if (playing) {
      stopAnim();
      return;
    }
    if (!viewerRef.current) return;
    setPlaying(true);
    const initial = explodeRef.current;
    const goal = initial >= 99 ? 0 : 100;
    const begin = performance.now();
    const duration = Math.max(500, Math.abs(initial - goal) * 34);

    const tick = (now: number) => {
      const f = Math.min(1, (now - begin) / duration);
      const eased = 0.5 - 0.5 * Math.cos(Math.PI * f);
      applyExplode(initial + (goal - initial) * eased);
      if (f < 1) {
        animRef.current = requestAnimationFrame(tick);
      } else {
        stopAnim();
      }
    };
    animRef.current = requestAnimationFrame(tick);
  };

  const toggleHidden = (id: PartId) => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    const next = new Set(hiddenParts);
    if (next.has(id)) {
      next.delete(id);
      viewer.hidden.delete(id);
    } else if (next.size < PARTS.length - 1) {
      next.add(id);
      viewer.hidden.add(id);
    }
    setHiddenParts(next);
    viewer.refresh();
  };

  const restoreAssembly = () => {
    if (!viewerRef.current) return;
    stopAnim();
    viewerRef.current.hidden.clear();
    setHiddenParts(new Set());
    applyExplode(0);
    selectPart(null);
    viewerRef.current.spin(false);
    setSpinning(false);
  };

  const toggleFullscreen = () => {
    if (!shellRef.current) return;
    if (document.fullscreenElement === shellRef.current) {
      void document.exitFullscreen();
    } else {
      void shellRef.current.requestFullscreen?.();
    }
  };

  const activePart = focus ? PARTS.find((p) => p.id === focus) : null;
  const hideDock = !!focus && !["body", "condenser", "cooling"].includes(focus);
  const activeStep = waterStep !== null ? WATER_STEPS[waterStep] : null;
  const activePhoto = photoIndex !== null ? PHOTOS[photoIndex] : null;

  return (
    <>
      <div className="dhsc-shell" ref={shellRef}>
        <div className="dhsc-topbar">
          <div className="dhsc-brand">
            <span className="dhsc-dot" aria-hidden="true" />
            <span>DHS-C</span>
            <small className="hidden sm:inline">R2 MODEL · UDELAR</small>
          </div>
          <nav aria-label="DHS-C sections">
            <button
              type="button"
              aria-current={page === "explorer" ? "page" : undefined}
              onClick={() => setPage("explorer")}
            >
              <Cube size={17} />
              <span>{es ? "Explorador 3D" : "3D explorer"}</span>
            </button>
            <button
              type="button"
              aria-current={page === "engineering" ? "page" : undefined}
              onClick={() => setPage("engineering")}
            >
              <BookOpen size={17} />
              <span>{es ? "Ingeniería" : "Engineering"}</span>
            </button>
            <button
              type="button"
              aria-current={page === "workshop" ? "page" : undefined}
              onClick={() => setPage("workshop")}
            >
              <Images size={17} />
              <span>{es ? "Bitácora" : "Build log"}</span>
            </button>
          </nav>
          <div className="dhsc-actions">
            <button
              type="button"
              title={es ? "Controles del visor" : "Viewer controls"}
              aria-label={es ? "Controles del visor" : "Viewer controls"}
              onClick={() => setHelpOpen(true)}
            >
              <Question size={19} />
            </button>
            <span className="dhsc-sep" aria-hidden="true" />
            <button
              type="button"
              title={fullscreen ? (es ? "Salir de pantalla completa" : "Exit full screen") : (es ? "Pantalla completa" : "Full screen")}
              aria-label={fullscreen ? "Exit full screen" : "Full screen"}
              onClick={toggleFullscreen}
            >
              {fullscreen ? <CornersIn size={19} /> : <CornersOut size={19} />}
            </button>
          </div>
        </div>

        {/* 3D Explorer View (kept mounted so WebGL context & camera persist across sub-tab switches) */}
        <section className="dhsc-explorer" hidden={page !== "explorer"}>
          <div className="dhsc-view" ref={viewHostRef}>
            {loading && (
              <div className="dhsc-loading">
                {es ? "Cargando modelo 3D…" : "Loading 3D model…"}
              </div>
            )}
            {webglError && (
              <div className="dhsc-loading">
                {es
                  ? "WebGL 2 no disponible en este navegador. Podés explorar la guía de Ingeniería y la Bitácora."
                  : "WebGL 2 is required for the 3D model. You can still browse Engineering and Build log."}
              </div>
            )}
          </div>

          <aside className="dhsc-side">
            <div className="dhsc-project">
              <small>
                <i aria-hidden="true" /> TALLERINE 2026 · R2 MODEL
              </small>
              <h2>{es ? "Destilador solar híbrido" : "Hybrid solar distiller"}</h2>
              <p>Grupo Homo Rodantes · UdelaR</p>
            </div>

            {!activePart && !activeStep && (
              <section className="dhsc-panel dhsc-parts">
                <button
                  type="button"
                  className="dhsc-fold"
                  aria-expanded={partsOpen}
                  onClick={() => setPartsOpen((o) => !o)}
                >
                  <Stack size={17} />
                  <span>{es ? "Componentes" : "Components"}</span>
                  <CaretUp size={15} className="dhsc-caret" />
                </button>
                {partsOpen && (
                  <div className="dhsc-list">
                    {PARTS.map((p) => {
                      const isHidden = hiddenParts.has(p.id);
                      const label = es ? p.nameEs : p.name;
                      return (
                        <div key={p.id} className={`dhsc-row ${isHidden ? "muted" : ""}`}>
                          <button
                            type="button"
                            title={`${es ? "Aislar" : "Isolate"} ${label}`}
                            onClick={() => selectPart(p.id)}
                          >
                            <PartIcon id={p.id} />
                            <span>{label}</span>
                          </button>
                          <button
                            type="button"
                            aria-label={(isHidden ? (es ? "Mostrar " : "Show ") : (es ? "Ocultar " : "Hide ")) + label}
                            title={isHidden ? (es ? "Mostrar" : "Show") : (es ? "Ocultar" : "Hide")}
                            onClick={() => toggleHidden(p.id)}
                          >
                            {isHidden ? <EyeSlash size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            )}

            {activePart && (
              <section className="dhsc-panel dhsc-detail">
                <button type="button" className="dhsc-back" onClick={() => selectPart(null)}>
                  <ArrowLeft size={15} />
                  {es ? "Ensamble completo" : "Full assembly"}
                </button>
                <h3>{es ? activePart.nameEs : activePart.name}</h3>
                <p>{es ? activePart.descriptionEs : activePart.description}</p>
                <button
                  type="button"
                  className="dhsc-notes-link"
                  onClick={() => {
                    setSection(activePart.section);
                    setPage("engineering");
                  }}
                >
                  {es ? "Notas de ingeniería" : "Engineering notes"} <ArrowRight size={15} />
                </button>
              </section>
            )}

            {activeStep && waterStep !== null && (
              <section className="dhsc-panel dhsc-detail dhsc-guide-step">
                <button type="button" className="dhsc-back" onClick={() => selectPart(null)}>
                  <ArrowLeft size={15} />
                  {es ? "Ensamble completo" : "Full assembly"}
                </button>
                <h3>{es ? activeStep.titleEs : activeStep.title}</h3>
                <p>{es ? activeStep.descriptionEs : activeStep.description}</p>
                <div className="dhsc-step-footer">
                  <small style={{ color: activeStep.color }}>0{waterStep + 1} / 04</small>
                  <button
                    type="button"
                    disabled={waterStep === 0}
                    title={es ? "Paso anterior" : "Previous step"}
                    aria-label="Previous step"
                    onClick={() => explainWater(waterStep - 1)}
                  >
                    <CaretLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      waterStep === WATER_STEPS.length - 1
                        ? selectPart(null)
                        : explainWater(waterStep + 1)
                    }
                  >
                    {waterStep === WATER_STEPS.length - 1
                      ? es
                        ? "Finalizar"
                        : "Finish"
                      : es
                        ? "Siguiente"
                        : "Next"}
                    <CaretRight size={16} />
                  </button>
                </div>
              </section>
            )}
          </aside>

          <button
            type="button"
            className="dhsc-panel dhsc-water-btn"
            aria-pressed={waterStep !== null}
            onClick={() => (waterStep === null ? explainWater(0) : selectPart(null))}
          >
            <Drop size={17} />
            <span>{es ? "Ruta del agua" : "Water path"}</span>
          </button>

          <div className="dhsc-tools">
            <div className="dhsc-panel">
              <button
                type="button"
                title={es ? "Restablecer cámara" : "Reset camera"}
                aria-label="Reset camera"
                onClick={() => viewerRef.current?.home()}
              >
                <Scan size={18} />
              </button>
              <button
                type="button"
                title={es ? "Acercar" : "Zoom in"}
                aria-label="Zoom in"
                onClick={() => viewerRef.current?.zoom(1.23)}
              >
                <Plus size={18} />
              </button>
              <button
                type="button"
                title={es ? "Alejar" : "Zoom out"}
                aria-label="Zoom out"
                onClick={() => viewerRef.current?.zoom(1 / 1.23)}
              >
                <Minus size={18} />
              </button>
            </div>
            <div className="dhsc-panel">
              <button
                type="button"
                aria-pressed={spinning}
                title={es ? "Girar" : "Turntable"}
                aria-label="Turntable"
                onClick={() => {
                  const next = !spinning;
                  setSpinning(next);
                  viewerRef.current?.spin(next);
                }}
              >
                <ArrowsClockwise size={18} />
              </button>
              <button
                type="button"
                aria-pressed={labelsOn}
                title={es ? "Etiquetas" : "Part labels"}
                aria-label="Part labels"
                onClick={() => {
                  const next = !labelsOn;
                  setLabelsOn(next);
                  viewerRef.current?.labels(next);
                }}
              >
                <Tag size={18} />
              </button>
              <button
                type="button"
                title={es ? "Vista superior" : "Top view"}
                aria-label="Top view"
                onClick={() => viewerRef.current?.home([0, 1, 0.00001])}
              >
                <ArrowLineDown size={18} />
              </button>
            </div>
          </div>

          <div className={`dhsc-bottom ${hideDock || waterStep !== null ? "inactive" : ""}`}>
            <div className="dhsc-dock dhsc-panel">
              <button
                type="button"
                className="dhsc-play"
                title={playing ? "Pause separation" : "Play separation"}
                aria-label={playing ? "Pause separation" : "Play separation"}
                onClick={togglePlay}
              >
                {playing ? <Pause size={15} weight="fill" /> : <Play size={15} weight="fill" />}
              </button>
              <label htmlFor="dhsc-explode">{es ? "Vista explotada" : "Exploded view"}</label>
              <input
                id="dhsc-explode"
                type="range"
                min={0}
                max={100}
                step={1}
                value={explodePct}
                style={{ "--t": `${explodePct}%` } as React.CSSProperties}
                aria-label="Assembly separation"
                onChange={(e) => {
                  stopAnim();
                  applyExplode(Number(e.target.value));
                }}
              />
              <output htmlFor="dhsc-explode">{explodePct}%</output>
              <button
                type="button"
                className="dhsc-undo"
                title={es ? "Restaurar ensamble" : "Restore assembly"}
                aria-label="Restore assembly"
                onClick={restoreAssembly}
              >
                <ArrowCounterClockwise size={18} />
              </button>
            </div>
            <div className="dhsc-hint">
              <Mouse size={14} />
              <span>
                {es
                  ? "Arrastrá para rotar · Rueda para zoom · Doble clic para aislar"
                  : "Drag to orbit · Scroll to zoom · Double-click to isolate"}
              </span>
            </div>
          </div>

          <button
            type="button"
            className="dhsc-panel dhsc-prototype"
            onClick={() => setPage("workshop")}
          >
            <img src="/dhs-c/assets/assembled.jpg" alt="" />
            <span>{es ? "Ver prototipo" : "View prototype"}</span>
            <ArrowUpRight size={14} />
          </button>
        </section>

        {/* Engineering Manual View */}
        {page === "engineering" && (
          <div className="dhsc-reading">
            <DhscEngineering
              section={section}
              onSelectSection={(s) => setSection(s)}
              onBackToExplorer={() => setPage("explorer")}
              onOpenPhoto={(idx) => setPhotoIndex(idx)}
            />
          </div>
        )}

        {/* Build Log View */}
        {page === "workshop" && (
          <div className="dhsc-reading">
            <DhscWorkshop
              onOpenPhoto={(idx) => setPhotoIndex(idx)}
              onOpenEngineering={(s) => {
                setSection(s);
                setPage("engineering");
              }}
            />
          </div>
        )}

        {/* Controls Help Modal */}
        {helpOpen && (
          <div
            className="dhsc-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label="Viewer controls"
            onClick={(e) => e.target === e.currentTarget && setHelpOpen(false)}
          >
            <div className="dhsc-modal dhsc-guide">
              <button
                type="button"
                className="dhsc-modal-close"
                aria-label="Close"
                onClick={() => setHelpOpen(false)}
              >
                <X size={18} />
              </button>
              <section>
                <small>DHS-C EXPLORER</small>
                <h2>{es ? "Controles del visor" : "Viewer controls"}</h2>
                <dl>
                  <dt>{es ? "Rotar" : "Orbit"}</dt>
                  <dd>{es ? "Arrastrar con botón izquierdo o un dedo" : "Left-drag or one finger"}</dd>
                  <dt>{es ? "Desplazar" : "Pan"}</dt>
                  <dd>{es ? "Botón derecho o dos dedos" : "Right-drag or two fingers"}</dd>
                  <dt>{es ? "Zoom" : "Zoom"}</dt>
                  <dd>{es ? "Rueda, pellizco o botones +" : "Scroll wheel, pinch or + / −"}</dd>
                  <dt>{es ? "Aislar pieza" : "Isolate"}</dt>
                  <dd>{es ? "Doble clic sobre una pieza o desde la lista" : "Double-click part or select in list"}</dd>
                  <dt>{es ? "Vista explotada" : "Exploded view"}</dt>
                  <dd>{es ? "Deslizador inferior o botón Play" : "Bottom slider or Play button"}</dd>
                  <dt>Esc</dt>
                  <dd>{es ? "Volver al ensamble completo" : "Return to full assembly"}</dd>
                </dl>
              </section>
            </div>
          </div>
        )}

        {/* Photo Lightbox Modal */}
        {activePhoto && photoIndex !== null && (
          <div
            className="dhsc-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            onClick={(e) => e.target === e.currentTarget && setPhotoIndex(null)}
          >
            <div className="dhsc-modal dhsc-photo">
              <button
                type="button"
                className="dhsc-modal-close"
                aria-label="Close"
                onClick={() => setPhotoIndex(null)}
              >
                <X size={18} />
              </button>
              <button
                type="button"
                className="dhsc-modal-prev"
                aria-label="Previous photo"
                onClick={() => setPhotoIndex((photoIndex - 1 + PHOTOS.length) % PHOTOS.length)}
              >
                <CaretLeft size={18} />
              </button>
              <button
                type="button"
                className="dhsc-modal-next"
                aria-label="Next photo"
                onClick={() => setPhotoIndex((photoIndex + 1) % PHOTOS.length)}
              >
                <CaretRight size={18} />
              </button>
              <figure>
                <img src={`/dhs-c/assets/${activePhoto.slug}.jpg`} alt={activePhoto.title} />
                <figcaption>
                  <small>
                    {String(photoIndex + 1).padStart(2, "0")} /{" "}
                    {String(PHOTOS.length).padStart(2, "0")}
                  </small>
                  <h2>{activePhoto.title}</h2>
                  <p>{activePhoto.caption}</p>
                </figcaption>
              </figure>
            </div>
          </div>
        )}
      </div>

      {/* Field test context from the 2020 antecedent */}
      <section className="field-note">
        <div>
          <p className="instrument-label">{es ? "Ensayo de campo" : "Field test"} / Montevideo</p>
          <h3>{es ? "El primer prototipo" : "The first prototype"}</h3>
          <p>
            {es
              ? "Dos jornadas de noviembre de 2020, con temperaturas de 16 a 22 °C. Estos datos corresponden al destilador solar original, anterior al DHS-C."
              : "Two days in November 2020, with air temperatures of 16–22 °C. These observations are from the original solar still, before the DHS-C."}
          </p>
        </div>
        <div>
          <strong>1.5 L</strong>
          {es ? "Agua de mar" : "Seawater"}
        </div>
        <div>
          <strong>27.8 °C</strong>
          {es ? "Interior" : "Inside the still"}
        </div>
        <div>
          <strong>300–350 ml</strong>
          {es ? "En unas seis horas de sol" : "In about six hours of sun"}
        </div>
      </section>
    </>
  );
}
