import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";

const items = [
  {
    title: "Foro Ágora", titleEs: "Foro Ágora",
    subtitle: "Free Youth Financial Education", subtitleEs: "Educación Financiera Gratuita para Jóvenes",
    description: "Co-founded free financial literacy classes for young people in Uruguay (starting at Casa INJU with INJU/MIDES support) alongside open online learning resources.",
    descriptionEs: "Cofundé clases gratuitas de educación financiera para jóvenes en Uruguay (comenzando en Casa INJU con apoyo de INJU/MIDES) junto con recursos abiertos en línea.",
  },
  {
    title: "Cor Ad Cor", titleEs: "Cor Ad Cor",
    subtitle: "Human-first peer support project", subtitleEs: "Proyecto humano de escucha entre pares",
    description: "Developing an anonymous, free space for private journaling, reflection, and optional human listening, with clear safety boundaries and Listener training built in.",
    descriptionEs: "Desarrollando un espacio gratuito y anónimo para escribir en privado, reflexionar y pedir escucha humana opcional, con límites claros de seguridad y formación para oyentes.",
  },
  {
    title: "EcoloJules", titleEs: "EcoloJules",
    subtitle: "Co-Founder & Eco-Délégué", subtitleEs: "Cofundador y Eco-Délégué",
    description: "Set up a school-wide waste-sorting system and helped acquire a machine that recycles plastic bottles into 3D-printing filament.",
    descriptionEs: "Impulsé un sistema de clasificación de residuos en todo el liceo y ayudé a gestionar una máquina para reciclar botellas plásticas en filamento de impresión 3D.",
  },
  {
    title: "TECHO Housing Construction", titleEs: "Construcción de Viviendas TECHO",
    subtitle: "Volunteer & Drone Surveyor", subtitleEs: "Voluntario y Relevador con Drones",
    description: "Built transitional housing alongside families in settlements and flew aerial drone surveys to assist with site planning and progress documentation.",
    descriptionEs: "Construí viviendas de transición junto a familias en asentamientos y realicé relevamientos aéreos con mi drone para ayudar con la logística y documentar el avance.",
  },
  {
    title: "Model UN Journey", titleEs: "Trayectoria Model UN",
    subtitle: "Delegate → Chair → Co-Secretary General", subtitleEs: "Delegado → Chair → Co-Secretario General",
    description: "Four-year progression culminating as Co-Secretary General of LFMUN 2025 (150+ participants). Chaired committees on ethics, technology, and drones in humanitarian law. Best Delegate 2024.",
    descriptionEs: "Progresión de cuatro años hasta Co-Secretario General de LFMUN 2025 (150+ participantes). Presidí comités sobre ética, tecnología y drones en derecho humanitario. Mejor Delegado 2024.",
  },
  {
    title: "Schoolhouse.world Tutor", titleEs: "Tutor en Schoolhouse.world",
    subtitle: "SAT Prep Bootcamp", subtitleEs: "Bootcamp de Preparación SAT",
    description: "Certified peer tutor for the March SAT Bootcamp, helping international students prepare for the math section.",
    descriptionEs: "Tutor certificado entre pares en el Bootcamp SAT de Marzo, acompañando a estudiantes internacionales en su preparación de matemática.",
  },
];

export const Volunteering = () => {
  const { lang, t } = useLanguage();

  return (
    <section id="volunteering" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-3">{t.volunteering.title}</h2>
          <p className="text-sm text-muted-foreground mb-12">{t.volunteering.label}</p>

          <div className="space-y-6">
            {items.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="grid sm:grid-cols-[200px_1fr] gap-2 sm:gap-8 py-4"
              >
                <div>
                  <p className="font-display font-semibold">{lang === "es" ? item.titleEs : item.title}</p>
                  <p className="text-xs text-muted-foreground">{lang === "es" ? item.subtitleEs : item.subtitle}</p>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{lang === "es" ? item.descriptionEs : item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
