import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { CondenserView } from "./CondenserView";
import { initialView } from "./view";

export function Distiller() {
  const es = useLanguage().lang === "es";
  const [view, setView] = useState(initialView);
  const layers = es
    ? [
        [
          "Placa fría",
          "El vapor de la cubeta calentada por el sol cede calor a esta superficie y se condensa. Las gotas escurren hacia el colector.",
        ],
        [
          "Celda Peltier",
          "La corriente eléctrica transporta calor desde la cara fría a la caliente. Así se puede enfriar la placa por debajo del punto de rocío.",
        ],
        [
          "Disipador",
          "Las aletas del disipador de PC aumentan el área que entrega calor al aire. También hay que disipar la energía eléctrica que consume la celda.",
        ],
        [
          "Ventilador",
          "El aire que atraviesa las aletas se lleva el calor y ayuda a mantener la diferencia de temperatura entre las dos caras.",
        ],
      ]
    : [
        [
          "Cold plate",
          "Vapour from the sun-warmed basin gives up heat at this surface. Droplets form and run down into a collector.",
        ],
        [
          "Peltier module",
          "An electric current pumps heat from the cold side to the hot side. This can cool the plate below the dew point.",
        ],
        [
          "Heat sink",
          "The fins of a repurposed PC heat sink expose more surface to the air. They shed both the heat taken from the vapour and the energy supplied to the module.",
        ],
        [
          "Fan",
          "Air passing through the fins carries heat away, helping sustain a temperature difference between the two faces.",
        ],
      ];
  return (
    <>
      <div className="bench-grid">
        <div className="bench-title">
          <p className="instrument-label">DHS-C / {es ? "Destilador solar híbrido" : "Hybrid solar distiller"}</p>
          <h2>{es ? "El condensador" : "The condenser"}</h2>
          <p>
            {es
              ? "El sol evapora el agua. ¿Cómo se convierte ese vapor en gotas? Explorá las cuatro piezas de este modelo conceptual."
              : "Sunlight evaporates the water. How do you turn that vapour back into droplets? Explore the four parts of this concept model."}
          </p>
        </div>
        <CondenserView view={view} setView={setView} />
        <div className="layers">
          {layers.map(([title, text], i) => (
            <div key={i}>
              <button
                aria-expanded={i === view.selected}
                onClick={() =>
                  setView((v) => ({ ...v, selected: v.selected === i ? -1 : i, spread: Math.max(v.spread, 0.77) }))
                }
              >
                <span>0{i + 1}</span>
                {title}
                <span>{view.selected === i ? "−" : "+"}</span>
              </button>
              {view.selected === i && <p>{text}</p>}
            </div>
          ))}
        </div>
      </div>
      <section className="field-note">
        <div>
          <p className="instrument-label">{es ? "Ensayo de campo" : "Field test"} / Montevideo</p>
          <h3>{es ? "El primer prototipo" : "The first prototype"}</h3>
          <p>
            {es
              ? "Dos jornadas de noviembre de 2020, con temperaturas de 16 a 22 °C. Estos datos corresponden al destilador solar original, anterior al DHS-C."
              : "Two days in November 2020, with air temperatures of 16–22 °C. These observations are from the original solar still, before the DHS-C."}
          </p>
        </div>
        <div>
          <strong>1.5 L</strong>
          {es ? "Agua de mar" : "Seawater"}
        </div>
        <div>
          <strong>27.8 °C</strong>
          {es ? "Interior" : "Inside the still"}
        </div>
        <div>
          <strong>300–350 ml</strong>
          {es ? "En unas seis horas de sol" : "In about six hours of sun"}
        </div>
      </section>
    </>
  );
}
