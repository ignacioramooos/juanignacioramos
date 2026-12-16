import { useMemo, useState } from "react";
import { marked } from "marked";
import { DownloadSimple } from "@phosphor-icons/react";
import { useLanguage } from "@/i18n/LanguageContext";
import guideMd from "./data/guide.md?raw";
import pcbText from "./data/DHS-C-R2.kicad_pcb?raw";
import componentText from "./data/components.csv?raw";
import pinText from "./data/pins.csv?raw";
import powerPathSvg from "./data/power-path.svg?raw";
import routes from "./data/routes.json";
import { cycle } from "./engine/energy.js";
import { parts, padList } from "./engine/board.js";
import { CHAPTERS, CHAPTER_PHOTOS, PHOTOS } from "./metadata";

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

function DutyCalculator() {
  const es = useLanguage().lang === "es";
  const [heat, setHeat] = useState(3);
  const [cool, setCool] = useState(5);
  const [reserve, setReserve] = useState(30);
  const [aux, setAux] = useState(0);

  const result = cycle(heat, cool, reserve, aux / 1000);

  const fields = [
    { id: "heat", label: es ? "Tiempo de calentamiento" : "Heating time", min: 1, max: 10, value: heat, set: setHeat, unit: "min" },
    { id: "cool", label: es ? "Tiempo de enfriamiento" : "Cooling time", min: 1, max: 15, value: cool, set: setCool, unit: "min" },
    { id: "reserve", label: es ? "Reserva" : "Reserve", min: 20, max: 70, value: reserve, set: setReserve, unit: "%" },
    { id: "aux", label: es ? "Consumo auxiliar" : "Auxiliary draw", min: 0, max: 1000, value: aux, set: setAux, unit: "mA" },
  ];

  return (
    <section className="dhsc-calc">
      <div className="dhsc-params">
        {fields.map((f) => {
          const pct = ((f.value - f.min) / (f.max - f.min)) * 100;
          return (
            <label key={f.id}>
              {f.label}
              <span>
                {f.value} {f.unit}
              </span>
              <input
                type="range"
                min={f.min}
                max={f.max}
                value={f.value}
                style={{ "--t": `${pct}%` } as React.CSSProperties}
                onChange={(e) => f.set(Number(e.target.value))}
              />
            </label>
          );
        })}
      </div>
      <div className="dhsc-est">
        <small>{es ? "AUTONOMÍA IDEAL" : "IDEAL RUNTIME"}</small>
        <strong>{result.minutes.toFixed(1)} min</strong>
        <span>
          {result.count.toFixed(2)} {es ? "ciclos a" : "cycles at"} {result.charge.toFixed(3)} Ah
        </span>
        <span>
          {result.watts.toFixed(1)} W {es ? "demanda media" : "mean demand"}
        </span>
        <button
          type="button"
          onClick={() => {
            setHeat(3);
            setCool(5);
            setReserve(30);
            setAux(0);
          }}
        >
          {es ? "Restablecer" : "Reset inputs"}
        </button>
      </div>
    </section>
  );
}

function PcbInspector() {
  const es = useLanguage().lang === "es";
  const [layer, setLayer] = useState(0);
  const [inspectRef, setInspectRef] = useState("K1");

  const downloads = useMemo(() => {
    const pcbUrl = URL.createObjectURL(new Blob([pcbText], { type: "application/octet-stream" }));
    const compUrl = URL.createObjectURL(new Blob([componentText], { type: "text/csv" }));
    const pinUrl = URL.createObjectURL(new Blob([pinText], { type: "text/csv" }));
    const diagramUrl = URL.createObjectURL(new Blob([powerPathSvg], { type: "image/svg+xml" }));
    return { pcbUrl, compUrl, pinUrl, diagramUrl };
  }, []);

  const selectedPart = parts.find((p) => p.ref === inspectRef) ?? parts[0];
  const nets = selectedPart ? selectedPart.pads.map((a) => a[0]) : [];
  const visibleTracks = routes.tracks.filter((t) => t.layer === layer);

  return (
    <>
      <a className="dhsc-diagram" href={downloads.diagramUrl} target="_blank" rel="noopener noreferrer">
        <img
          src={downloads.diagramUrl}
          alt="R2 power paths and controller interfaces. Open full diagram."
        />
      </a>
      <section className="dhsc-circuit">
        <div className="dhsc-circuit-layers">
          <strong>{es ? "Ruteo R2" : "R2 routing"}</strong>
          <select
            aria-label="Circuit layer"
            value={layer}
            onChange={(e) => setLayer(Number(e.target.value))}
          >
            <option value={0}>{es ? "Cobre superior" : "Front copper"}</option>
            <option value={2}>{es ? "Señales internas" : "Inner signals"}</option>
            <option value={1}>{es ? "Cobre inferior" : "Back copper"}</option>
          </select>
        </div>
        <svg
          className="dhsc-routes"
          viewBox="-1 -1 202 142"
          role="img"
          aria-label="Proposed PCB routing and components"
        >
          {visibleTracks.map((t, idx) => (
            <path
              key={idx}
              d={`M${t.from.join(" ")} L${t.to.join(" ")}`}
              stroke={nets.includes(t.net) ? "#ffd384" : "#43a294"}
              strokeWidth={t.width}
              strokeLinecap="round"
            />
          ))}
          {parts.map((a) => (
            <g
              key={a.ref}
              data-ref={a.ref}
              style={{ cursor: "pointer" }}
              onClick={() => setInspectRef(a.ref)}
            >
              <rect
                x={a.x - a.w / 2}
                y={a.y - a.h / 2}
                width={a.w}
                height={a.h}
                fill={selectedPart === a ? "#19c0a8" : "#074943"}
                fillOpacity={0.6}
                stroke="#b3dcd5"
                strokeWidth={0.17}
                rx={0.55}
              />
              <text x={a.x} y={a.y + 0.77} fill="white" textAnchor="middle" fontSize={2.3}>
                {a.ref}
              </text>
            </g>
          ))}
          {[...padList, ...routes.vias].map((a, idx) => (
            <circle
              key={idx}
              cx={a.x}
              cy={a.y}
              r={(a.diameter || 1) * 0.46}
              fill={nets.includes(a.net) ? "#ffbf55" : "#c2d8d4"}
              pointerEvents="none"
            />
          ))}
        </svg>
        <div className="dhsc-pins">
          <select
            aria-label="Inspect component"
            value={inspectRef}
            onChange={(e) => setInspectRef(e.target.value)}
          >
            {parts.map((p) => (
              <option key={p.ref} value={p.ref}>
                {p.ref} · {p.value}
              </option>
            ))}
          </select>
          <span className="dhsc-pinout">{nets.map((n, i) => `${i + 1} ${n}`).join("   ·   ")}</span>
        </div>
      </section>
      <div className="dhsc-downloads">
        <a href={downloads.pcbUrl} download="DHS-C-R2.kicad_pcb">
          <DownloadSimple size={16} /> KiCad layout
        </a>
        <a href={downloads.pinUrl} download="pins.csv">
          <DownloadSimple size={16} /> Pin schedule
        </a>
        <a href={downloads.compUrl} download="components.csv">
          <DownloadSimple size={16} /> Components
        </a>
      </div>
    </>
  );
}

interface DhscEngineeringProps {
  section: string;
  onSelectSection: (sectionId: string) => void;
  onBackToExplorer: () => void;
  onOpenPhoto: (index: number) => void;
}

export function DhscEngineering({
  section,
  onSelectSection,
  onBackToExplorer,
  onOpenPhoto,
}: DhscEngineeringProps) {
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

  return (
    <div className="dhsc-manual">
      <aside>
        <small>{es ? "GUÍA DE INGENIERÍA" : "ENGINEERING GUIDE"}</small>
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
        <select
          aria-label="Chapter"
          value={current.id}
          onChange={(e) => onSelectSection(e.target.value)}
        >
          {sections.map((s, i) => (
            <option key={s.id} value={s.id}>
              {i + 1}. {s.title}
            </option>
          ))}
        </select>
      </aside>
      <article className="dhsc-prose">
        <small>
          {es ? "CAPÍTULO" : "CHAPTER"} {String(index + 1).padStart(2, "0")} {es ? "DE" : "OF"} 12
        </small>
        <h1>{current.title}</h1>
        {pictureIndex !== undefined && (
          <button
            type="button"
            className="dhsc-figure"
            onClick={() => onOpenPhoto(pictureIndex)}
          >
            <img
              src={`/dhs-c/assets/${PHOTOS[pictureIndex].slug}.jpg`}
              alt={PHOTOS[pictureIndex].title}
            />
          </button>
        )}
        <div dangerouslySetInnerHTML={{ __html: htmlParts.before }} />
        {htmlParts.widget === "energy" && <DutyCalculator />}
        {htmlParts.widget === "controller" && <PcbInspector />}
        {htmlParts.after && <div dangerouslySetInnerHTML={{ __html: htmlParts.after }} />}
        <footer>
          {index > 0 ? (
            <button type="button" onClick={() => onSelectSection(CHAPTERS[index - 1])}>
              ← {es ? "Anterior" : "Previous"}
            </button>
          ) : (
            <span />
          )}
          {index + 1 < sections.length ? (
            <button type="button" onClick={() => onSelectSection(CHAPTERS[index + 1])}>
              {sections[index + 1].title} →
            </button>
          ) : (
            <button type="button" onClick={onBackToExplorer}>
              {es ? "Volver al 3D" : "Back to 3D"} →
            </button>
          )}
        </footer>
      </article>
    </div>
  );
}
