import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { Globe } from "../atlas/Globe";
import { Ambience } from "../atlas/Ambience";
import { places } from "../atlas/earth";
import { ArrowLeft, ArrowRight } from "../icons";
import "../atlas/atlas.css";

function Clock({ zone }: { zone: string }) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: zone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [zone]);
  return <time>{time}</time>;
}

export const Hero = ({ index, select }: { index: number; select: (i: number) => void }) => {
  const { lang, t } = useLanguage();
  const place = places[index];
  const es = lang === "es";

  return (
    <section className="opening">
      <div className="signature">
        <p className="eyebrow">
          {t.about.motto}
        </p>
        <h1>
          <span data-easter-egg="header-name">Juan Ignacio</span> <span>Ramos</span>
        </h1>
        <p className="role">{t.hero.sentence}</p>
      </div>
      <div className="world">
        <Globe index={index} select={select} />
      </div>
      <div className="opening-foot">
        <a href="#about" className="enter">
          <span>
            <ArrowRight size={21} className="rotate-90" />
          </span>
          {t.hero.action}
        </a>
        <Ambience index={index} />
        <div className="station" role="group" aria-label={t.timeline.title}>
          <div>
            <p aria-live="polite">
              {[t.hero.location, "Huntsville, Alabama", es ? "Cannes, Francia" : "Cannes, France"][index]}
            </p>
            <div className="coordinates">
              {Math.abs(place.lat).toFixed(2)}°{place.lat < 0 ? "S" : "N"} {Math.abs(place.lon).toFixed(2)}°
              {place.lon < 0 ? "W" : "E"}
              <span> / </span>
              <Clock zone={place.zone} />
            </div>
          </div>
          <div className="flex">
            <button
              aria-label={es ? "Lugar anterior" : "Previous location"}
              onClick={() => select((index + 2) % 3)}
            >
              <ArrowLeft />
            </button>
            <button aria-label={es ? "Lugar siguiente" : "Next location"} onClick={() => select((index + 1) % 3)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
