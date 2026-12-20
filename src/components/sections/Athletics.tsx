import { motion } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";

const athletics = [
  {
    title: "Water Polo", titleEs: "Waterpolo",
    stats: "National Pre-Selection (U18) · Biguá Club · 20+ hrs/week", statsEs: "Pre-selección Nacional (U18) · Club Biguá · 20+ hrs/semana",
    description: "Biguá Club player pre-selected for the Uruguayan National U18 squad, competing in Uruguay and Argentina (Rosario, Buenos Aires). Ranked first alternate (14th), never missed a late-night practice, helped a teammate resolve travel paperwork even when his absence would have opened a roster spot, and kept training with senior squads until outperforming rostered players.",
    descriptionEs: "Jugador del Club Biguá preseleccionado para la Selección Uruguaya U18, con competencia en Uruguay y Argentina (Rosario, Buenos Aires). Clasificado como primer suplente (14.º), asistí a cada entrenamiento nocturno sin faltar, ayudé a un compañero titular con su documentación de viaje aun cuando su baja liberaba mi cupo, y entrené con planteles mayores hasta superar el nivel del plantel seleccionado.",
  },
  {
    title: "Open Water Swimming", titleEs: "Natación en Aguas Abiertas",
    stats: "3 Podium Finishes · 5 Races (1,250 m – 5,000 m)", statsEs: "3 Podios · 5 Travesías (1.250 m – 5.000 m)",
    description: "Earned 1st, 2nd, and 3rd place podium finishes across five regional open-water endurance races from 1,250 m to 5,000 m (including Isla Gorriti, Punta del Este 5k, and Playa Pocitos).",
    descriptionEs: "Obtuve podios de 1.º, 2.º y 3.er puesto en cinco travesías regionales de resistencia en aguas abiertas entre 1.250 m y 5.000 m (incluyendo Isla Gorriti, 5k y Playa Pocitos).",
  },
  {
    title: "PADI Scuba Diving", titleEs: "Buceo PADI",
    stats: "Certified Open Water Diver", statsEs: "Certificado Open Water Diver",
    description: "Applied classroom physics (Boyle's Law, buoyancy, and hydrostatic pressure dynamics) to real underwater environments — an 'underwater classroom' connecting theory and calm execution.",
    descriptionEs: "Apliqué física del aula (Ley de Boyle, flotabilidad y dinámica de presión hidrostática) en entornos subacuáticos reales — un 'aula submarina' que une teoría y ejecución bajo presión.",
  },
];

export const Athletics = () => {
  const { lang, t } = useLanguage();

  return (
    <section id="athletics" className="py-28 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-12">{t.athletics.title}</h2>

          <div className="space-y-8">
            {athletics.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4 }}
                className="group"
              >
                <div className="flex items-baseline gap-3 mb-1">
                  <h3 className="font-display font-semibold text-lg">{lang === "es" ? item.titleEs : item.title}</h3>
                  <span className="text-xs text-muted-foreground">{lang === "es" ? item.statsEs : item.stats}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">{lang === "es" ? item.descriptionEs : item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
