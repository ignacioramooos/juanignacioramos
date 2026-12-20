// INTENTIONAL (owner): The "Next Chapter" card is intentionally generic and the Colleges link is
// hidden from the homepage/nav. Do NOT re-add "U.S. college", "Class of 2030", or a click-through
// to /colleges here unless the owner explicitly asks for it.
import { motion } from "framer-motion";
import { Loader2 } from "@/components/icons";
import { useLanguage } from "@/i18n/LanguageContext";

const education = [
  {
    title: "Institut Stanislas Cannes",
    subtitle: "CPGE — Classe Préparatoire aux Grandes Écoles, MPSI (Mathématiques, Physique, Sciences de l'Ingénieur)",
    subtitleEs: "CPGE — Classe Préparatoire aux Grandes Écoles, MPSI (Matemática, Física, Ciencias de la Ingeniería)",
    period: "September 2026 – Present · Cannes, France", periodEs: "Septiembre 2026 – Presente · Cannes, Francia",
    highlights: [
      "Selective two-year French preparatory program admitted via Parcoursup",
      "Intensive training in higher mathematics, physics-chemistry, engineering sciences, and computer science toward the Grandes Écoles entrance exams",
    ],
    highlightsEs: [
      "Programa preparatorio francés selectivo de dos años, admisión vía Parcoursup",
      "Formación intensiva en matemática superior, física-química, ciencias de la ingeniería e informática para los concursos de las Grandes Écoles",
    ],
  },
  {
    title: "Universidad de la República (UdelaR)",
    subtitle: "Facultad de Ingeniería (FING) — Engineering coursework",
    subtitleEs: "Facultad de Ingeniería (FING) — Primer semestre de ingeniería",
    period: "February – July 2026 · Montevideo, Uruguay", periodEs: "Febrero – Julio 2026 · Montevideo, Uruguay",
    highlights: [
      "Coursework in Calculus, Linear Algebra, and Physics prior to moving to France",
      "Co-built the second-generation hybrid solar-thermoelectric water distiller (DHS-C) as a team workshop project",
    ],
    highlightsEs: [
      "Cursé Cálculo, Álgebra Lineal y Física antes de mudarme a Francia",
      "Construimos en equipo la segunda versión del destilador de agua híbrido solar-termoeléctrico (DHS-C)",
    ],
  },
  {
    title: "Lycée Français Jules Supervielle",
    subtitle: 'Baccalauréat Français — "Mention Très Bien" (Highest Honors)',
    subtitleEs: 'Baccalauréat Français — "Mention Très Bien" (Honores Máximos)',
    period: "Graduated December 2025 · Montevideo, Uruguay", periodEs: "Graduado Diciembre 2025 · Montevideo, Uruguay",
    highlights: [
      "Top 10–15% of the national cohort (16/20 overall, 16/20 in Mathematics)",
      "European Section, Mathématiques Expertes, and voluntary Portuguese elective",
      "Five-week solo ADN-AEFE exchange in Portugal (2023)",
    ],
    highlightsEs: [
      "Top 10–15% de la cohorte nacional (16/20 general, 16/20 en Matemática)",
      "Sección Europea, Mathématiques Expertes y electiva voluntaria de Portugués",
      "Intercambio individual ADN-AEFE de cinco semanas en Portugal (2023)",
    ],
  },
  {
    title: "Advanced Space Academy (Space Camp)",
    subtitle: "U.S. Space & Rocket Center — Merit-Based Scholar", subtitleEs: "U.S. Space & Rocket Center — Becario por Mérito",
    period: "May 2025 · Huntsville, Alabama, USA", periodEs: "Mayo 2025 · Huntsville, Alabama, EE.UU.",
    highlights: [
      "Awarded a merit scholarship after applying four times starting at age eleven",
      "Hands-on space mission simulations; thank-you letter later featured on the Rocket Center Foundation website",
    ],
    highlightsEs: [
      "Beca por mérito obtenida después de cuatro intentos desde los once años",
      "Simulaciones prácticas de misiones espaciales; mi carta de agradecimiento fue publicada por la Rocket Center Foundation",
    ],
  },
];

export const Education = () => {
  const { lang, t } = useLanguage();

  return (
    <section id="education" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-12">{t.education.title}</h2>

          <div className="grid md:grid-cols-2 gap-x-16 gap-y-10">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="group relative md:order-last py-7 border-t border-dashed border-foreground/30 transition-colors overflow-hidden"
            >
              <div className="relative">
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} className="mb-4 w-6 h-6">
                  <Loader2 size={24} className="text-muted-foreground" />
                </motion.div>
                <h3 className="font-display font-semibold text-lg mb-1">{t.education.nextChapter}</h3>
                <p className="text-sm text-muted-foreground mb-2">{t.education.nextChapterSub}</p>
                <p className="text-sm text-muted-foreground mb-4">{t.education.nextChapterNote}</p>
                <ul className="space-y-2">
                  {t.education.nextChapterBullets.map((b, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-muted-foreground mt-1.5 flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 h-1.5 rounded-full bg-muted overflow-hidden">
                  <motion.div className="h-full rounded-full bg-foreground/30" animate={{ x: ["-100%", "100%"] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }} style={{ width: "40%" }} />
                </div>
              </div>
            </motion.div>

            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.08 * (i + 1), duration: 0.5 }}
                className="py-7 border-t border-foreground/20"
              >
                <h3 className="font-display font-semibold text-lg mb-1">{edu.title}</h3>
                <p className="text-sm text-muted-foreground mb-2">{lang === "es" ? edu.subtitleEs : edu.subtitle}</p>
                <p className="text-sm text-muted-foreground mb-4">{lang === "es" ? edu.periodEs : edu.period}</p>
                <ul className="space-y-2">
                  {(lang === "es" ? edu.highlightsEs : edu.highlights).map((h, j) => (
                    <li key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-muted-foreground mt-1.5 flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <p className="text-center text-sm italic text-muted-foreground mt-10">
            {t.education.quote}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
