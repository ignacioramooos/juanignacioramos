import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { Check, LinkSimple } from "@phosphor-icons/react";
import { useLanguage } from "@/i18n/LanguageContext";
import { useTheme } from "@/components/ThemeProvider";
import { CHAPTERS, PARTS, WATER_STEPS, type PartId } from "./metadata";
import { DhscAssemblyBench } from "./DhscAssemblyBench";
import { DhscDutyBench } from "./DhscDutyBench";
import { DhscPcbBench } from "./DhscPcbBench";
import { DhscWorkshop } from "./DhscWorkshop";
import { DhscDossier } from "./DhscDossier";
import "./dhsc.css";

type ViewerApi = Awaited<ReturnType<typeof import("./engine/scene.js")["scene"]>>;

const VALID_PARTS = new Set<string>(PARTS.map((p) => p.id));
const VALID_CHAPTERS = new Set<string>(CHAPTERS);

function jumpToElement(id: string, instant = false) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: instant ? "auto" : "smooth", block: "start" });
  }
}

export function DhscExplorer() {
  const es = useLanguage().lang === "es";
  const { theme } = useTheme();
  const reduceMotion = useReducedMotion();
  const location = useLocation();

  const stageRef = useRef<HTMLDivElement>(null);
  const viewHostRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<ViewerApi | null>(null);
  const animRef = useRef<number>(0);

  const [loading, setLoading] = useState(true);
  const [webglFallback, setWebglFallback] = useState(false);

  const [focus, setFocus] = useState<PartId | null>(null);
  const [waterStep, setWaterStep] = useState<number | null>(null);
  const [hiddenParts, setHiddenParts] = useState<Set<PartId>>(new Set());
  const [explodePct, setExplodePct] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [labelsOn, setLabelsOn] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);

  const [chapter, setChapter] = useState<string>(() => {
    if (typeof window === "undefined") return "overview";
    const c = new URLSearchParams(window.location.search).get("chapter");
    return c && VALID_CHAPTERS.has(c) ? c : "overview";
  });
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const explodeRef = useRef(0);
  const focusRef = useRef<PartId | null>(null);
  const esRef = useRef(es);
  const darkRef = useRef(theme === "dark");
  esRef.current = es;
  darkRef.current = theme === "dark";

  const stopAnim = useCallback(() => {
    if (animRef.current) {
      cancelAnimationFrame(animRef.current);
      animRef.current = 0;
    }
    setPlaying(false);
  }, []);

  const applyExplode = useCallback((val: number) => {
    const clamped = Math.max(0, Math.min(100, val));
    const rounded = Math.round(clamped);
    explodeRef.current = rounded;
    setExplodePct(rounded);
    viewerRef.current?.explode(clamped / 100);
  }, []);

  const selectPart = useCallback(
    (id: PartId | null) => {
      stopAnim();
      setWaterStep(null);
      viewerRef.current?.flow(null);

      const wasUnfocused = !focusRef.current && !!id;
      focusRef.current = id;
      setFocus(id);
      viewerRef.current?.select(id);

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
      if (stepIdx === null || stepIdx < 0 || stepIdx >= WATER_STEPS.length) {
        selectPart(null);
        return;
      }
      stopAnim();
      setWaterStep(stepIdx);
      focusRef.current = null;
      setFocus(null);
      viewerRef.current?.hidden.clear();
      setHiddenParts(new Set());
      applyExplode(0);
      viewerRef.current?.select(null);
      viewerRef.current?.spin(false);
      setSpinning(false);
      viewerRef.current?.flow(stepIdx);
    },
    [applyExplode, selectPart, stopAnim],
  );

  // Apply URL query parameters (works both before and after 3D scene mounts)
  const applyUrlState = useCallback(() => {
    const params = new URLSearchParams(window.location.search);
    const partParam = params.get("part") || params.get("focus");
    const waterParam = params.get("water") || params.get("tour");
    const explodeParam = params.get("explode");
    const chapterParam = params.get("chapter");

    if (chapterParam && VALID_CHAPTERS.has(chapterParam)) {
      setChapter(chapterParam);
    }
    if (waterParam !== null) {
      const idx = waterParam === "water" ? 0 : Number(waterParam);
      if (!Number.isNaN(idx) && idx >= 0 && idx < WATER_STEPS.length) {
        explainWater(idx);
      }
    } else if (partParam && VALID_PARTS.has(partParam)) {
      selectPart(partParam as PartId);
    }
    if (explodeParam !== null) {
      const pct = Number(explodeParam);
      if (!Number.isNaN(pct)) applyExplode(pct);
    }
  }, [applyExplode, explainWater, selectPart]);

  // Mount Three.js scene once
  useEffect(() => {
    applyUrlState();
    const host = viewHostRef.current;
    if (!host) return;
    let alive = true;

    const init = async () => {
      try {
        const probe = document.createElement("canvas");
        if (!probe.getContext("webgl2")) {
          if (alive) {
            setWebglFallback(true);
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
        api.setLang?.(esRef.current);
        api.setDark?.(darkRef.current);
        viewerRef.current = api;
        setLoading(false);
        applyUrlState();
      } catch {
        if (alive) {
          setWebglFallback(true);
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
  }, [applyUrlState, selectPart, stopAnim]);

  // Sync language & theme to Three.js scene
  useEffect(() => {
    viewerRef.current?.setLang?.(es);
  }, [es]);

  useEffect(() => {
    viewerRef.current?.setDark?.(theme === "dark");
  }, [theme]);

  // Scroll to hash anchor on route navigation (/lab#pcb, /lab#build-log, etc.)
  useEffect(() => {
    const hashId = location.hash.replace(/^#/, "");
    if (hashId) {
      requestAnimationFrame(() => jumpToElement(hashId, !!reduceMotion));
    }
  }, [location.hash, reduceMotion]);

  // Pause WebGL loop automatically when the 3D stage is scrolled out of viewport
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        viewerRef.current?.pause(!entry.isIntersecting);
      },
      { threshold: 0.02 },
    );
    io.observe(stage);
    return () => io.disconnect();
  }, []);

  // Escape returns from subsystem isolation or water tour (unless a modal dialog is open)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && photoIndex === null && (focusRef.current || waterStep !== null)) {
        selectPart(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [photoIndex, waterStep, selectPart]);

  // Fullscreen sync on the 3D stage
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
    const initial = explodeRef.current;
    const goal = initial >= 99 ? 0 : 100;
    if (reduceMotion || webglFallback) {
      applyExplode(goal);
      return;
    }
    if (!viewerRef.current) return;
    setPlaying(true);
    const begin = performance.now();
    const duration = Math.max(500, Math.abs(initial - goal) * 28);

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
    const next = new Set(hiddenParts);
    if (next.has(id)) {
      next.delete(id);
      viewerRef.current?.hidden.delete(id);
    } else if (next.size < PARTS.length - 1) {
      next.add(id);
      viewerRef.current?.hidden.add(id);
    }
    setHiddenParts(next);
    viewerRef.current?.refresh();
  };

  const restoreAssembly = () => {
    stopAnim();
    viewerRef.current?.hidden.clear();
    setHiddenParts(new Set());
    applyExplode(0);
    selectPart(null);
    viewerRef.current?.spin(false);
    setSpinning(false);
  };

  const resetCamera = () => {
    if (webglFallback) {
      restoreAssembly();
    } else {
      viewerRef.current?.home();
    }
  };

  const toggleFullscreen = () => {
    if (!stageRef.current) return;
    if (document.fullscreenElement === stageRef.current) {
      void document.exitFullscreen();
    } else {
      void stageRef.current.requestFullscreen?.();
    }
  };

  const copyShareLink = async () => {
    const url = new URL(window.location.origin + "/lab");
    if (waterStep !== null) url.searchParams.set("water", String(waterStep));
    else if (focus) url.searchParams.set("part", focus);
    if (explodePct > 0) url.searchParams.set("explode", String(explodePct));
    if (chapter !== "overview") url.searchParams.set("chapter", chapter);
    if (window.location.hash) url.hash = window.location.hash;

    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    try {
      await navigator.clipboard.writeText(url.toString());
    } catch {
      // Clipboard API restricted in some insecure contexts; URL bar is still updated.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const stations = [
    ["assembly", "01", es ? "Ensamble 3D" : "3D Assembly"],
    ["energy", "02", es ? "Ciclo y energía" : "Duty & Thermal"],
    ["pcb", "03", es ? "Controlador R2" : "R2 Carrier PCB"],
    ["build-log", "04", es ? "Bitácora" : "Build Log"],
    ["manual", "05", es ? "Memoria (12)" : "Dossier (12)"],
  ] as const;

  return (
    <div className="dhsc-flow">
      {/* Hairline Station Index & Shareable Deep-Link Strip */}
      <nav
        className="dhsc-station-bar"
        aria-label={es ? "Estaciones del proyecto DHS-C" : "DHS-C project stations"}
      >
        <div className="dhsc-station-links">
          {stations.map(([id, num, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => {
                e.preventDefault();
                window.history.replaceState(
                  null,
                  "",
                  `${window.location.pathname}${window.location.search}#${id}`,
                );
                jumpToElement(id, !!reduceMotion);
              }}
            >
              <span>{num}</span>
              {label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="dhsc-share-btn"
          onClick={copyShareLink}
          aria-live="polite"
        >
          {copied ? <Check size={14} /> : <LinkSimple size={14} />}
          <span>
            {copied
              ? es
                ? "Enlace copiado"
                : "Link copied"
              : es
                ? "Compartir vista"
                : "Share view"}
          </span>
        </button>
      </nav>

      {/* Station 01 — Frameless 3D Assembly & Flow Bench */}
      <DhscAssemblyBench
        es={es}
        stageRef={stageRef}
        viewHostRef={viewHostRef}
        loading={loading}
        webglFallback={webglFallback}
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
        onWaterStep={explainWater}
        onExplodeChange={(pct) => {
          stopAnim();
          applyExplode(pct);
        }}
        onTogglePlay={togglePlay}
        onRestore={restoreAssembly}
        onResetCamera={resetCamera}
        onTopView={() => viewerRef.current?.home([0, 1, 0.00001])}
        onZoom={(factor) => viewerRef.current?.zoom(factor)}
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
        onOpenChapter={(sec) => {
          setChapter(sec);
          jumpToElement("manual", !!reduceMotion);
        }}
      />

      {/* Station 02 — Duty-Cycle, Waveform & Calorimetry Lab */}
      <DhscDutyBench es={es} />

      {/* Station 03 — R2 Carrier PCB & Firmware State Inspector */}
      <DhscPcbBench
        es={es}
        onLocateIn3D={() => {
          selectPart("board");
          jumpToElement("assembly", !!reduceMotion);
        }}
      />

      {/* Station 04 — Montevideo 2020 Antecedent + 2026 Workshop Chronicle */}
      <DhscWorkshop
        es={es}
        photoIndex={photoIndex}
        onSelectPhoto={setPhotoIndex}
        onOpenValidation={() => {
          setChapter("validation");
          jumpToElement("manual", !!reduceMotion);
        }}
      />

      {/* Station 05 — Full 12-Chapter Engineering Dossier */}
      <DhscDossier
        es={es}
        chapter={chapter}
        onSelectChapter={setChapter}
        onJumpToPart={(partId) => {
          selectPart(partId);
          jumpToElement("assembly", !!reduceMotion);
        }}
        onJumpToWater={() => {
          explainWater(0);
          jumpToElement("assembly", !!reduceMotion);
        }}
        onJumpToStation={(id) => jumpToElement(id, !!reduceMotion)}
        onOpenPhoto={(idx) => setPhotoIndex(idx)}
      />
    </div>
  );
}
