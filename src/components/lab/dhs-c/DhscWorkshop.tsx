import { CornersOut } from "@phosphor-icons/react";
import { useLanguage } from "@/i18n/LanguageContext";
import { PHOTOS, TIMELINE } from "./metadata";

interface DhscWorkshopProps {
  onOpenPhoto: (index: number) => void;
  onJumpToValidation: () => void;
}

export function DhscWorkshop({ onOpenPhoto, onJumpToValidation }: DhscWorkshopProps) {
  const es = useLanguage().lang === "es";

  return (
    <section id="dhsc-workshop" className="dhsc-section">
      <div className="dhsc-section-head">
        <div>
          <p className="instrument-label">HOMO RODANTES / TALLERINE 2026</p>
          <h2>{es ? "De la cubeta al banco" : "From basin to bench"}</h2>
          <p className="text-muted-foreground max-w-2xl leading-relaxed">
            {es
              ? "La construcción física documentada en las fotografías del equipo. Tocá cualquier registro para inspeccionarlo en detalle."
              : "The physical build in the team’s own workshop photographs — from the 2020 antecedent to final bench trials."}
          </p>
        </div>
        <button type="button" className="dhsc-inline-cta" onClick={onJumpToValidation}>
          {es ? "Qué ensayar a continuación ↓" : "What to test next ↓"}
        </button>
      </div>

      <div className="dhsc-timeline">
        {TIMELINE.map((item) => {
          const photo = PHOTOS[item.photoIndex];
          return (
            <article key={item.date + item.title}>
              <button
                type="button"
                className="dhsc-photo-trigger"
                onClick={() => onOpenPhoto(item.photoIndex)}
              >
                <img
                  src={`/dhs-c/assets/${photo.slug}.jpg`}
                  alt={photo.title}
                  loading="lazy"
                  className="darkroom-img"
                />
                <span className="dhsc-zoom-badge" aria-hidden="true">
                  <CornersOut size={15} />
                </span>
              </button>
              <small>{item.date.toUpperCase()}</small>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
