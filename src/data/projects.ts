export const projects: ProjectItem[] = [
  {
    title: "6-DOF Rocketry Simulation",
    titleEs: "Simulación de cohetes de 6 grados de libertad",
    descriptionEs:
      "Simulación de trayectorias de seis grados de libertad en Excel con métodos numéricos para estudiar la aerodinámica. La empecé para el Grand Oral del Baccalauréat francés. Aunque el jurado eligió mi otro tema, seguí desarrollando y afinando el simulador después del examen por pura pasión.",
    description:
      "Excel-based 6-Degrees-of-Freedom trajectory simulation using numerical solvers to model aerodynamic complexities. Originally developed for the French Baccalaureate 'Grand Oral' — though the jury selected the other topic, I continued developing and refining the simulator after the exam out of genuine passion.",
    tags: ["Python", "Excel", "LSODA", "Aerodynamics", "SimScale"],
    featured: true,
    category: "engineering",
  },
  {
    title: "Cor Ad Cor",
    statusEs: "En desarrollo activo",
    descriptionEs:
      "Proyecto en desarrollo en coradcor.org. Un espacio privado y gratuito para escribir sobre lo que pesa, reflexionar a tu ritmo y pedir escucha humana solo cuando quieras. Separa a quienes buscan apoyo de los oyentes capacitados. Mantiene límites claros y usa la IA solo para practicar. No ofrece terapia ni atención de crisis ni reemplaza a las personas.",
    description:
      "Active-development project at coradcor.org: a private, free, human-first room for writing what feels heavy, reflecting at your own pace, and asking for real human listening only when you want it. The design separates Seekers from trained Listeners, keeps strong safety boundaries, and treats AI only as a bounded practice aid — never as therapy, crisis care, or a replacement for people.",
    tags: ["React", "TypeScript", "Privacy", "Peer Support", "Safety"],
    status: "Active development",
    url: "https://coradcor.org",
    category: "software",
  },
  {
    title: "Foro Agora",
    statusEs: "Cofundador",
    descriptionEs:
      "Cofundé una plataforma uruguaya de educación financiera para jóvenes sobre dinero, inversión, empresas y mercados. El análisis fundamental, el contexto local y la comunidad guían el aprendizaje. No da consejos de trading ni señales de compra o venta.",
    description:
      "Co-founded a youth-focused financial education platform in Uruguay that teaches money, investing, companies, and markets through fundamental analysis. Built around serious learning, local context, and community rather than trading tips or buy/sell signals.",
    tags: ["Financial Education", "React", "Supabase", "Fundamental Analysis"],
    status: "Co-founder",
    url: "https://foroagora.org",
    category: "software",
  },
  {
    title: "Solar Water Distiller",
    titleEs: "Destilador solar de agua",
    descriptionEs:
      "Construí un prototipo con materiales recuperados para llevar agua potable a zonas de bajos recursos. En dos jornadas de noviembre de 2020 en Montevideo, con temperaturas de 16 a 22 °C, alcanzó los 27,8 °C en su interior. Con 1,5 L de agua de mar produjo unos 300–350 ml de agua destilada en alrededor de seis horas de sol. Después incorporé celdas Peltier, reguladores de voltaje y disipadores de PC para favorecer la condensación.",
    description:
      "Engineered a solar distillation prototype from scrap materials to provide drinking water to low-income areas. Field-tested over two November 2020 days in Montevideo with ambient temperatures of 16–22 °C: the device reached 27.8 °C inside and produced roughly 300–350 ml of distilled water from 1.5 L of seawater across about six hours of sun. Later optimized with Peltier cells, voltage regulators, and repurposed PC heatsinks to drop the dew point and increase condensation.",
    tags: ["Engineering", "Solar Energy", "Peltier Cells", "Sustainability", "Field Testing"],
    category: "engineering",
  },
  {
    experiment: "/lab",
    title: "DHS-C — Hybrid Solar Distiller v2.0",
    titleEs: "DHS-C — Destilador solar híbrido v2.0",
    descriptionEs:
      "Segunda generación del destilador, documentada como proyecto final de ingeniería en UdelaR. Combina evaporación solar térmica, condensación activa con celdas Peltier refrigeradas por agua, memoria técnica de 12 capítulos y la propuesta del controlador R2 de 4 capas.",
    description:
      "Second-generation build of the solar distiller, documented as a final engineering project at UdelaR: a water-cooled thermoelectric condenser head, hybrid solar-thermal operation, recorded bench tests, a 12-chapter engineering dossier, and the proposed 4-layer R2 carrier PCB.",
    tags: ["Thermodynamics", "Three.js CAD", "Peltier Cells", "KiCad R2 PCB", "Prototyping"],
    category: "engineering",
    stations: [
      { label: "R2 PCB inspector", labelEs: "Inspector PCB R2", to: "/lab?part=board#pcb" },
      { label: "Duty & calorimetry", labelEs: "Ciclo y calorimetría", to: "/lab#energy" },
      { label: "Build log", labelEs: "Bitácora", to: "/lab#build-log" },
      { label: "Engineering dossier", labelEs: "Memoria técnica", to: "/lab#manual" },
    ],
  },
  {
    title: "MUN Technical Integration",
    titleEs: "Integración técnica en MUN",
    descriptionEs:
      "Diseñé e imprimí en 3D premios personalizados para conferencias de Modelo de Naciones Unidas. Integré herramientas de diseño técnico en la organización de eventos diplomáticos.",
    description:
      "Designed and 3D-printed custom awards for Model UN conferences. Integrated technical design tools with diplomatic event management.",
    tags: ["3D Printing", "Blender", "Design"],
    category: "design",
  },
];

export interface ProjectItem {
  title: string;
  titleEs?: string;
  descriptionEs?: string;
  statusEs?: string;
  description: string;
  tags: string[];
  category: string;
  experiment?: string;
  stations?: { label: string; labelEs: string; to: string }[];
  featured?: boolean;
  status?: string;
  url?: string;
  image_url?: string;
}
