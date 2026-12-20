export const projects: ProjectItem[] = [
  {
    title: "Rocket Trajectory Simulation",
    titleEs: "Simulación de trayectoria de cohetes",
    status: "Aerospace simulation",
    statusEs: "Simulación aeroespacial",
    descriptionEs:
      "Simulación numérica de vuelo de un cohete a escala iniciada en Excel con pruebas aerodinámicas en SimScale y ampliada luego con scripts en Python desarrollados con ayuda de IA. La empecé para el Grand Oral del Baccalauréat francés buscando responder si un cohete impreso en 3D podía superar la altura de la Torre Eiffel. Aunque el jurado eligió mi otro tema, seguí mejorándola después del examen por puro interés propio.",
    description:
      "Numerical flight simulation of a model rocket started in Excel with aerodynamic tests in SimScale, and later extended with AI-assisted Python scripts. Originally built for the French Baccalauréat Grand Oral to test whether a 3D-printed rocket could fly higher than the Eiffel Tower — even though the jury picked my other topic, I kept refining it after the exam out of genuine curiosity.",
    tags: ["Excel", "Python (AI-assisted)", "SimScale", "Aerodynamics"],
    featured: true,
    category: "engineering",
  },
  {
    experiment: "/lab",
    title: "DHS-C — Hybrid Solar Distiller v2.0",
    titleEs: "DHS-C — Destilador solar híbrido v2.0",
    status: "Hardware & 3D Lab",
    statusEs: "Hardware y Laboratorio 3D",
    descriptionEs:
      "Segunda generación del destilador de agua, construida en equipo en la Facultad de Ingeniería (UdelaR). Combina calentamiento solar en una cubeta oscura con condensación activa mediante celdas Peltier refrigeradas por agua (aprovechando ese calor para precalentar el agua que entra) y un cabezal impreso en 3D. En el Laboratorio del sitio hay una reconstrucción interactiva en 3D armada con ayuda de IA que muestra qué probamos en banco y qué proponemos mejorar.",
    description:
      "Second-generation water distiller built with a team at Facultad de Ingeniería (UdelaR). It pairs direct solar heating in a dark basin with water-cooled Peltier condensation (reusing removed heat to pre-warm incoming water) inside a 3D-printed condenser head. The site's Lab includes an AI-assisted interactive 3D reconstruction documenting what worked on the bench and what still needs testing.",
    tags: ["Thermodynamics", "Peltier Cells", "Arduino", "3D Printing"],
    featured: true,
    category: "engineering",
  },
  {
    title: "Cor Ad Cor",
    status: "Active development",
    statusEs: "En desarrollo activo",
    descriptionEs:
      "Proyecto en desarrollo activo en coradcor.org, construido con desarrollo e investigación asistidos por IA. Es un espacio privado, anónimo y gratuito para escribir sobre lo que pesa, reflexionar sin apuro y pedir escucha humana real solo cuando la persona quiere. Separa a quienes buscan desahogarse de oyentes capacitados para acompañar sin juzgar, e incluye límites claros de seguridad y recursos locales de ayuda: no es terapia ni atención clínica de crisis.",
    description:
      "Active-development platform at coradcor.org, built through AI-assisted coding and research. A private, anonymous, free space to write down what feels heavy, reflect at your own pace, and ask for real human listening only when you want it. It separates Seekers from trained Listeners, uses AI strictly as a bounded practice aid, and keeps clear non-clinical safety boundaries — it is not therapy or crisis care.",
    tags: ["Peer Support", "Privacy & Safety", "React & Supabase (AI-assisted)", "Non-profit"],
    featured: true,
    url: "https://coradcor.org",
    category: "software",
  },
  {
    title: "Foro Ágora",
    status: "Co-founder",
    statusEs: "Cofundador",
    descriptionEs:
      "Iniciativa educativa sin fines de lucro cofundada junto a Nicolás Sales en Uruguay para acercar educación financiera real a jóvenes mediante análisis fundamental — entendiendo empresas, balances y mercados, nunca dando consejos de trading. Empezó con clases presenciales abiertas en Casa INJU (con apoyo de INJU/MIDES) y creció en la web — programada con ayuda de IA — sumando aulas abiertas y una sección de práctica de matemática en foroagora.org/maths.",
    description:
      "Non-profit youth financial education initiative co-founded with Nicolás Sales in Uruguay, teaching how companies, financial statements, and markets work through fundamental analysis — never trading signals. Launched with free in-person classes at Casa INJU (supported by INJU/MIDES) and expanded online with AI-assisted development to include open classrooms and a math practice hub at foroagora.org/maths.",
    tags: ["Financial Education", "Fundamental Analysis", "Community", "Web Platform (AI-assisted)"],
    url: "https://foroagora.org",
    category: "software",
  },
  {
    title: "BDE Stanislas Cannes Platform",
    titleEs: "Plataforma BDE Stanislas Cannes",
    status: "Live platform",
    statusEs: "Plataforma activa",
    descriptionEs:
      "Sitio y sistema interno del centro de estudiantes (BDE) del Institut Stanislas en Cannes, desarrollado con ayuda de IA en bdestancannes.com. Centraliza entradas digitales, pases para Google Wallet, escaneo QR en puerta, seguimiento de adhesión estudiantil, votaciones y galería de fotos para eventos como el Bal Masqué.",
    description:
      "Website and operations hub for the student union (BDE) at Institut Stanislas in Cannes, built with AI-assisted development at bdestancannes.com. Handles digital event tickets, Google Wallet passes, QR check-in at the door, student membership tracking, polls, and photo galleries for campus events like the Bal Masqué.",
    tags: ["Student Life", "QR Ticketing", "Google Wallet", "Web App (AI-assisted)"],
    url: "https://bdestancannes.com",
    category: "software",
  },
  {
    title: "TRADAZUR — Wholesale Operations & Margin Tool",
    titleEs: "TRADAZUR — Herramienta de márgenes y logística mayorista",
    status: "Client project",
    statusEs: "Proyecto para cliente",
    descriptionEs:
      "Herramienta web interna construida con ayuda de IA para una distribuidora mayorista de bebidas en Francia (TRADAZUR). Ayuda a cruzar facturas de compra, transporte, impuestos y ventas cuando los lotes se dividen entre depósitos y entregas directas, para ver con claridad el costo real y el margen por producto y cliente.",
    description:
      "Internal web tool built with AI-assisted development for a French wholesale beverage distributor (TRADAZUR). Helps reconcile purchase invoices, freight, excise taxes, and sales when stock splits across warehouse storage and direct deliveries — making real landed cost and profit per product and client clear.",
    tags: ["Operations", "Logistics & Margins", "Document Extraction", "AI-Assisted Code"],
    url: "https://github.com/ignacioramooos/TRADAZUR-automation",
    category: "software",
  },
  {
    title: "Ana Schaffner — Architectural Portfolio",
    titleEs: "Ana Schaffner — Portafolio de arquitectura",
    status: "Client commission",
    statusEs: "Encargo profesional",
    descriptionEs:
      "Portafolio editorial en la web diseñado y desarrollado con ayuda de IA para la arquitecta y paisajista Ana Schaffner, reuniendo treinta años de obra bioclimática y de paisaje entre Francia y Uruguay con maquetas interactivas en 3D.",
    description:
      "Editorial web portfolio designed and built with AI assistance for architect and landscape designer Ana Schaffner, bringing together thirty years of bioclimatic and landscape work across France and Uruguay with interactive 3D models.",
    tags: ["Web Design", "Architecture", "3D Web (AI-assisted)"],
    category: "design",
  },
  {
    title: "Flipper Zero Mini-Apps",
    titleEs: "Mini-aplicaciones para Flipper Zero",
    status: "Hardware experiments",
    statusEs: "Experimentos hardware",
    descriptionEs:
      "Pequeñas aplicaciones para Flipper Zero programadas con ayuda de IA: desde un visor offline para repasar ejercicios de matemática de preparatoria y un reloj de escritorio para estudiar sin distracciones, hasta un kit de juegos sociales publicado en código abierto.",
    description:
      "Small Flipper Zero apps coded with AI assistance — ranging from an offline viewer to review preparatory math exercises and a distraction-free desk study clock to an open-source social game toolkit.",
    tags: ["Flipper Zero", "Hardware", "C (AI-assisted)", "Open Source"],
    url: "https://github.com/ignacioramooos/flipper-nightout",
    category: "engineering",
  },
  {
    title: "Solar Water Distiller (2020 Prototype)",
    titleEs: "Destilador solar de agua (Prototipo 2020)",
    status: "Field prototype",
    statusEs: "Prototipo de campo",
    descriptionEs:
      "Primer prototipo de destilación solar armado en casa con materiales recuperados para obtener agua potable. En dos días de prueba en Montevideo en noviembre de 2020 (con 16–22 °C afuera), produjo entre 300 y 350 ml de agua destilada a partir de 1,5 L de agua de mar en unas seis horas de sol, y después lo mejoré probando celdas Peltier y disipadores de PC reciclados.",
    description:
      "First solar distillation prototype built at home from salvaged materials to produce drinkable water. Tested over two November 2020 days in Montevideo (16–22 °C ambient), yielding roughly 300–350 ml of distilled water from 1.5 L of seawater in about six hours of sun, and later improved with Peltier cells and repurposed PC heatsinks.",
    tags: ["Solar Energy", "Peltier Cells", "Sustainability", "Field Testing"],
    category: "engineering",
  },
  {
    title: "MyRoom & TARS Personal Workspace",
    titleEs: "MyRoom y TARS — Espacio de organización personal",
    status: "Personal workflow",
    statusEs: "Flujo personal",
    descriptionEs:
      "Mi sistema personal de notas, proyectos, estudio y agentes locales en Mac, armado con ayuda de IA para mantener ordenados los cursos de preparatoria, tareas y automatizaciones cotidianas sin depender de mil aplicaciones distintas.",
    description:
      "My personal Git-backed workspace and macOS companion app, built with AI assistance to keep preparatory coursework, projects, notes, and local AI workflows organized in one place.",
    tags: ["Productivity", "Local AI", "macOS (AI-assisted)"],
    category: "software",
  },
  {
    title: "Essays & AI-Assisted Research",
    titleEs: "Ensayos e investigaciones asistidas por IA",
    status: "Writing & Research",
    statusEs: "Escritura e investigación",
    descriptionEs:
      "Trabajos de escritura y exploración interdisciplinaria donde combino mis propias ideas y lecturas con asistencia de IA para investigar fuentes y estructurar documentos formales: desde cooperación vs. competencia destructiva en entornos académicos exigentes y estoicismo frente a la economía de la atención, hasta un relevamiento sobre prevención del suicidio en Uruguay que sirvió de base para los límites de seguridad de Cor Ad Cor.",
    description:
      "Essays and interdisciplinary explorations combining my own ideas and reading with AI assistance for source research and formal formatting — covering cooperation versus destructive competition in demanding academic tracks, Stoicism and the attention economy, and a background report on suicide prevention in Uruguay that informed Cor Ad Cor's safety boundaries.",
    tags: ["Essays", "Ethics & Philosophy", "AI-Assisted Research"],
    category: "design",
  },
  {
    title: "MUN Awards & EcoloJules Recycling",
    titleEs: "Premios en 3D para MUN y reciclaje EcoloJules",
    status: "3D Printing",
    statusEs: "Impresión 3D",
    descriptionEs:
      "Diseño en Blender e impresión 3D de premios personalizados para conferencias de Modelo de Naciones Unidas, conectado con EcoloJules: proyecto escolar de clasificación de residuos y reciclaje de botellas plásticas en filamento para impresión 3D.",
    description:
      "Blender design and 3D printing of custom delegation awards for Model UN conferences, paired with EcoloJules — a school-wide waste-sorting project working to turn recycled plastic bottles into 3D-printing filament.",
    tags: ["3D Printing", "Blender", "Sustainability"],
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
  featured?: boolean;
  status?: string;
  url?: string;
  image_url?: string;
}
