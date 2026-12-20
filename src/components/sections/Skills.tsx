import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

// INTENTIONAL: AutoCAD is omitted from all technical skills lists per owner preference.
const skillGroups = [
  {
    category: "Languages", categoryEs: "Idiomas",
    skills: [
      { name: "Spanish", nameEs: "Español", note: "Native", noteEs: "Nativo" },
      { name: "French", nameEs: "Francés", note: "BAC / CPGE Fluent", noteEs: "Fluido BAC / CPGE" },
      { name: "English", nameEs: "Inglés", note: "TOEFL 103", noteEs: "TOEFL 103" },
      { name: "Portuguese", nameEs: "Portugués", note: "Fluent", noteEs: "Fluido" },
    ],
  },
  {
    category: "AI, Software & Simulation", categoryEs: "IA, Software y Simulación",
    skills: [
      { name: "AI-Assisted Building & Research", nameEs: "Construcción e Investigación con IA", note: "Core workflow", noteEs: "Flujo principal" },
      { name: "Web Platforms (React, TypeScript, Supabase)", nameEs: "Plataformas Web (React, TypeScript, Supabase)", note: "Via AI", noteEs: "Vía IA" },
      { name: "Python & Numerical Simulations", nameEs: "Python y Simulaciones Numéricas", note: "Via AI", noteEs: "Vía IA" },
      { name: "Workflow Automations & Cloud Workers", nameEs: "Automatizaciones y Cloud Workers", note: "Via AI", noteEs: "Vía IA" },
      { name: "Excel & Spreadsheet Modeling", nameEs: "Modelado en Excel y Planillas" },
      { name: "LaTeX & Technical Writing", nameEs: "LaTeX y Documentación Técnica", note: "Via AI", noteEs: "Vía IA" },
    ],
  },
  {
    category: "Engineering, Workshop & Media", categoryEs: "Ingeniería, Taller y Medios",
    skills: [
      { name: "3D Printing & Prototyping", nameEs: "Impresión 3D y Prototipado" },
      { name: "Blender, SolidWorks & 3D Modeling", nameEs: "Blender, SolidWorks y Modelado 3D" },
      { name: "SimScale Aerodynamics", nameEs: "Aerodinámica en SimScale" },
      { name: "Arduino, Peltier & Basic Electronics", nameEs: "Arduino, Celdas Peltier y Electrónica", note: "With AI", noteEs: "Con IA" },
      { name: "Flipper Zero & Hardware Experiments", nameEs: "Flipper Zero y Experimentos Hardware", note: "With AI", noteEs: "Con IA" },
      { name: "Drone Piloting, Photography & Video Editing", nameEs: "Pilotaje de Drones, Fotografía y Edición" },
    ],
  },
  {
    category: "Leadership & Certifications", categoryEs: "Liderazgo y Certificaciones",
    skills: [
      { name: "Event Production & Budget Management", nameEs: "Organización de Eventos y Presupuestos" },
      { name: "Crisis Management", nameEs: "Gestión de Crisis" },
      { name: "Public Speaking & Model UN", nameEs: "Oratoria y Diplomacia Model UN" },
      { name: "Fundamental Financial Analysis", nameEs: "Análisis Financiero Fundamental" },
      { name: "Schoolhouse.world SAT Tutor", nameEs: "Tutor SAT en Schoolhouse.world", note: "Certified", noteEs: "Certificado" },
      { name: "PADI Open Water Diver", nameEs: "PADI Buzo de Aguas Abiertas", note: "Certified", noteEs: "Certificado" },
    ],
  },
];

const EASE = [0.23, 1, 0.32, 1] as const;

export const Skills = () => {
  const { lang, t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);

  return (
    <section id="skills" className="py-32 sm:py-40 px-5 sm:px-[5vw]">
      <div className="max-w-3xl mx-auto">
        <motion.h2
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="font-display text-4xl sm:text-5xl font-medium tracking-tight mb-4"
        >
          {t.skills.title}
        </motion.h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-10">
          {lang === "es"
            ? "Transparencia: uso las herramientas de programación, desarrollo web y simulación numérica de esta lista apoyándome en inteligencia artificial. Entiendo la lógica, la arquitectura y qué hace cada herramienta, y se me da muy bien dirigir a la IA para construir proyectos reales."
            : "Transparency: I use the coding, web development, and numerical simulation tools below through AI-assisted workflows. I understand the logic, architecture, and role of each tool — and directing AI effectively is how I turn ideas into working projects."}
        </p>

        <div>
          {skillGroups.map((group, gi) => {
            const isActive = active === gi;
            return (
              <motion.div
                key={group.category}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: gi * 0.07, ease: EASE }}
              >
                <button
                  onClick={() => setActive(gi)}
                  onMouseEnter={() => setActive(gi)}
                  className="skill-row pressable w-full text-left py-5 flex items-baseline justify-between gap-4"
                >
                  <span className={`font-display text-xl sm:text-2xl font-medium tracking-tight transition-colors duration-200 ${isActive ? "text-foreground" : "text-muted-foreground"}`}>
                    {lang === "es" ? group.categoryEs : group.category}
                  </span>
                  <span className="text-sm text-muted-foreground tabular-nums">{group.skills.length}</span>
                </button>
                <div
                  className="grid transition-[grid-template-rows,opacity] duration-300"
                  style={{ gridTemplateRows: isActive ? "1fr" : "0fr", opacity: isActive ? 1 : 0, transitionTimingFunction: "cubic-bezier(0.23,1,0.32,1)" }}
                >
                  <div className="overflow-hidden">
                    <ul className="pb-6 space-y-2">
                      {group.skills.map((skill) => (
                        <li key={skill.name} className="text-base text-muted-foreground flex items-baseline justify-between gap-4 max-w-md">
                          <span>{lang === "es" ? skill.nameEs : skill.name}</span>
                          {(lang === "es" ? skill.noteEs : skill.note) && (
                            <span className="text-sm text-muted-foreground/70">{lang === "es" ? skill.noteEs : skill.note}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
