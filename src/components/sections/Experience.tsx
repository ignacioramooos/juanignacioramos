import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Plus } from "@/components/icons";
import { useLanguage } from "@/i18n/LanguageContext";

const experiences = [
  {
    year: "2026",
    role: "Event Organizer & Platform Builder", roleEs: "Organizador de Eventos y Creador de Plataforma",
    org: "BDE Stanislas Cannes (bdestancannes.com)", orgEs: "BDE Stanislas Cannes (bdestancannes.com)",
    location: "Cannes, France", locationEs: "Cannes, Francia",
    details: [
      "Built and run bdestancannes.com (developed with AI-assisted coding) for the student union at Institut Stanislas Cannes.",
      "Set up digital ticketing, Google Wallet passes, QR door check-in, and student membership tracking across ten classes (349 students).",
      "Co-organizing the 2026–2027 student calendar, including the Bal Masqué, student polls, and the photo gallery.",
    ],
    detailsEs: [
      "Construí y administro bdestancannes.com (desarrollada con programación asistida por IA) para el centro de estudiantes del Institut Stanislas Cannes.",
      "Implementé entradas digitales, pases para Google Wallet, control de acceso con QR y seguimiento de adhesión estudiantil en diez clases (349 alumnos).",
      "Co-organizo el calendario estudiantil 2026–2027, incluyendo el Bal Masqué, votaciones y galería de fotos.",
    ],
  },
  {
    year: "2026",
    role: "Founder & Builder", roleEs: "Fundador y Constructor",
    org: "Cor Ad Cor (coradcor.org)", orgEs: "Cor Ad Cor (coradcor.org)",
    location: "Active development", locationEs: "En desarrollo activo",
    details: [
      "Building a private, free, human-first platform for writing, personal reflection, and optional peer listening (built with AI-assisted software development and research).",
      "Designed separate journeys for people who need a quiet place to write or be heard and trained Listeners who offer presence without trying to 'fix' anyone.",
      "Includes clear safety boundaries and local crisis resources for Uruguay — explicitly non-clinical, not therapy, and never replacing human care with AI.",
    ],
    detailsEs: [
      "Construyendo un espacio privado, gratuito y humano para escribir, reflexionar a tu ritmo y pedir escucha entre pares (desarrollado con ayuda de IA en código e investigación).",
      "Diseñé recorridos separados para quienes necesitan escribir o ser escuchados y para oyentes formados en acompañar sin intentar 'arreglar' al otro.",
      "Mantiene límites de seguridad claros y derivación a líneas de ayuda en Uruguay — no es terapia ni atención clínica, y nunca reemplaza a las personas con IA.",
    ],
  },
  {
    year: "2026",
    role: "Co-Founder", roleEs: "Cofundador",
    org: "Foro Ágora (foroagora.org)", orgEs: "Foro Ágora (foroagora.org)",
    location: "Montevideo, Uruguay · Remote", locationEs: "Montevideo, Uruguay · Remoto",
    details: [
      "Co-founded a non-profit youth financial education initiative in Uruguay with Nicolás Sales, teaching how companies, markets, and valuation work through fundamental analysis — never trading tips.",
      "Ran our first in-person open class at Casa INJU (with INJU / MIDES support) in July 2026 with 36 registered students.",
      "Expanded the site (with AI-assisted development) to include digital classrooms and a math practice hub for preparatory students at foroagora.org/maths.",
    ],
    detailsEs: [
      "Cofundé junto a Nicolás Sales una iniciativa sin fines de lucro de educación financiera para jóvenes en Uruguay, enfocada en entender empresas y valuación mediante análisis fundamental — nunca consejos de trading.",
      "Dictamos la primera clase presencial abierta en Casa INJU (con apoyo de INJU / MIDES) en julio de 2026 con 36 estudiantes inscriptos.",
      "Amplié la plataforma (programando con ayuda de IA) para sumar aulas digitales abiertas y un espacio de práctica de matemática en foroagora.org/maths.",
    ],
  },
  {
    year: "2026",
    role: "Freelance Web & Automation Projects", roleEs: "Proyectos Independientes Web y de Automatización",
    org: "TRADAZUR · Ana Schaffner · ICI · 8 de Aches", orgEs: "TRADAZUR · Ana Schaffner · ICI · 8 de Aches",
    location: "France & Uruguay", locationEs: "Francia y Uruguay",
    details: [
      "Using AI-assisted engineering workflows, built an internal margin, logistics, and invoice-tracking tool for beverage wholesaler TRADAZUR in France.",
      "Built the digital architectural portfolio for architect and landscape designer Ana Schaffner (covering 30 years of work between France and Uruguay) and an online store for 8 de Aches with Mercado Pago.",
      "Performed an authorized passive website security review for Instituto de Cardiología Integral (ici.org.uy) to help their team fix basic web vulnerabilities.",
    ],
    detailsEs: [
      "Apoyándome en flujos de desarrollo con IA, construí una herramienta interna de seguimiento de facturas, logística y márgenes para la distribuidora mayorista TRADAZUR en Francia.",
      "Desarrollé el portafolio digital de la arquitecta y paisajista Ana Schaffner (30 años de obra entre Francia y Uruguay) y la tienda online de 8 de Aches integrada con Mercado Pago.",
      "Realicé una revisión pasiva y autorizada de seguridad web para el Instituto de Cardiología Integral (ici.org.uy) para ayudarlos a corregir vulnerabilidades básicas.",
    ],
  },
  {
    year: "2026",
    role: "SAT Bootcamp Tutor", roleEs: "Tutor de Bootcamp SAT",
    org: "Schoolhouse.world (College Board Partner)", orgEs: "Schoolhouse.world (Socio de College Board)",
    location: "Remote", locationEs: "Remoto",
    details: [
      "Earned Honorary Certification in the SAT Prep Course Challenge.",
      "Selected to tutor international students in SAT mathematics during the March Bootcamp.",
    ],
    detailsEs: [
      "Obtuve Certificación Honoraria en el SAT Prep Course Challenge.",
      "Seleccionado para acompañar y enseñar matemática SAT a estudiantes internacionales en el Bootcamp de Marzo.",
    ],
  },
  {
    year: "2025",
    role: "Co-Secretary General", roleEs: "Co-Secretario General",
    org: "LFMUN — Lycée Français Model United Nations", orgEs: "LFMUN — Model United Nations del Lycée Français",
    location: "Montevideo, Uruguay", locationEs: "Montevideo, Uruguay",
    details: [
      "Led academic and logistical organization for 150+ participants across 13 schools after four years in Model UN (2021–2025).",
      "Chaired debates on ethics, technology, and drones in international humanitarian law.",
      "Designed and 3D-printed the conference awards; recognized as Best Delegate in 2024.",
    ],
    detailsEs: [
      "Lideré la organización académica y logística para más de 150 participantes de 13 colegios tras cuatro años en Model UN (2021–2025).",
      "Presidí debates sobre ética, tecnología y uso de drones en derecho internacional humanitario.",
      "Diseñé e imprimí en 3D los premios de la conferencia; reconocido como Mejor Delegado en 2024.",
    ],
  },
  {
    year: "2025",
    role: "Student Event Organizer", roleEs: "Organizador de Eventos Estudiantiles",
    org: "Lycée Français Jules Supervielle & Warmup Method", orgEs: "Lycée Français Jules Supervielle y Warmup Method",
    location: "Montevideo, Uruguay", locationEs: "Montevideo, Uruguay",
    details: [
      "Organized eight student and community events (including La Nuit 28/02 with 821 tickets, La Nuit 2 with 1,246 tickets, La Nuit 3, La Fet 1 & 2, our graduation gala, Proyecto LEA, and LFMUN), plus two events at Warmup Method.",
      "Managed budgets totaling over 1,382,000 UYU (~$35,000 USD), coordinating suppliers, security, and paid staff.",
      "Set up QR access control for 1,250+ attendees and recovered from a corrupted logistics database and last-minute venue change 24 hours before launch.",
    ],
    detailsEs: [
      "Organicé ocho eventos estudiantiles y comunitarios (incluyendo La Nuit 28/02 con 821 entradas, La Nuit 2 con 1.246 entradas, La Nuit 3, La Fet 1 y 2, nuestro bal de graduación, Proyecto LEA y LFMUN), además de dos eventos en Warmup Method.",
      "Gestioné presupuestos por más de 1.382.000 UYU (~$35.000 USD), coordinando proveedores, seguridad y personal.",
      "Armé control de acceso con QR para más de 1.250 asistentes y resolví en 24 horas la caída de una planilla logística y un cambio de predio de último momento.",
    ],
  },
  {
    year: "2025",
    role: "Construction Volunteer & Drone Surveyor", roleEs: "Voluntario de Construcción y Relevador con Drones",
    org: "TECHO Uruguay", orgEs: "TECHO Uruguay",
    location: "Uruguay", locationEs: "Uruguay",
    details: [
      "Helped build transitional housing with families in informal settlements.",
      "Flew aerial surveys with my personal drone to help plan site logistics and document construction progress.",
    ],
    detailsEs: [
      "Participé en la construcción de viviendas transitorias junto a familias en asentamientos.",
      "Realicé tomas y relevamientos aéreos con mi drone para ayudar con la logística y registrar el avance de obra.",
    ],
  },
  {
    year: "2022",
    role: "Operations Intern", roleEs: "Pasante de Operaciones",
    org: "LKSUR (Infrastructure & Sanitation)", orgEs: "LKSUR (Infraestructura y Saneamiento)",
    location: "Montevideo, Uruguay", locationEs: "Montevideo, Uruguay",
    details: [
      "Reviewed past civil-infrastructure and sanitation project files during a short internship in June 2022.",
    ],
    detailsEs: [
      "Revisé archivos y documentación de obras civiles y de saneamiento durante una pasantía corta en junio de 2022.",
    ],
  },
];

const EASE = [0.23, 1, 0.32, 1] as const;

// Loose scatter: three alternating placements on a 12-column grid.
const placements = [
  "lg:col-start-1 lg:col-span-6",
  "lg:col-start-8 lg:col-span-5 lg:-mt-20",
  "lg:col-start-3 lg:col-span-7",
];

export const Experience = () => {
  const [expanded, setExpanded] = useState<number | null>(null);
  const { lang, t } = useLanguage();
  const reduceMotion = useReducedMotion();

  return (
    <section id="experience" className="py-32 sm:py-40 px-5 sm:px-[5vw]">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="font-display text-4xl sm:text-5xl font-medium tracking-tight mb-24"
        >
          {t.experience.title}
        </motion.h2>

        <div className="grid grid-cols-12 gap-x-6 gap-y-16 lg:gap-y-24">
          {experiences.map((exp, i) => {
            const open = expanded === i;
            return (
              <motion.article
                key={i}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease: EASE }}
                className={`col-span-12 ${placements[i % 3]}`}
              >
                <p className="text-sm text-muted-foreground mb-2">{exp.year} · {lang === "es" ? exp.locationEs : exp.location}</p>
                <button
                  onClick={() => setExpanded(open ? null : i)}
                  className="pressable w-full text-left group"
                  aria-expanded={open}
                >
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="font-display text-2xl sm:text-3xl font-medium tracking-tight group-hover:text-foreground/80 transition-colors duration-200">
                      {lang === "es" ? exp.roleEs : exp.role}
                    </span>
                    <Plus
                      size={18}
                      className={`shrink-0 text-muted-foreground transition-transform duration-300 ${open ? "rotate-45" : ""}`}
                      style={{ transitionTimingFunction: "cubic-bezier(0.23,1,0.32,1)" }}
                    />
                  </span>
                  <span className="block text-base text-muted-foreground mt-1">{lang === "es" ? exp.orgEs : exp.org}</span>
                </button>
                <div
                  className="grid transition-[grid-template-rows,opacity] duration-300"
                  style={{ gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0, transitionTimingFunction: "cubic-bezier(0.23,1,0.32,1)" }}
                >
                  <div className="overflow-hidden">
                    <ul className="pt-5 space-y-2.5 max-w-xl">
                      {(lang === "es" ? exp.detailsEs : exp.details).map((d, j) => (
                        <li key={j} className="text-base text-muted-foreground leading-relaxed flex items-start gap-3">
                          <span className="w-1 h-1 rounded-full bg-muted-foreground mt-2.5 flex-shrink-0" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
