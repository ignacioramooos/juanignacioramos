import { lazy, Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { motion, useReducedMotion } from "framer-motion";
import { useSearchParams } from "react-router-dom";
import { Pendulum } from "@/components/lab/Pendulum";
import { MonteCarloLab } from "@/components/lab/MonteCarloLab";
import "@/components/flight/flight.css";
import "@/components/lab/lab.css";
import { SEOHead } from "@/components/SEOHead";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useLanguage } from "@/i18n/LanguageContext";

const DhscExplorer = lazy(() =>
  import("@/components/lab/dhs-c/DhscExplorer").then((m) => ({ default: m.DhscExplorer })),
);

interface LabEntry {
  id: string;
  title: string;
  content: string;
  status: string;
  tags: string[] | null;
  published: boolean;
  date: string;
}

const LabPage = () => {
  const { lang } = useLanguage();
  const [params, setParams] = useSearchParams();
  const exp = params.get("experiment");
  const tab = exp === "pendulum" ? 1 : exp === "montecarlo" ? 2 : 0;
  const es = lang === "es";
  const reduceMotion = useReducedMotion();

  const { data: entries = [], isLoading } = useQuery({
    queryKey: ["lab-entries", "published"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("lab_entries")
        .select("id,title,content,status,tags,published,date")
        .eq("published", true)
        .order("date", { ascending: false });
      if (error) throw error;
      return data as LabEntry[];
    },
  });

  return (
    <main className="min-h-screen bg-background text-foreground">
      <SEOHead
        title="Lab — Juan Ignacio Ramos"
        description="Digital laboratory: experiments, technical notes, prototypes, and mini-demos by Juan Ignacio Ramos."
      />
      <Navbar />
      <div className="pt-16">
        <div className="bench">
          <header>
            <h1>{es ? "Laboratorio de ingeniería: experimentos y prototipos" : "Engineering Lab: Experiments and Prototypes"}</h1>
            <div className="work-filters">
              {(es
                ? ["01 / Destilador DHS-C", "02 / Doble péndulo", "03 / Monte Carlo"]
                : ["01 / DHS-C Distiller", "02 / Double pendulum", "03 / Monte Carlo"]
              ).map((name, i) => (
                <button
                  key={i}
                  aria-pressed={tab === i}
                  onClick={() =>
                    setParams(i === 1 ? { experiment: "pendulum" } : i === 2 ? { experiment: "montecarlo" } : {})
                  }
                >
                  {name}
                </button>
              ))}
            </div>
          </header>
          {tab === 0 ? (
            <Suspense
              fallback={
                <div className="py-24 text-center text-sm text-muted-foreground">
                  {es ? "Cargando explorador 3D…" : "Loading 3D explorer…"}
                </div>
              }
            >
              <DhscExplorer />
            </Suspense>
          ) : tab === 1 ? (
            <Pendulum />
          ) : (
            <MonteCarloLab />
          )}
          <div className="pt-24 max-w-4xl mx-auto">
            <h2>{es ? "Cuaderno" : "Notebook"}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed mb-8">
              {lang === "es"
                ? "Experimentos, notas técnicas, prototipos y mini-demos. Un cuaderno digital documentando el camino de la ingeniería."
                : "Experiments, technical notes, prototypes, and mini-demos. A digital notebook documenting the engineering journey."}
            </p>

            {isLoading ? (
              <p className="text-sm text-muted-foreground">{lang === "es" ? "Cargando..." : "Loading..."}</p>
            ) : entries.length === 0 ? null : (
              <div role="feed" aria-label={es ? "Notas" : "Lab entries"}>
                {entries.map((entry, i) => (
                  <motion.article
                    key={entry.id}
                    initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: 0.04 * i, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                    className="py-10 border-t border-border/60 first:border-t-0"
                    tabIndex={0}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <time className="text-sm text-muted-foreground" dateTime={entry.date}>
                        {entry.date}
                      </time>
                      <span className="text-sm text-muted-foreground">· {entry.status}</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight mb-3">
                      {entry.title}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-line mb-4 max-w-2xl">
                      {entry.content}
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1" role="list" aria-label="Tags">
                      {entry.tags?.map((tag) => (
                        <span key={tag} role="listitem" className="text-sm text-muted-foreground">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default LabPage;
