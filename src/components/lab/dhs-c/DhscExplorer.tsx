import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { CaretLeft, CaretRight, X } from "@phosphor-icons/react";
import { useLanguage } from "@/i18n/LanguageContext";
import { PHOTOS, WATER_STEPS, type PartId } from "./metadata";
import { DhscWorkbench } from "./DhscWorkbench";
import { DhscEnergyLab } from "./DhscEnergyLab";
import { DhscPcbInspector } from "./DhscPcbInspector";
import { DhscWorkshop } from "./DhscWorkshop";
import { DhscManual } from "./DhscManual";
import "./dhsc.css";

type ViewerApi = Awaited<ReturnType<typeof import("./engine/scene.js")["scene"]>>;

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function DhscExplorer() {
  const es = useLanguage().lang === "es";
  const location = useLocation();
  const viewHostRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<ViewerApi | null>(null);
  const animRef = useRef<number>(0);

  const [section, setSection] = useState<string>("overview");
  const [loading, setLoading] = useState(true);
  const [webglError, setWebglError] = useState(false);

  const [focus, setFocus] = useState<PartId | null>(null);
  const [waterStep, setWaterStep] = useState<number | null>(null);
  const [hiddenParts, setHiddenParts] = useState<Set<PartId>>(new Set());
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

        const params = new URLSearchParams(window.location.search);
        const focusParam = params.get("focus") as PartId | null;
        if (focusParam) {
          selectPart(focusParam);
        }
        const hashId = window.location.hash.replace(/^#/, "");
        if (hashId) {
          requestAnimationFrame(() => scrollToId(hashId));
        }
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

  // Scroll to hash targets when navigating to /lab#...
  useEffect(() => {
    const hashId = location.hash.replace(/^#/, "");
    if (hashId) {
      requestAnimationFrame(() => scrollToId(hashId));
    }
  }, [location.hash]);

  // Pause WebGL rendering when canvas is scrolled off-screen
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        viewerRef.current?.pause(!entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (helpOpen) setHelpOpen(false);
        else if (photoIndex !== null) setPhotoIndex(null);
        else if (focusRef.current || waterStep !== null) {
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
  }, [helpOpen, photoIndex, waterStep, selectPart]);

  // Fullscreen sync
  useEffect(() => {
    const onFs = () => setFullscreen(document.fullscreenElement === stageRef.current);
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
    } else if (next.size < 6) {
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
    if (!stageRef.current) return;
    if (document.fullscreenElement === stageRef.current) {
      void document.exitFullscreen();
    } else {
      void stageRef.current.requestFullscreen?.();
    }
  };

  const focusPartIn3D = (partId: PartId | null) => {
    scrollToId("dhsc-workbench");
    selectPart(partId);
  };

  const jumpToNotes = (sectionId: string) => {
    if (sectionId === "controller") {
      scrollToId("dhsc-pcb");
      return;
    }
    if (sectionId === "energy") {
      scrollToId("dhsc-energy");
      return;
    }
    setSection(sectionId);
    scrollToId("dhsc-manual");
  };

  const activePhoto = photoIndex !== null ? PHOTOS[photoIndex] : null;

  return (
    <div className="dhsc-flow">
      {/* Subtle section index bar */}
      <nav className="dhsc-jump-bar" aria-label={es ? "Secciones de DHS-C" : "DHS-C sections"}>
        <button type="button" onClick={() => scrollToId("dhsc-workbench")}>
          <span>01</span> {es ? "Modelo 3D" : "3D assembly"}
        </button>
        <button type="button" onClick={() => scrollToId("dhsc-energy")}>
          <span>02</span> {es ? "Ciclo y calorimetría" : "Duty cycle & calorimetry"}
        </button>
        <button type="button" onClick={() => scrollToId("dhsc-pcb")}>
          <span>03</span> {es ? "Controlador PCB R2" : "R2 controller PCB"}
        </button>
        <button type="button" onClick={() => scrollToId("dhsc-workshop")}>
          <span>04</span> {es ? "Bitácora" : "Build log"}
        </button>
        <button type="button" onClick={() => scrollToId("dhsc-manual")}>
          <span>05</span> {es ? "Manual técnico" : "Engineering guide"}
        </button>
      </nav>

      {/* Act 1: 3D Workbench */}
      <DhscWorkbench
        viewHostRef={viewHostRef}
        stageRef={stageRef}
        loading={loading}
        webglError={webglError}
        focus={focus}
        waterStep={waterStep}
        hiddenParts={hiddenParts}
        explodePct={explodePct}
        playing={playing}
        spinning={spinning}
        labelsOn={labelsOn}
        fullscreen={fullscreen}
        onSelectPart={selectPart}
        onToggleHidden={toggleHidden}
        onSelectWaterStep={explainWater}
        onExplodeChange={(val) => {
          stopAnim();
          applyExplode(val);
        }}
        onTogglePlay={togglePlay}
        onRestore={restoreAssembly}
        onResetCamera={() => viewerRef.current?.home()}
        onTopView={() => viewerRef.current?.home([0, 1, 0.00001])}
        onZoom={(f) => viewerRef.current?.zoom(f)}
        onToggleSpin={() => {
          const next = !spinning;
          setSpinning(next);
          viewerRef.current?.spin(next);
        }}
        onToggleLabels={() => {
          const next = !labelsOn;
          setLabelsOn(next);
          viewerRef.current?.labels(next);
        }}
        onToggleFullscreen={toggleFullscreen}
        onOpenHelp={() => setHelpOpen(true)}
        onJumpToNotes={jumpToNotes}
        onJumpToPhotos={() => scrollToId("dhsc-workshop")}
      />

      {/* Act 2: Empirical Field & Bench Strip */}
      <section className="field-note">
        <div>
          <p className="instrument-label">{es ? "Ensayos de banco y campo" : "Bench & field observations"}</p>
          <h3>{es ? "Del prototipo 2020 al DHS-C" : "From 2020 proof to DHS-C"}</h3>
          <p>
            {es
              ? "Las cifras de destilación pertenecen al ensayo solar de noviembre de 2020 en Montevideo (16–22 °C); las mediciones eléctricas y térmicas corresponden al banco de 2026."
              : "Distillation yield is from the November 2020 Montevideo field test (16–22 °C ambient); bench cooling and heating figures are from 2026 integration trials."}
          </p>
        </div>
        <div>
          <strong>300–350 ml</strong>
          {es ? "Desde 1.5 L de agua de mar (~6 h sol, 2020)" : "From 1.5 L seawater (~6 h sun, 2020)"}
        </div>
        <div>
          <strong>0 °C</strong>
          {es ? "Cara fría Peltier en banco (2026)" : "Bench Peltier cold-face minimum (2026)"}
        </div>
        <div>
          <strong>+3 °C</strong>
          {es ? "15 → 18 °C en 10 min nocturnos" : "15 → 18 °C in 10 min night trial"}
        </div>
      </section>

      {/* Act 3: Duty Cycle & Calorimetry Simulator */}
      <DhscEnergyLab />

      {/* Act 4: R2 4-Layer PCB & Power Path Inspector */}
      <DhscPcbInspector onFocusBoardIn3D={() => focusPartIn3D("board")} />

      {/* Act 5: Chronological Build Log */}
      <DhscWorkshop
        onOpenPhoto={(idx) => setPhotoIndex(idx)}
        onJumpToValidation={() => {
          setSection("validation");
          scrollToId("dhsc-manual");
        }}
      />

      {/* Act 6: 12-Chapter Engineering Manual */}
      <DhscManual
        section={section}
        onSelectSection={setSection}
        onOpenPhoto={(idx) => setPhotoIndex(idx)}
        onFocusPartIn3D={focusPartIn3D}
        onJumpToEnergy={() => scrollToId("dhsc-energy")}
        onJumpToPcb={() => scrollToId("dhsc-pcb")}
      />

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
              <p className="instrument-label">DHS-C 3D</p>
              <h2>{es ? "Controles del visor" : "Viewer controls"}</h2>
              <dl>
                <dt>{es ? "Rotar" : "Orbit"}</dt>
                <dd>{es ? "Arrastrar con botón izquierdo o un dedo" : "Left-drag or one finger"}</dd>
                <dt>{es ? "Desplazar" : "Pan"}</dt>
                <dd>{es ? "Botón derecho o dos dedos" : "Right-drag or two fingers"}</dd>
                <dt>{es ? "Zoom" : "Zoom"}</dt>
                <dd>{es ? "Rueda, pellizco o botones + / −" : "Scroll wheel, pinch or + / −"}</dd>
                <dt>{es ? "Aislar pieza" : "Isolate"}</dt>
                <dd>{es ? "Doble clic sobre una pieza o desde la lista" : "Double-click part or select in list"}</dd>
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
  );
}
