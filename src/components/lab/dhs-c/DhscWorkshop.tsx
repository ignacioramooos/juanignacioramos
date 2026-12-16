import { CornersOut } from "@phosphor-icons/react";
import { useLanguage } from "@/i18n/LanguageContext";
import { PHOTOS, TIMELINE } from "./metadata";

interface DhscWorkshopProps {
  onOpenPhoto: (index: number) => void;
  onOpenEngineering: (sectionId: string) => void;
}

export function DhscWorkshop({ onOpenPhoto, onOpenEngineering }: DhscWorkshopProps) {
  const es = useLanguage().lang === "es";
  return (
    <section className="dhsc-log">
      <small>HOMO RODANTES / TALLERINE 2026</small>
      <h1>{es ? "De la cubeta al banco" : "From basin to bench"}</h1>
      <p>
        {es
          ? "La construcción física en las fotografías del equipo. Seleccioná un cuadro para ampliarlo."
          : "The physical build, in the team’s own photographs. Select a frame to inspect it."}
      </p>
      <div className="dhsc-timeline">
        {TIMELINE.map((item) => {
          const photo = PHOTOS[item.photoIndex];
          return (
            <article key={item.date + item.title}>
              <button type="button" onClick={() => onOpenPhoto(item.photoIndex)}>
                <img src={`/dhs-c/assets/${photo.slug}.jpg`} alt={photo.title} loading="lazy" />
                <span className="dhsc-zoom-badge" aria-hidden="true">
                  <CornersOut size={15} />
                </span>
              </button>
              <small>{item.date.toUpperCase()}</small>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </article>
          );
        })}
      </div>
      <button
        type="button"
        className="dhsc-next-link"
        onClick={() => onOpenEngineering("validation")}
      >
        {es ? "Qué ensayar a continuación" : "What to test next"} →
      </button>
    </section>
  );
}
