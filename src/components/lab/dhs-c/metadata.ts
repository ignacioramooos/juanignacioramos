export type PartId =
  | "condenser"
  | "cooling"
  | "basin"
  | "chambers"
  | "power"
  | "board"
  | "body";

export interface PartInfo {
  id: PartId;
  icon: PartId;
  name: string;
  nameEs: string;
  description: string;
  descriptionEs: string;
  section: string;
}

export const PARTS: PartInfo[] = [
  {
    id: "condenser",
    icon: "condenser",
    name: "Condenser",
    nameEs: "Condensador",
    description:
      "Two 3D-printed shells surround a sloping aluminum liner. Separate the head to see the vapor inlet, collection channel, and copper blocks on both faces.",
    descriptionEs:
      "Dos carcasas impresas en 3D rodean un revestimiento inclinado de aluminio. Separá el cabezal para ver la entrada de vapor, el canal colector y los bloques de cobre en ambas caras.",
    section: "condensation",
  },
  {
    id: "cooling",
    icon: "cooling",
    name: "Cooling loop",
    nameEs: "Circuito de enfriamiento",
    description:
      "The pump feeds a tee. Water divides between the two hot-side blocks and returns through the opposite tee to the prechamber.",
    descriptionEs:
      "La bomba alimenta una T. El agua se divide entre los dos bloques del lado caliente y retorna por la T opuesta hacia la precámara.",
    section: "water",
  },
  {
    id: "basin",
    icon: "basin",
    name: "Solar basin",
    nameEs: "Cubeta solar",
    description:
      "Sunlight passes through the clear lid and warms a shallow sheet of water above the black acrylic floor. The proposed layer underneath slows heat loss.",
    descriptionEs:
      "La luz solar atraviesa la tapa transparente y calienta una lámina delgada de agua sobre el piso de acrílico negro. La capa aislante inferior reduce la pérdida térmica.",
    section: "thermal",
  },
  {
    id: "chambers",
    icon: "chambers",
    name: "Water chambers",
    nameEs: "Cámaras de agua",
    description:
      "The middle well holds two series heaters. The prechamber supplies water on one side. The removable receiver keeps condensate separate on the other.",
    descriptionEs:
      "El pozo central aloja dos calentadores en serie. La precámara suministra agua de un lado y el colector removible separa el condensado del otro.",
    section: "water",
  },
  {
    id: "power",
    icon: "power",
    name: "Power & pump",
    nameEs: "Energía y bomba",
    description:
      "Two 12 V lead-acid batteries share the lower bay with the diaphragm pump. The proposed controller swaps charge and load roles after disconnecting both.",
    descriptionEs:
      "Dos baterías de plomo-ácido de 12 V comparten la bahía inferior con la bomba de diafragma. El controlador R2 alterna carga y descarga tras desconectar ambas.",
    section: "power",
  },
  {
    id: "board",
    icon: "board",
    name: "Control PCB",
    nameEs: "Placa de control",
    description:
      "The proposed R2 board replaces the hand-wired controls. Inspect the Nano, solar charger, buck converter, six relay positions and independent heater and cooling cutoffs.",
    descriptionEs:
      "La placa R2 propuesta reemplaza el cableado manual. Inspeccioná el Nano, cargador solar, conversor buck, seis relés y cortes independientes.",
    section: "controller",
  },
  {
    id: "body",
    icon: "body",
    name: "Housing & lid",
    nameEs: "Carcasa y tapa",
    description:
      "The clear 20 L tub retains the field terminals, exposed wires and silicone joints. Lift the lid to see the vapor opening and float.",
    descriptionEs:
      "La cubeta transparente de 20 L conserva los bornes, cables expuestos y juntas de silicona. Levantá la tapa para ver la abertura de vapor y el flotador.",
    section: "construction",
  },
];

export interface WaterStep {
  title: string;
  titleEs: string;
  description: string;
  descriptionEs: string;
  color: string;
}

export const WATER_STEPS: WaterStep[] = [
  {
    title: "Intake & cooling",
    titleEs: "Toma y enfriamiento",
    description:
      "The pump draws from the source. Water splits at the tee, takes heat from both copper blocks and rejoins on the far side.",
    descriptionEs:
      "La bomba aspira desde la fuente. El agua se divide en la T, retira calor de ambos bloques de cobre y se reúne del otro lado.",
    color: "#0067eb",
  },
  {
    title: "Filling the wells",
    titleEs: "Llenado de cámaras",
    description:
      "The warm return enters the prechamber. A high opening feeds the heater well, which shares water with the shallow solar basin.",
    descriptionEs:
      "El retorno tibio entra a la precámara. Una abertura superior alimenta el pozo de calentamiento, conectado con la cubeta solar.",
    color: "#008d86",
  },
  {
    title: "Evaporation",
    titleEs: "Evaporación",
    description:
      "Sunlight warms the black basin. The two submerged heaters add heat in short bursts. Vapor rises through the square opening.",
    descriptionEs:
      "El sol calienta la cubeta negra. Los dos calentadores sumergidos aportan calor en pulsos cortos y el vapor sube por la abertura.",
    color: "#d96208",
  },
  {
    title: "Collection",
    titleEs: "Recolección",
    description:
      "Water condenses on the sloped aluminum. Droplets run into the collector and through the spout to the removable receiver.",
    descriptionEs:
      "El vapor condensa en el aluminio inclinado. Las gotas escurren al canal colector y salen por el pico hacia el recipiente extraíble.",
    color: "#007bbc",
  },
];

export interface PrototypePhoto {
  slug: string;
  title: string;
  caption: string;
}

export const PHOTOS: PrototypePhoto[] = [
  {
    slug: "assembled",
    title: "The workshop assembly",
    caption:
      "The black condenser sits over the short end of the tub. The terminal strip carries the colored leads down the front wall.",
  },
  {
    slug: "early",
    title: "A first solar still",
    caption:
      "The 2020 experiment used a separate elevated condenser and fan. Its collection figures belong to that earlier build.",
  },
  {
    slug: "shell",
    title: "Dividing the tub",
    caption:
      "The shallow black floor sits above the future battery bay. Acrylic dividers form the three deep pockets at the short end.",
  },
  {
    slug: "print",
    title: "Printing the cap",
    caption:
      "The printer builds the sloping shell around square openings for the thermoelectric tiles.",
  },
  {
    slug: "liner",
    title: "Inside the condenser",
    caption:
      "Aluminum plates and foil cover the inner slopes. White seams show the hand-finished corners.",
  },
  {
    slug: "blocks",
    title: "The cooling manifold",
    caption:
      "A blue feed line splits at a tee between the two copper blocks. The opposing tee collects the return.",
  },
  {
    slug: "board",
    title: "The hand-wired board",
    caption:
      "The original micarta assembly carried terminal connectors, manual switches, converter and relay modules. The R2 board is a design proposal.",
  },
  {
    slug: "end",
    title: "Field wiring",
    caption:
      "The yellow leads go to the receiver float. The heater connections pass through the short wall below the condenser.",
  },
  {
    slug: "trial",
    title: "The bucket test",
    caption:
      "The team used a bucket to simulate the water source. This setup tested circulation and components. Solar yield remained unmeasured.",
  },
];

export interface TimelineItem {
  date: string;
  title: string;
  text: string;
  photoIndex: number;
}

export const TIMELINE: TimelineItem[] = [
  {
    date: "2020",
    title: "The first experiment",
    text: "Ignacio Ramos tests a passive solar basin with a separate fan-cooled collector. The team returns to the idea six years later.",
    photoIndex: 1,
  },
  {
    date: "15 May 2026",
    title: "A hybrid design",
    text: "The team discusses where to use the electricity. They settle on direct solar heating, active condensation and heat recovery.",
    photoIndex: 2,
  },
  {
    date: "22 May",
    title: "Two failed cells",
    text: "The group tests the thermometer and Peltier cells. Both cells burn out. The parts list grows to include replacements, a diaphragm pump, Nano, float and light sensor.",
    photoIndex: 3,
  },
  {
    date: "29 May",
    title: "A sequence for water and power",
    text: "The team ties the cooling stage to pump operation and specifies a removable one-liter receiver. The challenge is to fill the wet chambers while keeping the board dry.",
    photoIndex: 7,
  },
  {
    date: "05 June",
    title: "Less thermal mass",
    text: "Calorimetry pushes the team toward a shallower basin. They abandon a flip-flop selector in favor of measuring the battery voltages. The controller supply and water blocks go on the bench.",
    photoIndex: 4,
  },
  {
    date: "June · Assembly",
    title: "A water-cooled head",
    text: "The two printed parts, aluminum slopes, thermoelectric cells and copper blocks come together. The team uses a 3D pen for retention and tests the hose fittings.",
    photoIndex: 5,
  },
  {
    date: "21 June",
    title: "The first integration test",
    text: "A false full-tank indication blocks the pump. The fuse opens, the copper-block joints leak and the logic regulator overheats. A rebuilt supply measures below 2 V. The Nano is damaged.",
    photoIndex: 6,
  },
  {
    date: "23 June",
    title: "A manual fallback",
    text: "The group installs a 5 V DC–DC converter, independent switches, a manual battery selector and thermostat control. The relay modules remain in service.",
    photoIndex: 0,
  },
  {
    date: "Final tests",
    title: "What the team demonstrated",
    text: "The pump circulates water and the Peltier face reaches 0 °C on the bench. The night heating trial goes from 15 to 18 °C in ten minutes. A full solar run remains outstanding.",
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

export const CHAPTER_PHOTOS: Partial<Record<(typeof CHAPTERS)[number], number>> = {
  overview: 0,
  purpose: 1,
  construction: 2,
  water: 7,
  condensation: 5,
  firmware: 6,
  validation: 8,
};
