import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { ArrowRight, CaretLeft, CaretRight, CornersOut, X } from "@phosphor-icons/react";
import { PHOTOS, TIMELINE } from "./metadata";

interface DhscWorkshopProps {
  es: boolean;
  photoIndex: number | null;
  onSelectPhoto: (idx: number | null) => void;
  onOpenValidation: () => void;
}

export function DhscWorkshop({
  es,
  photoIndex,
  onSelectPhoto,
  onOpenValidation,
}: DhscWorkshopProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState(false);

  // Reset zoom whenever photo changes
  useEffect(() => {
    setZoomed(false);
  }, [photoIndex]);

  // Open/close native <dialog> in top layer via showModal()
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (photoIndex !== null) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [photoIndex]);

  // Keyboard navigation while lightbox is open
  useEffect(() => {
    if (photoIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        onSelectPhoto((photoIndex - 1 + PHOTOS.length) % PHOTOS.length);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onSelectPhoto((photoIndex + 1) % PHOTOS.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [photoIndex, onSelectPhoto]);

  // Fallback light-dismiss for browsers without native <dialog closedby="any">
  const handleDialogClick = (event: MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!inside) dialog.close();
  };

  const trackOrigin = (e: PointerEvent<HTMLButtonElement>) => {
    const img = e.currentTarget.querySelector("img");
    if (!img) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    img.style.transformOrigin = `${xPct.toFixed(1)}% ${yPct.toFixed(1)}%`;
  };

  const activePhoto = photoIndex !== null ? PHOTOS[photoIndex] : null;

  return (
    <section id="build-log" className="dhsc-section">
      {/* 2020 Montevideo Antecedent Field Test */}
      <div className="field-note !border-t-0 !pt-0">
        <div>
          <p className="instrument-label">
            04 / {es ? "ANTECEDENTE DE CAMPO · MONTEVIDEO 2020" : "FIELD ANTECEDENT · MONTEVIDEO 2020"}
          </p>
          <h3>{es ? "El primer prototipo" : "The first prototype"}</h3>
          <p>
            {es
              ? "Dos jornadas de noviembre de 2020 con temperaturas de 16 a 22 °C sobre el destilador solar original, punto de partida experimental que seis años después evolucionó en el DHS-C."
              : "Two November 2020 days at 16–22 °C ambient on the original scrap-built solar still — the experimental baseline that evolved six years later into the hybrid DHS-C."}
          </p>
        </div>
        <div>
          <strong>1.5 L</strong>
          {es ? "Carga de agua de mar" : "Seawater charge"}
        </div>
        <div>
          <strong>27.8 °C</strong>
          {es ? "Interior de cámara" : "Chamber peak"}
        </div>
        <div>
          <strong>300–350 ml</strong>
          {es ? "En ~6 horas de sol" : "Across ~6 hours of sun"}
        </div>
      </div>

      {/* 2026 Workshop Chronicle */}
      <div className="dhsc-section-head mt-14">
        <div>
          <p className="instrument-label">
            {es ? "BITÁCORA DE TALLER · TALLERINE 2026" : "WORKSHOP CHRONICLE · TALLERINE 2026"}
          </p>
          <h2>{es ? "De la cubeta al banco" : "From basin to bench"}</h2>
        </div>
        <p className="dhsc-lead">
          {es
            ? "Registro fotográfico real de construcción, fallas eléctricas e integración en laboratorio. Tocá cualquier placa para inspeccionarla en detalle."
            : "Primary photographic evidence of chamber fabrication, condenser assembly, integration faults, and hydraulic bench testing. Select any plate to inspect and magnify."}
        </p>
      </div>

      <div className="dhsc-contact-sheet">
        {TIMELINE.map((item, idx) => {
          const photo = PHOTOS[item.photoIndex];
          const title = es ? item.titleEs : item.title;
          return (
            <article key={item.date + item.title} className="dhsc-plate-card">
              <button
                type="button"
                className="dhsc-plate-thumb"
                onClick={() => onSelectPhoto(item.photoIndex)}
                aria-label={`${es ? "Ampliar" : "Inspect"}: ${title}`}
              >
                <img
                  src={`/dhs-c/assets/${photo.slug}.jpg`}
                  alt={es ? photo.titleEs : photo.title}
                  loading="lazy"
                />
                <span className="dhsc-plate-num">0{idx + 1}</span>
                <span className="dhsc-plate-expand" aria-hidden="true">
                  <CornersOut size={14} />
                </span>
              </button>
              <p className="instrument-label mt-3">{es ? item.dateEs : item.date}</p>
              <h3>{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {es ? item.textEs : item.text}
              </p>
            </article>
          );
        })}
      </div>

      <div className="mt-10">
        <button type="button" className="dhsc-inline-jump" onClick={onOpenValidation}>
          {es ? "Ver protocolo de validación pendiente" : "Read pending validation protocol"} <ArrowRight size={14} />
        </button>
      </div>

      {/* Native Top-Layer Modal Lightbox */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        className="dhsc-lightbox"
        aria-label={activePhoto ? (es ? activePhoto.titleEs : activePhoto.title) : "Workshop photograph"}
        onClose={() => onSelectPhoto(null)}
        onClick={handleDialogClick}
      >
        {activePhoto && photoIndex !== null && (
          <div className="dhsc-lightbox-inner">
            <div className="dhsc-lightbox-bar">
              <span className="instrument-label">
                {String(photoIndex + 1).padStart(2, "0")} / {String(PHOTOS.length).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSelectPhoto((photoIndex - 1 + PHOTOS.length) % PHOTOS.length)}
                  aria-label={es ? "Foto anterior" : "Previous photograph"}
                >
                  <CaretLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectPhoto((photoIndex + 1) % PHOTOS.length)}
                  aria-label={es ? "Siguiente foto" : "Next photograph"}
                >
                  <CaretRight size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  aria-label={es ? "Cerrar" : "Close"}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <button
              type="button"
              className="dhsc-lightbox-stage"
              aria-pressed={zoomed}
              aria-label={es ? "Ampliar fotografía" : "Magnify photograph"}
              onPointerDown={(e) => {
                if (e.isPrimary) trackOrigin(e);
              }}
              onPointerMove={(e) => {
                if (zoomed && e.isPrimary) trackOrigin(e);
              }}
              onClick={() => setZoomed((z) => !z)}
            >
              <img
                src={`/dhs-c/assets/${activePhoto.slug}.jpg`}
                alt={es ? activePhoto.titleEs : activePhoto.title}
                draggable={false}
              />
            </button>

            <div className="dhsc-lightbox-caption">
              <h3>{es ? activePhoto.titleEs : activePhoto.title}</h3>
              <p>{es ? activePhoto.captionEs : activePhoto.caption}</p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
