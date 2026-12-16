import { useMemo } from "react";
import { marked } from "marked";
import { useLanguage } from "@/i18n/LanguageContext";
import guideMd from "./data/guide.md?raw";
import { CHAPTERS, CHAPTER_PHOTOS, PHOTOS, type PartId } from "./metadata";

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

interface DhscManualProps {
  section: string;
  onSelectSection: (sectionId: string) => void;
  onOpenPhoto: (index: number) => void;
  onFocusPartIn3D: (partId: PartId | null) => void;
  onJumpToEnergy: () => void;
  onJumpToPcb: () => void;
}

export function DhscManual({
  section,
  onSelectSection,
  onOpenPhoto,
  onFocusPartIn3D,
  onJumpToEnergy,
  onJumpToPcb,
}: DhscManualProps) {
  const es = useLanguage().lang === "es";
  const index = Math.max(0, CHAPTERS.indexOf(section as (typeof CHAPTERS)[number]));
  const current = sections[index];
  const pictureIndex = CHAPTER_PHOTOS[current.id];

  const htmlParts = useMemo(() => {
    const marker =
      current.id === "energy"
        ? "<!-- calculator -->"
        : current.id === "controller"
          ? "<!-- pcb -->"
          : null;

    if (marker && current.body.includes(marker)) {
      const [before, after] = current.body.split(marker);
      return {
        before: marked.parse(before) as string,
        after: marked.parse(after) as string,
        widget: current.id as "energy" | "controller",
      };
    }

    return {
      before: marked.parse(current.body) as string,
      after: null,
      widget: null,
    };
  }, [current]);

  const handleProseClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const anchor = (e.target as HTMLElement).closest("a");
    if (!anchor) return;
    const href = anchor.getAttribute("href");
    if (!href) return;

    if (href.startsWith("#explorer")) {
      e.preventDefault();
      const part = href.split("/")[1] as PartId | undefined;
      onFocusPartIn3D(part ?? null);
    } else if (href === "power-path.svg") {
      e.preventDefault();
      onJumpToPcb();
    }
  };

  return (
    <section id="dhsc-manual" className="dhsc-section">
      <div className="dhsc-manual">
        <aside>
          <p className="instrument-label">{es ? "MANUAL TÉCNICO" : "ENGINEERING GUIDE"}</p>
          <div className="dhsc-chapter-list">
            {sections.map((s, i) => (
              <button
                key={s.id}
                type="button"
                className={i === index ? "selected" : ""}
                onClick={() => onSelectSection(s.id)}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                {i ? s.title : "Project overview"}
              </button>
            ))}
          </div>
          <select
            aria-label="Chapter"
            value={current.id}
            onChange={(e) => onSelectSection(e.target.value)}
          >
            {sections.map((s, i) => (
              <option key={s.id} value={s.id}>
                {String(i + 1).padStart(2, "0")}. {s.title}
              </option>
            ))}
          </select>
        </aside>

        <article className="dhsc-prose" onClick={handleProseClick}>
          <p className="instrument-label">
            {es ? "CAPÍTULO" : "CHAPTER"} {String(index + 1).padStart(2, "0")} / 12
          </p>
          <h2>{current.title}</h2>
          {pictureIndex !== undefined && (
            <button
              type="button"
              className="dhsc-figure"
              onClick={() => onOpenPhoto(pictureIndex)}
            >
              <img
                src={`/dhs-c/assets/${PHOTOS[pictureIndex].slug}.jpg`}
                alt={PHOTOS[pictureIndex].title}
                className="darkroom-img"
              />
            </button>
          )}

          <div dangerouslySetInnerHTML={{ __html: htmlParts.before }} />

          {htmlParts.widget === "energy" && (
            <button type="button" className="dhsc-inline-jump" onClick={onJumpToEnergy}>
              ↑ {es ? "Abrir simulador de ciclo y calorimetría arriba" : "Adjust parameters in the Duty-Cycle Simulator above"}
            </button>
          )}
          {htmlParts.widget === "controller" && (
            <button type="button" className="dhsc-inline-jump" onClick={onJumpToPcb}>
              ↑ {es ? "Abrir inspector del PCB R2 arriba" : "Inspect layers & nets in the R2 PCB Inspector above"}
            </button>
          )}

          {htmlParts.after && <div dangerouslySetInnerHTML={{ __html: htmlParts.after }} />}

          <footer>
            {index > 0 ? (
              <button type="button" onClick={() => onSelectSection(CHAPTERS[index - 1])}>
                ← {sections[index - 1].title}
              </button>
            ) : (
              <span />
            )}
            {index + 1 < sections.length ? (
              <button type="button" onClick={() => onSelectSection(CHAPTERS[index + 1])}>
                {sections[index + 1].title} →
              </button>
            ) : (
              <button type="button" onClick={() => onFocusPartIn3D(null)}>
                {es ? "Volver al modelo 3D" : "Back to 3D model"} ↑
              </button>
            )}
          </footer>
        </article>
      </div>
    </section>
  );
}
