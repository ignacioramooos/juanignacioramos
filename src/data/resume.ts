// Resume content, adapted in Harvard-style CV format and updated through December 2026.
// INTENTIONAL: AutoCAD is omitted from the technical skills list per owner preference.
// INTENTIONAL: no forward-looking "study in the USA" language — Space Academy is past experience only.

export interface ResumeEntry {
  title: string;
  titleEs?: string;
  org?: string;
  orgEs?: string;
  location?: string;
  locationEs?: string;
  date?: string;
  dateEs?: string;
  bullets: string[];
  bulletsEs?: string[];
}

export interface ResumeSection {
  id: string;
  heading: string;
  headingEs: string;
  entries: ResumeEntry[];
}

export const resumeHeader = {
  name: "Juan Ignacio Ramos",
  location: "Cannes, France · Montevideo, Uruguay",
  locationEs: "Cannes, Francia · Montevideo, Uruguay",
  email: "ignacio@juanignacioramos.com",
  site: "juanignacioramos.com",
  linkedin: "https://www.linkedin.com/in/juanignacioramos1/",
  github: "https://github.com/ignacioramooos",
};

export const resumeProfile =
  "Aspiring aerospace engineer from Montevideo, Uruguay, currently studying in the MPSI preparatory program at Institut Stanislas Cannes in France. Advanced Space Academy Scholar, French Baccalauréat Mention Très Bien graduate (16/20), LFMUN Co-Secretary General, founder of Cor Ad Cor, and co-founder of Foro Ágora. Combines mathematical rigor, hands-on prototyping, large-scale student event leadership ($35,000+ USD managed), and fluent AI-assisted software development and research.";

export const resumeProfileEs =
  "Aspirante a ingeniero aeroespacial de Montevideo, Uruguay, cursando actualmente la clase preparatoria MPSI en el Institut Stanislas Cannes, Francia. Becario del Advanced Space Academy, graduado del Baccalauréat Français Mention Très Bien (16/20), Co-Secretario General de LFMUN, fundador de Cor Ad Cor y cofundador de Foro Ágora. Combina base matemática, prototipado práctico, liderazgo de eventos estudiantiles (+$35.000 USD gestionados) y fluidez en el uso de inteligencia artificial para programar e investigar.";

export const resumeSections: ResumeSection[] = [
  {
    id: "education",
    heading: "Education",
    headingEs: "Educación",
    entries: [
      {
        title: "CPGE MPSI — Mathématiques, Physique, Sciences de l'Ingénieur",
        titleEs: "CPGE MPSI — Matemática, Física y Ciencias de la Ingeniería",
        org: "Institut Stanislas Cannes",
        orgEs: "Institut Stanislas Cannes",
        location: "Cannes, France",
        locationEs: "Cannes, Francia",
        date: "Sept. 2026 – Present",
        dateEs: "Sept. 2026 – Presente",
        bullets: [
          "Intensive two-year French preparatory program for the Grandes Écoles engineering entrance examinations (concours), targeting aerospace engineering.",
          "Coursework in higher mathematics, physics-chemistry, engineering sciences, and computer science.",
        ],
        bulletsEs: [
          "Programa preparatorio intensivo de dos años para los concursos de ingreso a las Grandes Écoles de ingeniería en Francia, orientado a ingeniería aeroespacial.",
          "Formación en matemática superior, física-química, ciencias de la ingeniería e informática.",
        ],
      },
      {
        title: "Engineering Coursework",
        titleEs: "Primer Semestre de Ingeniería",
        org: "Universidad de la República (UdelaR), Facultad de Ingeniería (FING)",
        orgEs: "Universidad de la República (UdelaR), Facultad de Ingeniería (FING)",
        location: "Montevideo, Uruguay",
        locationEs: "Montevideo, Uruguay",
        date: "Feb. – July 2026",
        dateEs: "Feb. – Julio 2026",
        bullets: [
          "Completed university coursework in Calculus, Linear Algebra, and Physics prior to moving to France.",
          "Co-built the second-generation hybrid solar-thermoelectric water distiller (DHS-C) as a team workshop project.",
        ],
        bulletsEs: [
          "Cursé Cálculo, Álgebra Lineal y Física antes de mudarme a Francia.",
          "Construimos en equipo la segunda generación del destilador de agua híbrido solar-termoeléctrico (DHS-C).",
        ],
      },
      {
        title: "Baccalauréat Français — Mention Très Bien (16/20)",
        titleEs: "Baccalauréat Français — Mention Très Bien (16/20)",
        org: "Lycée Français Jules Supervielle",
        orgEs: "Lycée Français Jules Supervielle",
        location: "Montevideo, Uruguay",
        locationEs: "Montevideo, Uruguay",
        date: "Graduated Dec. 2025",
        dateEs: "Graduado Dic. 2025",
        bullets: [
          "Earned Highest Honors (top 10–15% national cohort) with 16/20 overall, 16/20 in Mathematics, and 15/20 in Physics-Chemistry.",
          "Completed European Section, Mathématiques Expertes, voluntary Portuguese elective, and a five-week solo ADN-AEFE exchange in Portugal (2023).",
        ],
        bulletsEs: [
          "Obtuve Honores Máximos (top 10–15% nacional) con 16/20 general, 16/20 en Matemática y 15/20 en Física-Química.",
          "Completé Sección Europea, Mathématiques Expertes, electiva voluntaria de Portugués y un intercambio individual ADN-AEFE de cinco semanas en Portugal (2023).",
        ],
      },
      {
        title: "Advanced Space Academy — Merit-Based Scholar",
        titleEs: "Advanced Space Academy — Becario por Mérito",
        org: "U.S. Space & Rocket Center",
        orgEs: "U.S. Space & Rocket Center",
        location: "Huntsville, AL, USA",
        locationEs: "Huntsville, AL, EE.UU.",
        date: "May 2025",
        dateEs: "Mayo 2025",
        bullets: [
          "Earned a competitive merit scholarship after four application cycles starting at age eleven; completed team spaceflight simulations and training.",
          "Thank-you letter to scholarship donors was published as a feature story by the U.S. Space & Rocket Center Foundation.",
        ],
        bulletsEs: [
          "Obtuve una beca por mérito después de cuatro postulaciones desde los once años; completé entrenamientos y simulaciones de misión en equipo.",
          "Mi carta de agradecimiento a los donantes fue publicada en el sitio oficial de la U.S. Space & Rocket Center Foundation.",
        ],
      },
    ],
  },
  {
    id: "experience",
    heading: "Experience",
    headingEs: "Experiencia",
    entries: [
      {
        title: "Event Organizer and Platform Builder",
        titleEs: "Organizador de Eventos y Creador de Plataforma",
        org: "BDE Stanislas Cannes (bdestancannes.com)",
        orgEs: "BDE Stanislas Cannes (bdestancannes.com)",
        location: "Cannes, France",
        locationEs: "Cannes, Francia",
        date: "Sept. 2026 – Present",
        dateEs: "Sept. 2026 – Presente",
        bullets: [
          "Built and manage bdestancannes.com (using AI-assisted development) for the student union, supporting digital tickets, Google Wallet passes, QR door scanning, and student membership tracking across ten classes (349 students).",
          "Co-organizing campus events on the 2026–2027 calendar, including the Bal Masqué.",
        ],
        bulletsEs: [
          "Construí y administro bdestancannes.com (con desarrollo asistido por IA) para el centro de estudiantes, gestionando entradas digitales, pases para Google Wallet, escaneo QR en puerta y seguimiento de adhesión en diez clases (349 alumnos).",
          "Co-organizo eventos del calendario 2026–2027, incluyendo el Bal Masqué.",
        ],
      },
      {
        title: "Founder and Builder",
        titleEs: "Fundador y Constructor",
        org: "Cor Ad Cor (coradcor.org)",
        orgEs: "Cor Ad Cor (coradcor.org)",
        location: "Remote",
        locationEs: "Remoto",
        date: "2026 – Present",
        dateEs: "2026 – Presente",
        bullets: [
          "Developing coradcor.org (through AI-assisted coding and research) as a private, free, human-first space for personal reflection, journaling, and optional peer listening.",
          "Designed separate journeys for Seekers and trained human Listeners, maintaining strict non-clinical boundaries (not therapy or crisis care) and local crisis-support signposting.",
        ],
        bulletsEs: [
          "Desarrollando coradcor.org (con código e investigación asistidos por IA) como espacio privado, gratuito y humano para escribir, reflexionar y pedir escucha entre pares.",
          "Diseñé recorridos separados para quienes buscan apoyo y para oyentes capacitados, con límites claros no clínicos (no es terapia ni atención de crisis) y derivación a líneas locales de ayuda.",
        ],
      },
      {
        title: "Co-Founder",
        titleEs: "Cofundador",
        org: "Foro Ágora (foroagora.org)",
        orgEs: "Foro Ágora (foroagora.org)",
        location: "Montevideo, Uruguay · Remote",
        locationEs: "Montevideo, Uruguay · Remoto",
        date: "2026 – Present",
        dateEs: "2026 – Presente",
        bullets: [
          "Co-founded a non-profit youth financial education initiative with Nicolás Sales, teaching how companies, financial statements, and markets work through fundamental analysis rather than trading tips.",
          "Delivered the first open in-person session at Casa INJU (supported by INJU / MIDES Uruguay) in July 2026 with 36 registered students, and expanded the web platform (with AI assistance) to include open classrooms and a preparatory math hub.",
        ],
        bulletsEs: [
          "Cofundé junto a Nicolás Sales una iniciativa sin fines de lucro de educación financiera juvenil, enseñando a analizar empresas y mercados desde el análisis fundamental y no desde señales de trading.",
          "Dictamos la primera clase abierta presencial en Casa INJU (con apoyo de INJU / MIDES) en julio de 2026 con 36 inscriptos, y amplié la plataforma web (con ayuda de IA) sumando aulas abiertas y práctica de matemática.",
        ],
      },
      {
        title: "Freelance Web and Operations Projects",
        titleEs: "Proyectos Independientes Web y de Operaciones",
        org: "TRADAZUR · Ana Schaffner · ICI · 8 de Aches",
        orgEs: "TRADAZUR · Ana Schaffner · ICI · 8 de Aches",
        location: "France & Uruguay",
        locationEs: "Francia y Uruguay",
        date: "2026",
        dateEs: "2026",
        bullets: [
          "Built AI-assisted web and workflow solutions for clients, including an internal invoice, freight, and margin reconciliation tool for French beverage wholesaler TRADAZUR, an editorial 3D architectural portfolio for Ana Schaffner, and an e-commerce store with Mercado Pago for 8 de Aches.",
          "Conducted an authorized passive website security review for Instituto de Cardiología Integral (ici.org.uy) to help remediate common web configuration issues.",
        ],
        bulletsEs: [
          "Construí soluciones web y operativas apoyándome en IA para distintos clientes, incluyendo una herramienta interna de facturas, fletes y márgenes para la mayorista francesa TRADAZUR, el portafolio editorial 3D de la arquitecta Ana Schaffner y la tienda online de 8 de Aches con Mercado Pago.",
          "Realicé una revisión pasiva y autorizada de seguridad web para el Instituto de Cardiología Integral (ici.org.uy) para ayudarlos a corregir problemas básicos de configuración.",
        ],
      },
      {
        title: "SAT Bootcamp Tutor",
        titleEs: "Tutor de Bootcamp SAT",
        org: "Schoolhouse.world (College Board Partner)",
        orgEs: "Schoolhouse.world (Socio de College Board)",
        location: "Remote",
        locationEs: "Remoto",
        date: "2026",
        dateEs: "2026",
        bullets: [
          "Earned Honorary Certification in the SAT Prep Course Challenge and tutored international students in SAT mathematics during the March Bootcamp.",
        ],
        bulletsEs: [
          "Obtuve Certificación Honoraria en el SAT Prep Course Challenge y acompañé a estudiantes internacionales en matemática SAT durante el Bootcamp de Marzo.",
        ],
      },
      {
        title: "Co-Secretary General",
        titleEs: "Co-Secretario General",
        org: "LFMUN — Lycée Français Model United Nations",
        orgEs: "LFMUN — Model United Nations del Lycée Français",
        location: "Montevideo, Uruguay",
        locationEs: "Montevideo, Uruguay",
        date: "2025",
        dateEs: "2025",
        bullets: [
          "Managed academic and logistical execution for 150+ participants across 13 schools after a four-year progression from delegate to conference leadership.",
          "Chaired debates on ethics, technology, and drones in international humanitarian law; modeled and 3D-printed custom conference awards; Best Delegate (2024).",
        ],
        bulletsEs: [
          "Lideré la organización académica y logística para más de 150 participantes de 13 colegios tras cuatro años de progresión desde delegado hasta Secretario General.",
          "Presidí debates sobre ética, tecnología y drones en derecho internacional humanitario; diseñé e imprimí en 3D los premios de la conferencia; Mejor Delegado (2024).",
        ],
      },
      {
        title: "Student Event Organizer & Event Director",
        titleEs: "Organizador de Eventos Estudiantiles y Director de Eventos",
        org: "Lycée Français Jules Supervielle & Warmup Method",
        orgEs: "Lycée Français Jules Supervielle y Warmup Method",
        location: "Montevideo, Uruguay",
        locationEs: "Montevideo, Uruguay",
        date: "2025",
        dateEs: "2025",
        bullets: [
          "Organized eight student and community events (La Nuit 28/02 — 821 tickets; La Nuit 2 — 1,246 tickets; La Nuit 3; La Fet 1 & 2; French graduation gala; Proyecto LEA; LFMUN) plus two events at Warmup Method.",
          "Managed budgets totaling over 1,382,000 UYU (~$35,000 USD), built QR-code access control for 1,250+ attendees, and rebuilt corrupted logistics records 24 hours before launch.",
        ],
        bulletsEs: [
          "Organicé ocho eventos estudiantiles y comunitarios (La Nuit 28/02 — 821 entradas; La Nuit 2 — 1.246 entradas; La Nuit 3; La Fet 1 y 2; bal de graduación francés; Proyecto LEA; LFMUN) más dos eventos en Warmup Method.",
          "Administré presupuestos por más de 1.382.000 UYU (~$35.000 USD), implementé acceso digital con QR para 1.250+ asistentes y reconstruí registros logísticos caídos 24 horas antes de un evento.",
        ],
      },
      {
        title: "Volunteer and Drone Surveyor",
        titleEs: "Voluntario y Relevador con Drones",
        org: "TECHO Uruguay",
        orgEs: "TECHO Uruguay",
        location: "Uruguay",
        locationEs: "Uruguay",
        date: "2025",
        dateEs: "2025",
        bullets: [
          "Built transitional housing with families in informal settlements and flew aerial drone surveys to assist with site planning and progress documentation.",
        ],
        bulletsEs: [
          "Construí viviendas transitorias junto a familias en asentamientos y realicé relevamientos aéreos con drone para apoyar la planificación y registro de obra.",
        ],
      },
      {
        title: "Operations Intern",
        titleEs: "Pasante de Operaciones",
        org: "LKSUR (Infrastructure & Sanitation)",
        orgEs: "LKSUR (Infraestructura y Saneamiento)",
        location: "Montevideo, Uruguay",
        locationEs: "Montevideo, Uruguay",
        date: "June 2022",
        dateEs: "Junio 2022",
        bullets: [
          "Reviewed civil-infrastructure and sanitation project files and operational documentation.",
        ],
        bulletsEs: [
          "Revisé archivos de proyectos de infraestructura civil y saneamiento y su documentación operativa.",
        ],
      },
    ],
  },
  {
    id: "technical-projects",
    heading: "Technical Projects",
    headingEs: "Proyectos Técnicos",
    entries: [
      {
        title: "Rocket Trajectory Simulation",
        titleEs: "Simulación de Trayectoria de Cohetes",
        org: "Excel · SimScale · Python (AI-assisted)",
        orgEs: "Excel · SimScale · Python (asistido por IA)",
        bullets: [
          "Built a model-rocketry flight simulation in Excel with SimScale aerodynamic estimates for the French Baccalauréat Grand Oral, and continued expanding it afterward with AI-assisted Python scripts and an interactive web replay.",
        ],
        bulletsEs: [
          "Desarrollé una simulación de vuelo de cohetes a escala en Excel con estimaciones aerodinámicas en SimScale para el Grand Oral del Baccalauréat francés, y seguí ampliándola después con scripts en Python asistidos por IA y una versión interactiva en la web.",
        ],
      },
      {
        title: "Solar Water Distillers (2020 Prototype & 2026 DHS-C Hybrid Build)",
        titleEs: "Destiladores Solares de Agua (Prototipo 2020 y DHS-C Híbrido 2026)",
        org: "Solar Thermal · Peltier Cells · 3D Printing · Arduino",
        orgEs: "Energía Solar · Celdas Peltier · Impresión 3D · Arduino",
        bullets: [
          "Built a home solar still from salvaged materials in Nov. 2020 that produced 300–350 mL of distilled water from 1.5 L of seawater across ~6 hours of sun in Montevideo.",
          "Co-built a second-generation hybrid prototype (DHS-C) at FING-UdelaR combining solar evaporation, water-cooled Peltier condensation, heat recovery, and a 3D-printed condenser head (documented via an AI-assisted 3D explorer in /lab).",
        ],
        bulletsEs: [
          "Construí en nov. 2020 un destilador solar casero con materiales recuperados que produjo 300–350 mL de agua destilada a partir de 1,5 L de agua de mar en ~6 horas de sol en Montevideo.",
          "Construimos en equipo en FING-UdelaR una segunda versión híbrida (DHS-C) combinando evaporación solar, condensación Peltier refrigerada por agua, recuperación térmica y cabezal impreso en 3D (documentada con un explorador 3D asistido por IA en /lab).",
        ],
      },
      {
        title: "Flipper Zero Mini-Apps & Personal Workflow Tools",
        titleEs: "Mini-Apps para Flipper Zero y Herramientas Personales",
        org: "Hardware Experiments · AI-Assisted Coding",
        orgEs: "Experimentos Hardware · Programación con IA",
        bullets: [
          "Using AI-assisted programming, built small Flipper Zero utilities (an offline preparatory math exercise viewer, a study desk clock, and an open-source social game kit) alongside a personal Git/macOS study workspace (MyRoom & TARS).",
        ],
        bulletsEs: [
          "Mediante programación asistida por IA, armé pequeñas utilidades para Flipper Zero (visor offline de ejercicios de matemática, reloj de estudio y kit social open-source) junto a mi espacio personal de organización y estudio en Mac (MyRoom y TARS).",
        ],
      },
    ],
  },
  {
    id: "research",
    heading: "Essays and AI-Assisted Research",
    headingEs: "Ensayos e Investigación con Apoyo de IA",
    entries: [
      {
        title: "",
        bullets: [
          "Authored essays and exploratory reports combining personal writing and thesis direction with AI assistance for literature synthesis and formal document structure — covering cooperation vs. destructive competition in demanding academic environments, Stoic self-regulation in the attention economy, and suicide-prevention context in Uruguay informing Cor Ad Cor.",
        ],
        bulletsEs: [
          "Escribí ensayos e informes exploratorios combinando mis propias ideas y dirección argumental con apoyo de IA para búsqueda bibliográfica y formato técnico — abordando cooperación frente a competencia destructiva en entornos académicos exigentes, autorregulación estoica en la economía de la atención y prevención del suicidio en Uruguay como base de Cor Ad Cor.",
        ],
      },
    ],
  },
  {
    id: "leadership",
    heading: "Leadership, Service, and Athletics",
    headingEs: "Liderazgo, Servicio y Deporte",
    entries: [
      {
        title: "EcoloJules — Co-Founder and Eco-Délégué",
        titleEs: "EcoloJules — Cofundador y Eco-Délégué",
        org: "Lycée Français Jules Supervielle",
        orgEs: "Lycée Français Jules Supervielle",
        date: "2024 – 2025",
        dateEs: "2024 – 2025",
        bullets: [
          "Implemented school-wide waste sorting and helped acquire a machine to recycle plastic bottles into 3D-printing filament.",
        ],
        bulletsEs: [
          "Impulsé un sistema escolar de clasificación de residuos y ayudé a gestionar una máquina para reciclar botellas plásticas en filamento de impresión 3D.",
        ],
      },
      {
        title: "Water Polo, Open Water Swimming, and Scuba Diving",
        titleEs: "Waterpolo, Aguas Abiertas y Buceo PADI",
        org: "Biguá Club · National U18 Pre-Selection · PADI Open Water Diver",
        orgEs: "Club Biguá · Pre-selección Nacional U18 · PADI Open Water Diver",
        bullets: [
          "Trained 20+ hours/week in water polo at Biguá Club and earned Uruguayan National U18 pre-selection, continuing to train without missing a session after being named first alternate.",
          "Earned three podium finishes (1st, 2nd, and 3rd) across five open-water races (1,250 m – 5,000 m), and hold PADI Open Water Diver certification.",
        ],
        bulletsEs: [
          "Entrené más de 20 horas semanales de waterpolo en el Club Biguá y fui preseleccionado para la Selección Uruguaya U18, manteniendo asistencia perfecta incluso tras quedar como primer suplente.",
          "Obtuve tres podios (1.º, 2.º y 3.er puesto) en cinco travesías de aguas abiertas (1.250 m – 5.000 m) y certificación PADI Open Water Diver.",
        ],
      },
    ],
  },
  {
    id: "awards",
    heading: "Awards, Honors, and Endorsements",
    headingEs: "Premios, Honores y Recomendaciones",
    entries: [
      {
        title: "",
        bullets: [
          "Advanced Space Academy Scholarship — Merit-based scholar at the U.S. Space & Rocket Center, Huntsville, AL (2025).",
          "French Baccalauréat Mention Très Bien — Highest honors (16/20 overall, 16/20 Mathematics; top 10–15% cohort, 2025).",
          "Schoolhouse.world Honorary Certification — SAT Prep Course Challenge & March Bootcamp Tutor (2026).",
          "MUN Best Delegate (2024) & LFMUN Co-Secretary General (2025).",
          "Faculty Endorsements — Recommended without reservation by Physics teacher María José Lorenzo (\"Always among the 5 most outstanding students\") and Mathematics teacher Guillermo Penadés (\"Unwavering diligence and methodical precision\").",
        ],
        bulletsEs: [
          "Beca Advanced Space Academy — Becario por mérito en el U.S. Space & Rocket Center, Huntsville, AL (2025).",
          "Baccalauréat Français Mention Très Bien — Honores máximos (16/20 general, 16/20 en Matemática; top 10–15% nacional, 2025).",
          "Certificación Honoraria Schoolhouse.world — SAT Prep Course Challenge y Tutor del Bootcamp de Marzo (2026).",
          "MUN Mejor Delegado (2024) y Co-Secretario General de LFMUN (2025).",
          "Recomendaciones Docentes — Recomendado sin reservas por mi profesora de Física María José Lorenzo (\"Siempre entre los 5 estudiantes más destacados\") y mi profesor de Matemática Guillermo Penadés (\"Diligencia inquebrantable y precisión metódica\").",
        ],
      },
    ],
  },
  {
    id: "skills",
    heading: "Skills & AI Transparency",
    headingEs: "Habilidades y Uso de IA",
    entries: [
      {
        title: "",
        bullets: [
          "Languages: Spanish (native), French (BAC / CPGE fluent), English (TOEFL 103), Portuguese (fluent).",
          "AI-Assisted Software & Simulation: Strong fluency directing AI tools to build, debug, and ship web applications (React, TypeScript, Supabase, Cloudflare), Python numerical scripts, workflow automations, and LaTeX documents — grounded in understanding the logic, architecture, and verification of each tool.",
          "Hands-On Engineering & Media: Excel modeling, 3D printing, Blender & SolidWorks 3D modeling, SimScale aerodynamics, basic Arduino/Peltier circuits, drone piloting, photography, and DaVinci Resolve video editing.",
          "Leadership & Operations: Event production, budget management ($35k+ USD), QR access systems, crisis problem-solving, public speaking, and fundamental financial analysis.",
        ],
        bulletsEs: [
          "Idiomas: Español (nativo), Francés (fluido BAC / CPGE), Inglés (TOEFL 103), Portugués (fluido).",
          "Software y Simulación con IA: Gran fluidez dirigiendo herramientas de inteligencia artificial para programar, depurar y lanzar aplicaciones web (React, TypeScript, Supabase, Cloudflare), scripts numéricos en Python, automatizaciones y documentos en LaTeX — entendiendo la lógica, la arquitectura y cómo validar cada herramienta.",
          "Taller, Ingeniería y Medios: Modelado en Excel, impresión 3D, modelado 3D en Blender y SolidWorks, aerodinámica en SimScale, circuitos básicos con Arduino y celdas Peltier, pilotaje de drones, fotografía y edición en DaVinci Resolve.",
          "Liderazgo y Operaciones: Producción de eventos, gestión presupuestaria (+$35k USD), control de acceso con QR, resolución de crisis, oratoria y análisis financiero fundamental.",
        ],
      },
    ],
  },
];
