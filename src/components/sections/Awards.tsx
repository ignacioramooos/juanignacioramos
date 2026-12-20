import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

const awards = [
  {
    title: 'BAC "Mention Très Bien" (16/20)',
    description: "Highest Honors in the French Baccalauréat (16/20 overall, 16/20 Mathematics, 15/20 Physics-Chemistry) — top 10–15% of the national cohort.",
    descriptionEs: "Honores Máximos en el Baccalauréat Français (16/20 general, 16/20 en Matemática, 15/20 en Física-Química) — top 10–15% de la cohorte nacional.",
    year: "2025",
  },
  {
    title: "Advanced Space Academy Scholarship",
    titleEs: "Beca Advanced Space Academy",
    description: "Competitive merit-based scholarship to attend Advanced Space Academy at the U.S. Space & Rocket Center in Huntsville, Alabama, earned after four application cycles.",
    descriptionEs: "Beca competitiva por mérito para asistir al Advanced Space Academy en el U.S. Space & Rocket Center (Huntsville, Alabama), obtenida tras cuatro ciclos de postulación.",
    year: "2025",
  },
  {
    title: "Schoolhouse.world Honorary SAT Certification",
    titleEs: "Certificación Honoraria SAT Schoolhouse.world",
    description: "Awarded Honorary Certification in the SAT Prep Course Challenge and selected as international SAT Mathematics Bootcamp tutor.",
    descriptionEs: "Distinguido con Certificación Honoraria en el SAT Prep Course Challenge y seleccionado como tutor internacional del Bootcamp de Matemática SAT.",
    year: "2026",
  },
  {
    title: "MUN Best Delegate",
    titleEs: "MUN Mejor Delegado",
    description: "Recognized for exceptional diplomatic communication, negotiation, and analytical rigor prior to serving as LFMUN Co-Secretary General.",
    descriptionEs: "Reconocido por comunicación diplomática, negociación y rigor analítico excepcionales antes de asumir como Co-Secretario General de LFMUN.",
    year: "2024",
  },
];

const EASE = [0.23, 1, 0.32, 1] as const;

export const Awards = () => {
  const { lang, t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [lit, setLit] = useState(0);
  const [pinned, setPinned] = useState(false);

  // One name at a time is lit, cycling every two seconds.
  useEffect(() => {
    if (reduceMotion || pinned) return;
    const id = setInterval(() => setLit((v) => (v + 1) % awards.length), 2000);
    return () => clearInterval(id);
  }, [reduceMotion, pinned]);

  return (
    <section id="awards" className="py-32 sm:py-40 px-5 sm:px-[5vw]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <p className="text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.2] tracking-tight max-w-4xl">
            <span className="text-foreground">{t.awards.title}: </span>
            {awards.map((award, i) => (
              <span key={i}>
                <button
                  aria-pressed={pinned && lit===i}
                  onClick={()=>{setLit(i);setPinned(!pinned || lit!==i);}}
                  className={`name-cycle inline text-left hover:text-foreground ${lit === i ? "text-foreground" : "text-muted-foreground"}`}
                  title={lang === "es" ? award.descriptionEs : award.description}
                >
                  {lang === "es" && award.titleEs ? award.titleEs : award.title} ({award.year})
                </button>
                {i < awards.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
          <p className="text-base text-muted-foreground mt-8 max-w-xl leading-relaxed">
            {lang === "es" ? awards[lit].descriptionEs : awards[lit].description}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
