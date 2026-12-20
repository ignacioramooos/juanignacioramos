import { type KeyboardEvent, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/i18n/LanguageContext";
import { MonteCarloPlot } from "./MonteCarloPlot";
import { sampleCountForProgress } from "./monteCarlo";
import { PROJECT_TIMELINE } from "./projectTimeline";
import { ExternalLink } from "../icons";
import "./waypoints.css";

const TOTAL = PROJECT_TIMELINE.length;
const DETENT_ZONE = 0.28; // fraction of each step width that resists leaving a project stop

/** Pull raw slider input gently onto each project stop to create tactile resistance. */
function applyDetent(raw: number): number {
  const clamped = Math.min(1, Math.max(0, raw));
  const step = 1 / (TOTAL - 1);
  const nearest = Math.round(clamped / step);
  const center = nearest * step;
  const d = (clamped - center) / step; // [-0.5, 0.5]
  const absD = Math.abs(d);

  if (absD <= DETENT_ZONE) return center;

  const t = (absD - DETENT_ZONE) / (0.5 - DETENT_ZONE); // (0, 1]
  const eased = Math.pow(t, 1.35) * 0.5;
  return Math.min(1, Math.max(0, center + Math.sign(d) * eased * step));
}

export function Waypoints() {
  const { lang, t } = useLanguage();
  const es = lang === "es";
  const [progress, setProgress] = useState(0);

  const activeIdx = Math.min(TOTAL - 1, Math.round(progress * (TOTAL - 1)));
  const item = PROJECT_TIMELINE[activeIdx];
  const date = es ? item.dateEs : item.date;
  const title = es ? item.titleEs : item.title;
  const note = es ? item.noteEs : item.note;
  const linkLabel = es ? item.linkLabelEs : item.linkLabel;
  const isExternal = item.href?.startsWith("http") ?? false;
  const activeSamples = sampleCountForProgress(progress);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(TOTAL - 1, activeIdx + 1);
      setProgress(next / (TOTAL - 1));
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      const prev = Math.max(0, activeIdx - 1);
      setProgress(prev / (TOTAL - 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      setProgress(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setProgress(1);
    }
  };

  const plotAria = es
    ? `Integración Monte Carlo con signo (${activeSamples} muestras)`
    : `Signed Monte Carlo integration (${activeSamples} samples)`;

  return (
    <section id="journey" className="waypoints" aria-label={t.timeline.ariaLabel}>
      <div>
        <h2 className="eyebrow">{es ? "Línea de tiempo · 2019–2026" : "Timeline · 2019–2026"}</h2>

        <div className="tl-meta">
          <span className="tl-date">{date}</span>
          <span className="tl-count">
            {String(activeIdx + 1).padStart(2, "0")} / {TOTAL}
          </span>
        </div>

        <div key={activeIdx} className="journal-entry" aria-live="polite">
          <h3 className="tl-title">{title}</h3>
          <p>{note}</p>
          {item.href && linkLabel ? (
            isExternal ? (
              <a href={item.href} target="_blank" rel="noreferrer">
                {linkLabel}
                <ExternalLink />
              </a>
            ) : (
              <Link to={item.href}>
                {linkLabel}
                <ExternalLink />
              </Link>
            )
          ) : (
            <span className="tl-link-spacer" aria-hidden="true" />
          )}
        </div>

        <div className="tl-scrub">
          <input
            type="range"
            value={progress}
            min={0}
            max={1}
            step={0.001}
            onChange={(e) => setProgress(applyDetent(+e.target.value))}
            onKeyDown={handleKeyDown}
            aria-valuetext={`${date} · ${title} · N ${activeSamples}`}
            aria-label={t.timeline.scrubberLabel}
          />
          <div className="tl-ticks" aria-hidden="true">
            {PROJECT_TIMELINE.map((m, i) => (
              <button
                key={`${m.date}-${m.title}`}
                type="button"
                tabIndex={-1}
                data-active={i === activeIdx}
                data-passed={i <= activeIdx}
                onClick={() => setProgress(i / (TOTAL - 1))}
              />
            ))}
          </div>
          <div className="tl-bounds" aria-hidden="true">
            <span>2019</span>
            <span>2026</span>
          </div>
        </div>
      </div>

      <MonteCarloPlot progress={progress} ariaLabel={plotAria} compact />
    </section>
  );
}
