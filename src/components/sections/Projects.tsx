import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { ExternalLink } from "@/components/icons";
import { useLanguage } from "@/i18n/LanguageContext";
import { projects, type ProjectItem } from "@/data/projects";
import { FlightReplay } from "@/components/flight/FlightReplay";

export const Projects = () => {
  const [filter, setFilter] = useState("all");
  const es = useLanguage().lang === "es";
  const { data = [] } = useQuery({
    queryKey: ["projects", "portfolio"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("title,description,tags,category,status,image_url,featured")
        .order("display_order", { ascending: true });
      if (error) throw error;
      return data.map((p) => ({ ...p, tags: p.tags || [], category: p.category || "other" })) as ProjectItem[];
    },
  });
  const all = [...projects, ...data];
  return (
    <section id="projects" className="work-page">
      <header>
        <h1>{es ? "Proyectos técnicos" : "Technical projects"}</h1>
        <div className="work-filters">
          {["all", "engineering", "software", "design"].map((cat, i) => (
            <button key={cat} onClick={() => setFilter(cat)} aria-pressed={filter === cat}>
              {es
                ? ["Todos", "Ingeniería", "Software", "Diseño"][i]
                : ["All", "Engineering", "Software", "Design"][i]}
            </button>
          ))}
        </div>
      </header>
      {(filter === "all" || filter === "engineering") && <FlightReplay />}
      <div className="work-list">
        {all.map((project, i) => {
          if (filter !== "all" && project.category !== filter) return null;
          const title = (es && project.titleEs) || project.title;
          return (
            <article key={project.title + i}>
              <span className="instrument-label">
                {String(i + 1).padStart(2, "0")} /{" "}
                {es
                  ? { engineering: "Ingeniería", software: "Software", design: "Diseño" }[project.category] ||
                    project.category
                  : project.category}
              </span>
              <div>
                <h2>{title}</h2>
                {project.status && <p className="mt-2 text-sm">{(es && project.statusEs) || project.status}</p>}
              </div>
              <div>
                {project.image_url && (
                  <img
                    src={project.image_url}
                    alt={title}
                    loading="lazy"
                    className="w-full mb-6 max-h-96 object-contain"
                    referrerPolicy="no-referrer"
                  />
                )}
                <p className="leading-relaxed">{(es && project.descriptionEs) || project.description}</p>
                <p className="text-muted-foreground text-sm mt-4">{project.tags.join(" · ")}</p>
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={(es ? "Visitar " : "Visit ") + title}
                  >
                    {es ? "Visitar proyecto" : "Visit project"} <ExternalLink />
                  </a>
                )}
                {(project.experiment || project.links?.length) && (
                  <div className="flex flex-wrap gap-x-6 gap-y-2">
                    {project.experiment && (
                      <Link to={project.experiment}>
                        {es ? "Explorar modelo 3D" : "Explore 3D model"} <ExternalLink />
                      </Link>
                    )}
                    {project.links?.map((item) => (
                      <Link key={item.to} to={item.to}>
                        {(es && item.labelEs) || item.label} <ExternalLink />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
