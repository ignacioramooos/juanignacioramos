export type PartId =
  | "condenser"
  | "cooling"
  | "basin"
  | "chambers"
  | "power"
  | "board"
  | "body";

export interface TelemetryMetric {
  value: string;
  unit?: string;
  label: string;
  labelEs: string;
}

export interface PartInfo {
  id: PartId;
  name: string;
  nameEs: string;
  description: string;
  descriptionEs: string;
  section: string;
  metrics: TelemetryMetric[];
}

export const ASSEMBLY_METRICS: TelemetryMetric[] = [
  { value: "20", unit: "L", label: "Tub envelope", labelEs: "Volumen cubeta" },
  { value: "0", unit: "°C", label: "Bench cold face", labelEs: "Cara fría banco" },
  { value: "2 × 84", unit: "Wh", label: "Dual 12 V bank", labelEs: "Banco dual 12 V" },
];

export const PARTS: PartInfo[] = [
  {
    id: "condenser",
    name: "Condenser",
    nameEs: "Condensador",
    description:
      "Two 3D-printed PLA shells surround a sloping aluminum liner. Separate the head to see the vapor throat and water-cooled copper blocks on both Peltier faces. Droplets run down into the perimeter collector.",
    descriptionEs:
      "Dos carcasas impresas en PLA rodean un revestimiento inclinado de aluminio. Separá el cabezal para ver la garganta de vapor, el canal de gotas y los bloques de cobre en ambas celdas Peltier.",
    section: "condensation",
    metrics: [
      { value: "2 × TEC1", label: "12706 in series", labelEs: "12706 en serie" },
      { value: "0", unit: "°C", label: "Cold face test", labelEs: "Ensayo cara fría" },
      { value: "100", unit: "mm", label: "Square throat", labelEs: "Garganta vapor" },
    ],
  },
  {
    id: "cooling",
    name: "Cooling loop",
    nameEs: "Circuito de enfriamiento",
    description:
      "The 12 V diaphragm pump feeds a tee. Feedwater divides between both hot-side copper blocks to recover rejected heat and returns through the opposite tee into the prechamber.",
    descriptionEs:
      "La bomba de diafragma de 12 V alimenta una T. El agua se divide entre ambos bloques del lado caliente para recuperar calor y retorna por la T opuesta hacia la precámara.",
    section: "water",
    metrics: [
      { value: "0.70", unit: "A", label: "Pump branch", labelEs: "Rama bomba" },
      { value: "2 × Cu", label: "Parallel blocks", labelEs: "Bloques paralelos" },
      { value: "8", unit: "mm", label: "Feed & return", labelEs: "Mangueras" },
    ],
  },
  {
    id: "basin",
    name: "Solar basin",
    nameEs: "Cubeta solar",
    description:
      "Sunlight passes through the clear lid and warms a shallow sheet of water above the 3 mm matte-black acrylic floor. The proposed underside insulation limits heat loss into the dry bay.",
    descriptionEs:
      "La radiación solar atraviesa la tapa transparente y calienta una lámina delgada de agua sobre acrílico negro mate de 3 mm. El aislante inferior propuesto reduce pérdidas hacia la bahía seca.",
    section: "thermal",
    metrics: [
      { value: "0.078", unit: "m²", label: "Absorber floor", labelEs: "Área colectora" },
      { value: "~63", unit: "W", label: "At 800 W/m²", labelEs: "A 800 W/m²" },
      { value: "3", unit: "mm", label: "Black PMMA", labelEs: "Acrílico negro" },
    ],
  },
  {
    id: "chambers",
    name: "Water chambers",
    nameEs: "Cámaras de agua",
    description:
      "Acrylic dividers form three deep pockets: the rear prechamber receives pre-warmed feedwater, the center well houses two submerged series heaters, and the removable front tank isolates clean condensate.",
    descriptionEs:
      "Tabiques de acrílico forman tres bolsillos profundos: la precámara posterior recibe agua precalentada, el pozo central aloja dos calentadores en serie y el tanque frontal extraíble aísla el destilado.",
    section: "water",
    metrics: [
      { value: "5.82", unit: "A", label: "Series heaters", labelEs: "Calentadores" },
      { value: "69.8", unit: "W", label: "Joule assist", labelEs: "Potencia I²R" },
      { value: "0.87", unit: "L", label: "Clean receiver", labelEs: "Tanque limpio" },
    ],
  },
  {
    id: "power",
    name: "Power & pump",
    nameEs: "Energía y bomba",
    description:
      "Two 12 V, 7 Ah lead-acid batteries share the lower dry bay with the diaphragm pump. One bank supplies active cycles while the other charges from the external PV modules.",
    descriptionEs:
      "Dos baterías de plomo-ácido de 12 V y 7 Ah comparten la bahía seca inferior con la bomba. Un banco alimenta el ciclo activo mientras el otro recibe carga solar.",
    section: "power",
    metrics: [
      { value: "2 × 7", unit: "Ah", label: "12 V lead-acid", labelEs: "Plomo-ácido 12 V" },
      { value: "9.36", unit: "W", label: "PV sweep peak", labelEs: "Pico curva I–V" },
      { value: "14.12", unit: "V", label: "Charge cutoff", labelEs: "Corte cargador" },
    ],
  },
  {
    id: "board",
    name: "Control PCB",
    nameEs: "Placa de control R2",
    description:
      "The proposed 4-layer R2 carrier replaces the hand-wired micarta fallback. It integrates an Arduino Nano, ULN2803A driver, solar charger, 5 V buck, break-before-make bank transfer, and hardware safety interlocks.",
    descriptionEs:
      "La placa R2 propuesta de 4 capas reemplaza el montaje manual en micarta. Integra Arduino Nano, driver ULN2803A, cargador solar, buck de 5 V, transferencia de bancos y lazos físicos de seguridad.",
    section: "controller",
    metrics: [
      { value: "200×140", unit: "mm", label: "4-layer carrier", labelEs: "Placa 4 capas" },
      { value: "6", label: "Relay channels", labelEs: "Canales de relé" },
      { value: "2.5", unit: "mm", label: "Power copper", labelEs: "Pistas potencia" },
    ],
  },
  {
    id: "body",
    name: "Housing & lid",
    nameEs: "Carcasa y tapa",
    description:
      "The clear 20 L shell retains the workshop prototype’s real exterior character: front screw terminals, exposed leads, silicone sealing beads, float wires, and lid cutouts.",
    descriptionEs:
      "La cubeta transparente de 20 L conserva las huellas reales del prototipo de taller: bornera frontal, cableado exterior, cordones de silicona, cables del flotador y calados de tapa.",
    section: "construction",
    metrics: [
      { value: "453×260", unit: "mm", label: "× 170 mm shell", labelEs: "× 170 mm cubeta" },
      { value: "3", label: "Wet pockets", labelEs: "Bolsillos húmedos" },
      { value: "20", unit: "L", label: "Nominal volume", labelEs: "Volumen nominal" },
    ],
  },
];

export interface WaterStep {
  title: string;
  titleEs: string;
  description: string;
  descriptionEs: string;
  color: string;
  metric: string;
  metricLabel: string;
  metricLabelEs: string;
}

export const WATER_STEPS: WaterStep[] = [
  {
    title: "Intake & cooling",
    titleEs: "Toma y enfriamiento",
    description:
      "The 12 V pump draws saline feedwater from the source. Flow splits at the tee, absorbs rejected heat from both Peltier hot-side copper blocks, and rejoins on the far side.",
    descriptionEs:
      "La bomba de 12 V aspira agua salina desde la fuente. El caudal se divide en la T, retira el calor rechazado por ambos bloques de cobre del lado caliente y se reúne del otro lado.",
    color: "#0067eb",
    metric: "0.70 A",
    metricLabel: "Parallel Cu heat recovery",
    metricLabelEs: "Recuperación en bloques Cu",
  },
  {
    title: "Filling the wells",
    titleEs: "Llenado de cámaras",
    description:
      "Pre-warmed return water enters the rear prechamber. A high opening feeds the center heater well, which communicates with the shallow solar basin above the raised deck.",
    descriptionEs:
      "El retorno precalentado ingresa a la precámara posterior. Un paso superior alimenta el pozo central de calentamiento, conectado con la cubeta solar sobre la cubierta.",
    color: "#008d86",
    metric: "3 wells",
    metricLabel: "Prechamber → well → basin",
    metricLabelEs: "Precámara → pozo → cubeta",
  },
  {
    title: "Evaporation",
    titleEs: "Evaporación",
    description:
      "Sunlight heats the shallow sheet over the matte-black floor while two submerged series resistors add 69.8 W bursts. Humid vapor rises passively through the 100 mm throat.",
    descriptionEs:
      "El sol calienta la lámina delgada sobre el piso negro mate mientras dos resistencias en serie aportan pulsos de 69,8 W. El vapor húmedo asciende por la garganta de 100 mm.",
    color: "#d96208",
    metric: "69.8 W",
    metricLabel: "+ solar absorption (0.078 m²)",
    metricLabelEs: "+ absorción solar (0,078 m²)",
  },
  {
    title: "Collection",
    titleEs: "Condensación y acopio",
    description:
      "Vapor meets the aluminum slopes cooled below the dew point. Droplets run down into the perimeter gutter and exit through the spout into the removable 1 L receiver.",
    descriptionEs:
      "El vapor contacta las pendientes de aluminio enfriadas bajo el punto de rocío. Las gotas escurren al canal perimetral y salen al recipiente extraíble con flotador de corte.",
    color: "#007bbc",
    metric: "0 °C",
    metricLabel: "Bench cold face · float cutoff",
    metricLabelEs: "Cara fría en banco · corte por nivel",
  },
];

export interface FirmwareState {
  id: string;
  name: string;
  nameEs: string;
  relays: string;
  pins: string;
  summary: string;
  summaryEs: string;
  activeNets: string[];
  activeRefs: string[];
}

export const FIRMWARE_STATES: FirmwareState[] = [
  {
    id: "standby",
    name: "01 · Standby & sense",
    nameEs: "01 · Espera y lectura",
    relays: "K1–K6 open",
    pins: "A0–A3 · D2–D3",
    summary:
      "Diode-OR (D1/D2 → F4 → M2) powers the 5 V logic rail from either battery without paralleling banks. Nano samples irradiance, water temperature, bank voltages, and float state.",
    summaryEs:
      "El diodo-OR (D1/D2 → F4 → M2) sostiene el riel lógico de 5 V desde cualquiera de las baterías sin ponerlas en paralelo. El Nano muestrea luz, temperatura, tensión y flotador.",
    activeNets: ["A", "B", "OR", "AUX", "V5", "A0", "A1", "A2", "A3", "D2", "D3", "L"],
    activeRefs: ["D1", "D2", "F4", "M2", "U1", "LD1", "J9", "J10"],
  },
  {
    id: "transfer",
    name: "02 · Unloaded bank swap",
    nameEs: "02 · Cambio de banco sin carga",
    relays: "K2, K3 open → K1 toggle",
    pins: "D5 (SEL)",
    summary:
      "Before swapping roles between Bank A and Bank B, K2 (charger) and K3 (load bus) open first. Linked DPDT cartridge K1 switches unloaded, preventing cross-bank arcing.",
    summaryEs:
      "Antes de alternar los bancos A y B, se abren K2 (cargador) y K3 (bus de carga). El relé doble K1 conmuta sin corriente para evitar arcos entre baterías.",
    activeNets: ["AUX", "V5", "D5", "SEL", "A", "B"],
    activeRefs: ["U1", "U2", "K1", "J2", "J3"],
  },
  {
    id: "fill",
    name: "03 · Fill & prime",
    nameEs: "03 · Llenado y purga",
    relays: "K2 + K3 + K4",
    pins: "D6 · D7 · D9",
    summary:
      "K2 connects solar charging to Bank A while K3 energizes the load bus from Bank B. K4 runs the diaphragm pump alone until prechamber and hot-well immersion are confirmed.",
    summaryEs:
      "K2 conecta la carga solar al Banco A mientras K3 alimenta el bus desde el Banco B. K4 activa solo la bomba hasta confirmar nivel en precámara e inmersión en el pozo.",
    activeNets: ["PV", "CHG", "TO_CHG", "A", "B", "TO_BUS", "BUS", "PF", "PUMP", "D6", "D7", "D9", "DR2", "DR3", "DR4"],
    activeRefs: ["J1", "M1", "K2", "K1", "K3", "F1", "K4", "D3", "J4", "U1", "U2"],
  },
  {
    id: "heat",
    name: "04 · Heating burst",
    nameEs: "04 · Pulso de calentamiento",
    relays: "K2 + K3 + K5 (J7 WET_OK)",
    pins: "D6 · D7 · D10",
    summary:
      "K5 energizes the 5.82 A series heaters for a 1–10 min light-scaled burst. Coil power physically loops through J7 (WET_OK): lost immersion or over-temperature drops K5 in hardware.",
    summaryEs:
      "K5 alimenta los calentadores en serie (5,82 A) en un pulso de 1–10 min. Su bobina atraviesa físicamente el lazo J7 (WET_OK): sin inmersión o por sobretemperatura cae por hardware.",
    activeNets: ["PV", "CHG", "TO_CHG", "TO_BUS", "BUS", "HF", "HEAT", "WET_OK", "D6", "D7", "D10", "DR2", "DR3", "DR5"],
    activeRefs: ["M1", "K2", "K3", "F2", "K5", "J7", "J5", "U1", "U2"],
  },
  {
    id: "cool",
    name: "05 · Active condensation",
    nameEs: "05 · Condensación activa",
    relays: "K2 + K3 + K4 + K6 (J8 FLOW_OK)",
    pins: "D6 · D7 · D9 · D11",
    summary:
      "Pump circulation (K4) runs for ≥12 s before K6 powers both TEC1-12706 cells (2.08 A). J8 (FLOW_OK) interrupts K6’s coil immediately if block flow stops or hot-face limits trip.",
    summaryEs:
      "La bomba (K4) circula ≥12 s antes de que K6 energice ambas celdas Peltier (2,08 A). El lazo J8 (FLOW_OK) corta la bobina de K6 si se pierde caudal o sube la cara caliente.",
    activeNets: [
      "PV",
      "CHG",
      "TO_CHG",
      "TO_BUS",
      "BUS",
      "PF",
      "PUMP",
      "TF",
      "TEC",
      "FLOW_OK",
      "D6",
      "D7",
      "D9",
      "D11",
      "DR2",
      "DR3",
      "DR4",
      "DR6",
    ],
    activeRefs: ["M1", "K2", "K3", "F1", "K4", "J4", "F3", "K6", "J8", "J6", "U1", "U2"],
  },
];

export interface PrototypePhoto {
  slug: string;
  title: string;
  titleEs: string;
  caption: string;
  captionEs: string;
}

export const PHOTOS: PrototypePhoto[] = [
  {
    slug: "assembled",
    title: "The workshop assembly",
    titleEs: "El ensamble de taller",
    caption:
      "The black condenser sits over the short end of the tub. The terminal strip carries the colored leads down the front wall.",
    captionEs:
      "El condensador negro se apoya sobre el extremo corto de la cubeta. La bornera frontal ordena los conductores hacia la bahía inferior.",
  },
  {
    slug: "early",
    title: "A first solar still (2020)",
    titleEs: "El primer destilador solar (2020)",
    caption:
      "The 2020 Montevideo experiment used a separate elevated condenser and PC fan. Its 300–350 mL collection figures belong to that earlier build.",
    captionEs:
      "El experimento de Montevideo en 2020 usó un condensador elevado separado con ventilador de PC. Los 300–350 mL medidos corresponden a aquel prototipo.",
  },
  {
    slug: "shell",
    title: "Dividing the tub",
    titleEs: "Tabicado de la cubeta",
    caption:
      "The shallow black floor sits above the future battery bay. Acrylic dividers form the three deep pockets at the short end.",
    captionEs:
      "El piso negro poco profundo queda sobre la futura bahía seca. Los divisores de acrílico forman los tres bolsillos profundos del extremo corto.",
  },
  {
    slug: "print",
    title: "Printing the cap",
    titleEs: "Impresión de la carcasa superior",
    caption:
      "The 3D printer builds the sloping PLA shell around square openings sized for the two TEC1-12706 thermoelectric tiles.",
    captionEs:
      "La impresora 3D construye la campana inclinada en PLA alrededor de las ventanas cuadradas para las dos celdas termoeléctricas.",
  },
  {
    slug: "liner",
    title: "Inside the condenser",
    titleEs: "Interior del condensador",
    caption:
      "Polished aluminum plates and foil extend the cold condensing surface across the inner slopes. White sealant closes the hand-finished seams.",
    captionEs:
      "Placas de aluminio pulido y lámina metálica extienden el área fría sobre las pendientes internas. El sellador blanco cierra las uniones.",
  },
  {
    slug: "blocks",
    title: "The cooling manifold",
    titleEs: "Colector hidráulico de enfriamiento",
    caption:
      "An 8 mm blue feed line splits at a tee between the two hot-side copper water blocks. The opposing tee collects the pre-warmed return.",
    captionEs:
      "La manguera azul de 8 mm se divide en una T hacia los dos bloques de cobre del lado caliente. La T opuesta reúne el retorno precalentado.",
  },
  {
    slug: "board",
    title: "The hand-wired micarta board",
    titleEs: "La placa cableada en micarta",
    caption:
      "The June prototype assembly carried screw terminals, manual switches, DC–DC converter, and relay modules. The R2 carrier PCB is our clean engineering upgrade.",
    captionEs:
      "El montaje físico de junio reunió borneras, llaves manuales, conversor DC–DC y módulos de relé. La placa R2 es la propuesta de rediseño.",
  },
  {
    slug: "end",
    title: "Field wiring & float leads",
    titleEs: "Cableado exterior y flotador",
    caption:
      "Yellow leads connect the clean-tank float switch. Heater power passes through sealed entries on the short wall beneath the condenser.",
    captionEs:
      "Los cables amarillos conectan el flotador del tanque limpio. La alimentación de los calentadores atraviesa el muro corto bajo el condensador.",
  },
  {
    slug: "trial",
    title: "The hydraulic bench test",
    titleEs: "Ensayo hidráulico en banco",
    caption:
      "A bucket simulated the saline source to verify diaphragm pump priming, parallel block circulation, and chamber retention.",
    captionEs:
      "Un balde simuló la fuente salina para verificar el cebado de la bomba, la circulación en paralelo por los bloques y la estanqueidad.",
  },
];

export interface TimelineItem {
  date: string;
  dateEs: string;
  title: string;
  titleEs: string;
  text: string;
  textEs: string;
  photoIndex: number;
}

export const TIMELINE: TimelineItem[] = [
  {
    date: "Nov 2020",
    dateEs: "Nov 2020",
    title: "The first experiment",
    titleEs: "El primer experimento",
    text: "Ignacio Ramos tests a passive solar basin in Montevideo (1.5 L seawater, 27.8 °C peak, 300–350 mL over ~6 h). Six years later, Grupo Homo Rodantes revisits the concept.",
    textEs:
      "Ignacio Ramos ensaya en Montevideo un destilador solar con materiales recuperados (1,5 L de agua de mar, 27,8 °C, 300–350 mL en ~6 h). Seis años después el equipo retoma la idea.",
    photoIndex: 1,
  },
  {
    date: "15 May 2026",
    dateEs: "15 may 2026",
    title: "A hybrid architecture",
    titleEs: "Arquitectura híbrida",
    text: "The team evaluates where scarce PV electricity helps most: direct solar absorption heats the basin while electrical power targets active condensation and feedwater heat recovery.",
    textEs:
      "El grupo define dónde rinde más la energía eléctrica: absorción solar directa en la cubeta y electricidad dedicada a condensación activa con recuperación de calor.",
    photoIndex: 2,
  },
  {
    date: "22 May",
    dateEs: "22 may",
    title: "Two burned Peltier cells",
    titleEs: "Dos celdas Peltier quemadas",
    text: "Early bench checks burn out both initial TEC modules. The BOM expands with replacement TEC1-12706 tiles, a 12 V diaphragm pump, Arduino Nano, float switch, and LDR.",
    textEs:
      "Las primeras pruebas queman ambas celdas iniciales. La lista suma repuestos TEC1-12706, bomba de diafragma de 12 V, Arduino Nano, flotador y sensor LDR.",
    photoIndex: 3,
  },
  {
    date: "29 May",
    dateEs: "29 may",
    title: "Wet pockets over a dry bay",
    titleEs: "Cámaras húmedas sobre bahía seca",
    text: "Cooling is tied strictly to water circulation and a removable ~1 L clean receiver is specified. Sealing the wet pockets above the electronics bay becomes the central mechanical challenge.",
    textEs:
      "El enfriamiento se vincula al caudal de la bomba y se define un colector limpio extraíble de ~1 L. Sellar las cámaras sobre la electrónica pasa a ser el reto central.",
    photoIndex: 7,
  },
  {
    date: "05 June",
    dateEs: "05 jun",
    title: "Reducing thermal mass",
    titleEs: "Menor masa térmica",
    text: "Calorimetry calculations push the basin shallower so sunlight warms the sheet faster. An early flip-flop battery switcher is dropped in favor of direct divider sensing.",
    textEs:
      "El balance calorimétrico lleva a una lámina de agua más baja para calentar más rápido. Se descarta el flip-flop de baterías en favor de medición directa de tensión.",
    photoIndex: 4,
  },
  {
    date: "Mid June",
    dateEs: "Mediados jun",
    title: "Assembling the v12 head",
    titleEs: "Armado del cabezal v12",
    text: "Upper and lower PLA shells, polished aluminum slopes, thermal paste, Peltier cells, and copper water blocks come together with 8 mm tees.",
    textEs:
      "Se ensamblan las dos piezas impresas en PLA, las pendientes de aluminio pulido, pasta térmica, celdas Peltier y bloques de cobre con derivaciones de 8 mm.",
    photoIndex: 5,
  },
  {
    date: "21 June",
    dateEs: "21 jun",
    title: "First integration faults",
    titleEs: "Fallas en la primera integración",
    text: "A false full-tank reading inhibits the pump, a fuse opens, block fittings weep, and the linear 5 V LM317 regulator overheats — damaging the Nano.",
    textEs:
      "Una falsa señal de tanque lleno bloquea la bomba, abre un fusible, filtran uniones de cobre y el regulador lineal LM317 de 5 V recalienta y daña el Nano.",
    photoIndex: 6,
  },
  {
    date: "23 June",
    dateEs: "23 jun",
    title: "Manual retrofit for delivery",
    titleEs: "Respaldo manual para la entrega",
    text: "The team installs a 5 A DC–DC buck module, independent branch switches, a manual battery selector, and thermostat heat cycling while retaining the relay boards.",
    textEs:
      "El equipo instala un conversor buck DC–DC de 5 A, llaves por rama, selector manual de batería y control por termostato conservando los módulos de relé.",
    photoIndex: 0,
  },
  {
    date: "Final bench",
    dateEs: "Pruebas finales",
    title: "Bench proof & R2 proposal",
    titleEs: " Evidencia en banco y propuesta R2",
    text: "Pump circulation holds, the cold face reaches 0 °C on the bench, and a night heater trial raises water from 15 to 18 °C in 10 min — motivating the R2 carrier PCB.",
    textEs:
      "Se verifica circulación hidráulica, 0 °C en cara fría y salto de 15 a 18 °C en 10 min nocturnos, dando origen al diseño del controlador integrado R2.",
    photoIndex: 8,
  },
];

export const CHAPTERS = [
  "overview",
  "purpose",
  "construction",
  "water",
  "thermal",
  "condensation",
  "power",
  "energy",
  "controller",
  "firmware",
  "validation",
  "sources",
] as const;

export const CHAPTER_TITLES_ES: Record<(typeof CHAPTERS)[number], string> = {
  overview: "Resumen del proyecto",
  purpose: "Propósito y evidencia",
  construction: "Construcción y encaje",
  water: "Ruta del agua",
  thermal: "Calor y evaporación",
  condensation: "Condensación y enfriamiento",
  power: "Energía solar y baterías",
  energy: "Ciclo de trabajo y ensayos",
  controller: "Controlador y PCB R2",
  firmware: "Firmware y secuencia",
  validation: "Plan de validación",
  sources: "Registro de fuentes",
};

export const CHAPTER_PHOTOS: Partial<Record<(typeof CHAPTERS)[number], number>> = {
  overview: 0,
  purpose: 1,
  construction: 2,
  water: 7,
  condensation: 5,
  firmware: 6,
  validation: 8,
};
