import { useMemo, type MouseEvent } from "react";
import { marked } from "marked";
import { ArrowUp, CornersOut } from "@phosphor-icons/react";
import guideMd from "./data/guide.md?raw";
import powerPathSvg from "./data/power-path.svg?raw";
import {
  CHAPTERS,
  CHAPTER_PHOTOS,
  CHAPTER_TITLES_ES,
  PHOTOS,
  type PartId,
} from "./metadata";

interface Section {
  id: (typeof CHAPTERS)[number];
  title: string;
  body: string;
}

const sections: Section[] = guideMd.split(/\n(?=## )/).map((s, i) => ({
  id: CHAPTERS[i] ?? "overview",
  title: s.split("\n")[0].replace(/^#+ /, ""),
  body: s.slice(s.indexOf("\n")),
}));

interface DhscDossierProps {
  es: boolean;
  chapter: string;
  onSelectChapter: (chapterId: string) => void;
  onJumpToPart: (partId: PartId | null) => void;
  onJumpToWater: () => void;
  onJumpToStation: (elementId: string) => void;
  onOpenPhoto: (index: number) => void;
}

export function DhscDossier({
  es,
  chapter,
  onSelectChapter,
  onJumpToPart,
  onJumpToWater,
  onJumpToStation,
  onOpenPhoto,
}: DhscDossierProps) {
  const index = Math.max(0, CHAPTERS.indexOf(chapter as (typeof CHAPTERS)[number]));
  const current = sections[index];
  const pictureIndex = CHAPTER_PHOTOS[current.id];

  const diagramUrl = useMemo(
    () => URL.createObjectURL(new Blob([powerPathSvg], { type: "image/svg+xml" })),
    [],
  );

  const parsed = useMemo(() => {
    const clean = (raw: string) =>
      (marked.parse(raw) as string).replace(
        'href="power-path.svg"',
        `href="${diagramUrl}" target="_blank" rel="noopener noreferrer"`,
      );

    const marker =
      current.id === "energy"
        ? "<!-- calculator -->"
        : current.id === "controller"
          ? "<!-- pcb -->"
          : null;

    if (marker && current.body.includes(marker)) {
      const [before, after] = current.body.split(marker);
      return {
        before: clean(before),
        after: clean(after),
        stationLink: current.id as "energy" | "controller",
      };
    }

    return {
      before: clean(current.body),
      after: null,
      stationLink: null,
    };
  }, [current, diagramUrl]);

  // Intercept internal #explorer/... and #workshop links inside markdown prose
  const handleProseClick = (e: MouseEvent<HTMLDivElement>) => {
    const anchor = (e.target as HTMLElement).closest("a");
    if (!anchor) return;
    const href = anchor.getAttribute("href") || "";
    if (!href.startsWith("#")) return;

    e.preventDefault();
    if (href === "#explorer") {
      onJumpToPart(null);
    } else if (href === "#explorer/water") {
      onJumpToWater();
    } else if (href.startsWith("#explorer/")) {
      const part = href.replace("#explorer/", "") as PartId;
      onJumpToPart(part);
    } else if (href === "#workshop") {
      onJumpToStation("build-log");
    } else if (href.startsWith("#engineering/")) {
      onSelectChapter(href.replace("#engineering/", ""));
    }
  };

  return (
    <section id="manual" className="dhsc-section">
      <div className="dhsc-section-head">
        <div>
          <p className="instrument-label">
            05 / {es ? "MEMORIA TÉCNICA COMPLETA · 12 CAPÍTULOS" : "COMPLETE ENGINEERING DOSSIER · 12 CHAPTERS"}
          </p>
          <h2>{es ? "Documentación, física y diseño" : "Physics, architecture & validation"}</h2>
        </div>
        <p className="dhsc-lead">
          {es
            ? "Auditoría integral del proyecto DHS-C: termodinámica de evaporación y punto de rocío, caracterización fotovoltaica, electroquímica de baterías, diseño de la placa R2 y registro de fuentes primarias."
            : "Exhaustive technical reference for the DHS-C: evaporation thermodynamics, dew-point condensation, PV characterization, dual-bank electrochemistry, R2 PCB specification, and primary source register."}
        </p>
      </div>

      <div className="dhsc-dossier-grid">
        <aside className="dhsc-dossier-toc" aria-label={es ? "Capítulos de ingeniería" : "Engineering chapters"}>
          <select
            aria-label={es ? "Seleccionar capítulo" : "Select chapter"}
            value={current.id}
            onChange={(e) => onSelectChapter(e.target.value)}
          >
            {sections.map((s, i) => (
              <option key={s.id} value={s.id}>
                {String(i + 1).padStart(2, "0")} · {es ? CHAPTER_TITLES_ES[s.id] : s.title}
              </option>
            ))}
          </select>

          <div className="dhsc-toc-list">
            {sections.map((s, i) => {
              const active = i === index;
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-current={active ? "true" : undefined}
                  className={active ? "is-active" : ""}
                  onClick={() => onSelectChapter(s.id)}
                >
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span>{es ? CHAPTER_TITLES_ES[s.id] : i === 0 ? "Project overview" : s.title}</span>
                </button>
              );
            })}
          </div>
        </aside>

        <article className="dhsc-dossier-article">
          <p className="instrument-label mb-3">
            {es ? "CAPÍTULO" : "CHAPTER"} {String(index + 1).padStart(2, "0")} / 12
          </p>
          <h3>{current.title}</h3>

          {pictureIndex !== undefined && (
            <button
              type="button"
              className="dhsc-dossier-figure"
              onClick={() => onOpenPhoto(pictureIndex)}
            >
              <img
                src={`/dhs-c/assets/${PHOTOS[pictureIndex].slug}.jpg`}
                alt={es ? PHOTOS[pictureIndex].titleEs : PHOTOS[pictureIndex].title}
                loading="lazy"
              />
              <span className="dhsc-plate-expand" aria-hidden="true">
                <CornersOut size={14} />
              </span>
            </button>
          )}

          <div
            className="dhsc-markdown"
            onClick={handleProseClick}
            dangerouslySetInnerHTML={{ __html: parsed.before }}
          />

          {parsed.stationLink === "energy" && (
            <div className="dhsc-station-callout">
              <div>
                <p className="instrument-label">
                  {es ? "INSTRUMENTO INTERACTIVO · ESTACIÓN 02" : "INTERACTIVE INSTRUMENT · STATION 02"}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {es
                    ? "Simulá tiempos de calentamiento, condensación, reserva y forma de onda directamente en el banco energético superior."
                    : "Adjust heating bursts, cooling windows, reserve floors, and inspect the live current waveform in Station 02 above."}
                </p>
              </div>
              <button type="button" onClick={() => onJumpToStation("energy")}>
                {es ? "Ir al simulador energético" : "Open Duty-Cycle Lab"} <ArrowUp size={14} />
              </button>
            </div>
          )}

          {parsed.stationLink === "controller" && (
            <div className="dhsc-station-callout">
              <div>
                <p className="instrument-label">
                  {es ? "INSTRUMENTO INTERACTIVO · ESTACIÓN 03" : "INTERACTIVE INSTRUMENT · STATION 03"}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {es
                    ? "Inspeccioná las 4 capas de cobre, pines, estados de relé y descargá el archivo KiCad en la estación electrónica superior."
                    : "Inspect all 4 copper layers, trace nets, simulate the 5 firmware relay states, and download the KiCad layout in Station 03 above."}
                </p>
              </div>
              <button type="button" onClick={() => onJumpToStation("pcb")}>
                {es ? "Ir al inspector de PCB R2" : "Open R2 PCB Inspector"} <ArrowUp size={14} />
              </button>
            </div>
          )}

          {parsed.after && (
            <div
              className="dhsc-markdown"
              onClick={handleProseClick}
              dangerouslySetInnerHTML={{ __html: parsed.after }}
            />
          )}

          <footer className="dhsc-dossier-footer">
            {index > 0 ? (
              <button
                type="button"
                onClick={() => {
                  onSelectChapter(CHAPTERS[index - 1]);
                  onJumpToStation("manual");
                }}
              >
                ← {es ? CHAPTER_TITLES_ES[CHAPTERS[index - 1]] : sections[index - 1].title}
              </button>
            ) : (
              <span />
            )}
            {index + 1 < sections.length ? (
              <button
                type="button"
                onClick={() => {
                  onSelectChapter(CHAPTERS[index + 1]);
                  onJumpToStation("manual");
                }}
              >
                {es ? CHAPTER_TITLES_ES[CHAPTERS[index + 1]] : sections[index + 1].title} →
              </button>
            ) : (
              <button type="button" onClick={() => onJumpToStation("assembly")}>
                {es ? "Volver al ensamble 3D" : "Back to 3D assembly"} ↑
              </button>
            )}
          </footer>
        </article>
      </div>
    </section>
  );
}
