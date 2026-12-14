import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useLanguage } from "@/i18n/LanguageContext";
import { places, rad } from "./earth";
import { ExternalLink } from "../icons";
import "./waypoints.css";

type Plate = {
  names: [string, string];
  stars: [string, number, number, number][]; // name, RA in hours, declination in degrees, magnitude
  edges: number[][];
};
const plates: Plate[] = [
  {
    names: ["Southern Cross", "Cruz del Sur"],
    stars: [
      ["Acrux", 12.443, -63.1, 0.76],
      ["Gacrux", 12.52, -57.11, 1.6],
      ["Mimosa", 12.795, -59.69, 1.25],
      ["Imai", 12.252, -58.75, 2.8],
    ],
    edges: [
      [0, 1],
      [2, 3],
    ],
  },
  {
    names: ["Big Dipper", "El Carro"],
    stars: [
      ["Dubhe", 11.06, 61.75, 1.79],
      ["Merak", 11.03, 56.38, 2.37],
      ["Phecda", 11.9, 53.69, 2.44],
      ["Megrez", 12.26, 57.03, 3.31],
      ["Alioth", 12.9, 55.96, 1.77],
      ["Mizar", 13.4, 54.93, 2.27],
      ["Alkaid", 13.79, 49.31, 1.86],
    ],
    edges: [
      [0, 1, 2, 3, 0],
      [3, 4, 5, 6],
    ],
  },
  {
    names: ["Cassiopeia", "Casiopea"],
    stars: [
      ["Caph", 0.153, 59.15, 2.27],
      ["Schedar", 0.675, 56.54, 2.23],
      ["Navi", 0.95, 60.72, 2.47],
      ["Ruchbah", 1.43, 60.24, 2.66],
      ["Segin", 1.907, 63.67, 3.35],
    ],
    edges: [[0, 1, 2, 3, 4]],
  },
];

// Tangent-plane coordinates for a small field, east to the left as on a sky chart.
function chart(plate: Plate) {
  const count = plate.stars.length;
  const lon = plate.stars.reduce((s, p) => s + p[1], 0) / count;
  const lat = (plate.stars.reduce((s, p) => s + p[2], 0) * rad) / count;
  const xy = plate.stars.map(([, ra, dec]) => {
    const a = (ra - lon) * 15 * rad,
      b = dec * rad;
    const front = Math.cos(b) * Math.cos(a);
    const z = Math.sin(b) * Math.sin(lat) + front * Math.cos(lat);
    return [(-Math.cos(b) * Math.sin(a)) / z, (front * Math.sin(lat) - Math.sin(b) * Math.cos(lat)) / z];
  });
  const scale = 144 / Math.max(...xy.map(([x, y]) => Math.hypot(x, y)));
  return xy.map(([x, y]) => [x * scale, y * scale]);
}

function SkyPlate({ index }: { index: number }) {
  const es = useLanguage().lang === "es";
  const plate = plates[index];
  const points = chart(plate);
  const [focus, setFocus] = useState(0);
  const [name, ra, dec] = plate.stars[focus];
  return (
    <div className="sky-plate" role="group" aria-label={plate.names[+es]}>
      <div className="finder">
        <svg aria-hidden viewBox="-222 -222 444 444" fill="none" stroke="currentColor">
          <g opacity=".32" strokeWidth=".7">
            <circle r="201" />
            <circle r="192" />
            <circle r="134" strokeDasharray="2 5" />
            <circle r="67" strokeDasharray="2 5" />
            <path d="M-200 0H200M0-200V200" strokeDasharray="2 5" />
            {Array.from({ length: 180 }, (_, i) => (
              <path key={i} d={i % 5 ? "M0 201v4" : "M0 201v10"} transform={"rotate(" + i * 2 + ")"} />
            ))}
          </g>
          <g opacity=".6" stroke="none" fill="currentColor">
            {Array.from({ length: 152 }, (_, i) => {
              const r = Math.sqrt(((i * 37) % 153) / 153) * 185;
              return (
                <circle key={i} cx={Math.cos(i * 28) * r} cy={Math.sin(i * 28) * r} r={i % 7 === 0 ? 1 : 0.55} />
              );
            })}
          </g>
          {plate.edges.map((path, i) => (
            <motion.polyline
              key={i}
              points={path.map((n) => points[n].join(",")).join(" ")}
              stroke="var(--signal)"
              strokeWidth="1.25"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}
        </svg>
        {plate.stars.map(([label, , , mag], i) => (
          <button
            key={label}
            style={{ left: 50 + points[i][0] / 4.44 + "%", top: 50 + points[i][1] / 4.44 + "%" }}
            aria-label={label}
            aria-pressed={i === focus}
            onClick={() => setFocus(i)}
            onPointerEnter={() => setFocus(i)}
            onFocus={() => setFocus(i)}
          >
            <i style={{ width: 10 - 1.6 * mag }} />
          </button>
        ))}
      </div>
      <div className="sky-readout" aria-live="polite">
        <span>
          {plate.names[+es]} · {name}
        </span>
        <span>
          α {ra.toFixed(2)} h &nbsp; δ {dec.toFixed(2)}°
        </span>
      </div>
    </div>
  );
}

export function Waypoints({ index, select }: { index: number; select: (n: number) => void }) {
  const { lang, t } = useLanguage();
  const es = lang === "es";
  const stories = es
    ? [
        [
          "Nov 2020",
          "Un destilador hecho con materiales recuperados. El primer ensayo en Montevideo produjo entre 300 y 350 ml de agua destilada.",
          "Explorar el condensador",
        ],
        [
          "May 2025",
          "Una beca me llevó al Advanced Space Academy. En el Davidson Center pude ver de cerca el Saturn V.",
          "Leer la historia",
        ],
        [
          "Sep 2026",
          "En el Lycée Stanislas, el programa MPSI reúne matemáticas, física y ciencias de la ingeniería.",
          "Probar el doble péndulo",
        ],
      ]
    : [
        [
          "Nov 2020",
          "A solar still built from scrap. The first field test in Montevideo yielded 300–350 ml of distilled water.",
          "Explore the condenser",
        ],
        [
          "May 2025",
          "A scholarship took me to Advanced Space Academy. At the Davidson Center, I got to see the Saturn V up close.",
          "Read the story",
        ],
        [
          "Sep 2026",
          "At Lycée Stanislas, the MPSI programme brings together mathematics, physics and engineering science.",
          "Try the double pendulum",
        ],
      ];
  const [date, caption, action] = stories[index];

  return (
    <section id="journey" className="waypoints" aria-label={t.timeline.ariaLabel}>
      <div>
        <h2 className="eyebrow">{t.timeline.title}</h2>
        <div className="stops">
          {places.map((p, i) => (
            <button key={p.name} aria-pressed={index === i} onClick={() => select(i)}>
              <span>{stories[i][0]}</span>
              {p.name}
            </button>
          ))}
        </div>
        <div key={index} className="journal-entry" aria-live="polite">
          <p>{caption}</p>
          <Link to={["/lab", "/blog/space-camp-un-ano", "/lab?experiment=pendulum"][index]}>
            {action}
            <ExternalLink />
          </Link>
        </div>
        <input
          type="range"
          value={index}
          min={0}
          max={2}
          onChange={(e) => select(+e.target.value)}
          aria-valuetext={date + " · " + places[index].name}
          aria-label={t.timeline.scrubberLabel}
        />
      </div>
      <SkyPlate key={index} index={index} />
    </section>
  );
}
