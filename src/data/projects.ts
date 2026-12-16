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
    links: [
      { label: "R2 PCB Inspector", labelEs: "Inspector PCB R2", to: "/lab#dhsc-pcb" },
      { label: "Duty-Cycle Lab", labelEs: "Ciclo y calorimetría", to: "/lab#dhsc-energy" },
      { label: "Build Log", labelEs: "Bitácora", to: "/lab#dhsc-workshop" },
    ],
    title: "DHS-C — Hybrid Solar Distiller v2.0",
    titleEs: "DHS-C — Destilador solar híbrido v2.0",
    descriptionEs:
      "Segunda generación del destilador, documentada como proyecto final de ingeniería. Rediseñé el condensador, combiné energía solar térmica y refrigeración termoeléctrica y registré ensayos de banco del equipo en funcionamiento. Es un paso hacia un dispositivo para uso doméstico diario.",
    description:
      "Second-generation build of the solar distiller, documented as a full final engineering project: a redesigned condenser module, hybrid solar-thermal plus thermoelectric operation, and recorded bench tests of the working unit. It carries the 2020 proof of concept toward a device sized for real daily household use.",
    tags: ["Thermodynamics", "Condenser Design", "Peltier Cells", "Prototyping"],
    category: "engineering",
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
  links?: { label: string; labelEs?: string; to: string }[];
  featured?: boolean;
  status?: string;
  url?: string;
  image_url?: string;
}
