import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { ArrowLeft, ArrowRight, X } from "@/components/icons";
import { SEOHead } from "@/components/SEOHead";
import { useLanguage } from "@/i18n/LanguageContext";
import { articleUrl, exhibits } from "@/data/spaceCamp";
import "./gallery.css";

const number = (index: number) => String(index + 1).padStart(2, "0");

// Public exhibition photographs from the published essay, separate from the CMS.
const journal = [false, true].map((es) =>
  exhibits.map((image) => ({
    id: image.src,
    image_url: image.src,
    title: es ? image.altEs : image.alt,
    description: null,
    width: image.width,
    height: image.height,
    published_at: null,
    taken_at: null,
  })),
);

function Print({ src, title, move }: { src: string; title: string; move: (delta: number) => void }) {
  const es = useLanguage().lang === "es";
  const [zoom, setZoom] = useState(false);
  const start = useRef<{ x: number; y: number }>();
  const skipClick = useRef(false);

  // Use the unscaled print dimensions so magnification never moves its own target.
  const point = (e: PointerEvent<HTMLButtonElement>) => {
    const frame = e.currentTarget.getBoundingClientRect();
    const photo = e.currentTarget.querySelector("img")!;
    const ratio = (n: number) => 100 * Math.max(0, Math.min(1, n + 0.5)) + "%";
    photo.style.transformOrigin =
      ratio((e.clientX - frame.left - frame.width / 2) / photo.offsetWidth) +
      " " +
      ratio((e.clientY - frame.top - frame.height / 2) / photo.offsetHeight);
  };

  return (
    <button
      className="gallery-print"
      aria-pressed={zoom}
      aria-label={es ? "Ampliar imagen" : "Magnify photograph"}
      onPointerDown={(event) => {
        if (!event.isPrimary) return;
        skipClick.current = false;
        start.current = { x: event.clientX, y: event.clientY };
        event.currentTarget.setPointerCapture(event.pointerId);
        point(event);
      }}
      onPointerMove={(event) => {
        if (zoom && event.isPrimary) point(event);
      }}
      onPointerCancel={() => {
        start.current = undefined;
      }}
      onPointerUp={(event) => {
        if (!start.current || !event.isPrimary) return;
        const dx = event.clientX - start.current.x;
        const dy = event.clientY - start.current.y;
        start.current = undefined;
        skipClick.current = Math.hypot(dx, dy) > 8;
        if (!zoom && Math.abs(dx) > Math.max(50, Math.abs(dy))) move(dx < 0 ? 1 : -1);
      }}
      onClick={(event) => {
        if (event.detail && skipClick.current) return;
        if (!event.detail) event.currentTarget.querySelector("img")!.style.transformOrigin = "center";
        setZoom(!zoom);
      }}
    >
      <img src={src} referrerPolicy="no-referrer" draggable="false" alt={title} />
    </button>
  );
}

const GalleryPage = () => {
  const { lang, setLang } = useLanguage();
  const es = lang === "es";
  const [grid, setGrid] = useState(false);
  const [active, setActive] = useState<number>();
  const [open, setOpen] = useState(false);
  const fromScroll = useRef(false);
  const strip = useRef<HTMLDivElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const [openingPhoto] = useState(() => (matchMedia("(orientation: portrait)").matches ? 1 : 2));
  const grabbed = useRef<{ x: number; left: number; dragging: boolean }>();
  const suppressClick = useRef(false);
  const {
    data: published,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["gallery", "published"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("gallery_images")
        .select("id,title,description,image_url,taken_at,published_at,width,height")
        .eq("published", true)
        .order("published_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
  const fromJournal = published?.length === 0;
  const images = fromJournal ? journal[+es] : (published ?? []);
  const index = Math.min(active ?? (fromJournal ? openingPhoto : 0), images.length - 1);
  const selected = images[index];
  const count = images.length;
  const title = es ? "Galería" : "Gallery";
  const prev = es ? "Anterior" : "Previous";
  const source = fromJournal ? (
    <a className="journal-link" href={articleUrl} referrerPolicy="no-referrer">
      {es ? "Leer la crónica" : "Read the story (ES)"} ↗
    </a>
  ) : null;
  const next = es ? "Siguiente" : "Next";
  const untitled = es ? "Sin título" : "Untitled";
  const date = selected?.taken_at || selected?.published_at;
  const stamp =
    date && new Date(date).toLocaleDateString(es ? "es-UY" : "en-GB", { dateStyle: "long", timeZone: "UTC" });

  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  useLayoutEffect(() => {
    if (fromScroll.current) {
      fromScroll.current = false;
      return;
    }
    if (!selected || open) return;
    const node = strip.current?.children[index] as HTMLElement;
    if (!grid && node) {
      const rail = strip.current!;
      rail.scrollTo({ left: node.offsetLeft + (node.offsetWidth - rail.clientWidth) / 2, behavior: "instant" });
    }
  }, [grid, open, index, selected]);

  useEffect(() => {
    if (!open) return;
    const dialog = viewer.current!;
    dialog.showModal();
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
      dialog.close();
    };
  }, [open]);

  function move(delta: number) {
    if (!count) return;
    const nextIndex = (index + count + delta) % count;
    if (grid && !open) (strip.current?.children[nextIndex] as HTMLElement)?.focus();
    setActive(nextIndex);
  }

  function controls() {
    return (
      <div className="photo-controls">
        <button disabled={count < 2} aria-label={prev} onClick={() => move(-1)}>
          <ArrowLeft size={22} />
        </button>
        <span>
          {number(index)} / {number(count - 1)}
        </span>
        <button disabled={count < 2} aria-label={next} onClick={() => move(1)}>
          <ArrowRight size={22} />
        </button>
      </div>
    );
  }

  return (
    <main
      className="gallery-page"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          move(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <SEOHead
        title={title + " — Juan Ignacio Ramos"}
        description="Personal photo gallery by Juan Ignacio Ramos."
      />
      <header>
        <h1>{title}</h1>
        <a href="https://juanignacioramos.com" referrerPolicy="no-referrer">
          Juan Ignacio Ramos ↗
        </a>
        <button onClick={() => setLang(es ? "en" : "es")}>{es ? "EN" : "ES"}</button>
      </header>
      <div className="gallery-line">
        <p>
          {fromJournal ? (
            <>{es ? "Del blog" : "From the journal"} · Huntsville, Alabama · 2025</>
          ) : (
            <>
              {es ? "Una colección personal" : "A personal collection"}
              {count > 0 && (
                <>
                  {" "}
                  · {count} {es ? (count === 1 ? "imagen" : "imágenes") : count === 1 ? "image" : "images"}
                </>
              )}
            </>
          )}
        </p>
        {selected && (
          <div className="flex gap-5">
            <button aria-pressed={!grid} onClick={() => setGrid(false)}>
              {es ? "Tira" : "Filmstrip"}
            </button>
            <button aria-pressed={grid} onClick={() => setGrid(true)}>
              {es ? "Mosaico" : "Grid"}
            </button>
          </div>
        )}
      </div>
      {!selected ? (
        <div className="gallery-empty">
          {isLoading ? (
            es ? (
              "Cargando…"
            ) : (
              "Loading…"
            )
          ) : isError ? (
            <button onClick={() => void refetch()}>
              {es ? "No se pudo cargar. Reintentar" : "Couldn’t load the gallery. Retry"}
            </button>
          ) : (
            <p>{es ? "Todavía no hay imágenes." : "No images yet."}</p>
          )}
        </div>
      ) : (
        <>
          <div
            ref={strip}
            className={grid ? "contact-sheet" : "filmstrip"}
            onPointerDown={(e) => {
              suppressClick.current = false;
              if (grid || e.pointerType !== "mouse" || e.button !== 0) return;
              grabbed.current = { x: e.clientX, left: e.currentTarget.scrollLeft, dragging: false };
            }}
            onPointerMove={(e) => {
              const drag = grabbed.current;
              if (!drag || !e.buttons) return;
              const rail = e.currentTarget;
              const dx = e.clientX - drag.x;
              if (!drag.dragging && Math.abs(dx) > 6) {
                drag.dragging = true;
                rail.setPointerCapture(e.pointerId);
                rail.classList.add("dragging");
              }
              if (drag.dragging) rail.scrollLeft = drag.left - dx;
            }}
            onPointerUp={(e) => {
              suppressClick.current = !!grabbed.current?.dragging;
              grabbed.current = undefined;
              e.currentTarget.classList.remove("dragging");
            }}
            onPointerCancel={(e) => {
              grabbed.current = undefined;
              e.currentTarget.classList.remove("dragging");
            }}
            onScroll={(e) => {
              if (grid || open) return;
              const rail = e.currentTarget;
              const middle = rail.scrollLeft + rail.clientWidth / 2;
              const i = Array.from(rail.children).findIndex((c) => {
                const el = c as HTMLElement;
                return el.offsetLeft + el.offsetWidth >= middle;
              });
              if (i >= 0 && i !== index) {
                fromScroll.current = true;
                setActive(i);
              }
            }}
          >
            {images.map((img, i) => (
              <button
                key={img.id}
                aria-current={index === i}
                aria-label={number(i) + " · " + (img.title || untitled)}
                onClick={(e) => {
                  if (e.detail && suppressClick.current) return;
                  setActive(i);
                  setOpen(true);
                }}
                onFocus={(e) => {
                  if (!open && e.target.matches(":focus-visible")) setActive(i);
                }}
              >
                <img
                  src={img.image_url}
                  loading={i === index ? "eager" : "lazy"}
                  decoding="async"
                  alt={img.title || untitled}
                  referrerPolicy="no-referrer"
                  draggable="false"
                  style={{ aspectRatio: img.width && img.height ? img.width + "/" + img.height : undefined }}
                />
              </button>
            ))}
          </div>
          {!grid && (
            <div className="gallery-line">
              <div aria-live="polite">
                <h2>{selected.title || untitled}</h2>
                {fromJournal ? source : <time>{stamp}</time>}
              </div>
              {controls()}
            </div>
          )}
        </>
      )}
      <dialog
        ref={viewer}
        aria-label={title}
        onCancel={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false);
        }}
      >
        {open && selected && (
          <>
            <button className="exit-photo" aria-label={es ? "Cerrar" : "Close"} onClick={() => setOpen(false)}>
              <X size={24} />
            </button>
            <Print key={selected.id} src={selected.image_url} title={selected.title || untitled} move={move} />
            <div className="gallery-line">
              <div aria-live="polite">
                <h2>{selected.title || untitled}</h2>
                {selected.description && <p>{selected.description}</p>}
                {fromJournal ? source : <time>{stamp}</time>}
              </div>
              {controls()}
            </div>
          </>
        )}
      </dialog>
    </main>
  );
};
export default GalleryPage;
