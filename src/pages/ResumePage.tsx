import { Link } from "react-router-dom";
import { Lock, Mail, Globe, Linkedin, Github, MapPin } from "@/components/icons";
import { Navbar } from "@/components/Navbar";
import { SEOHead } from "@/components/SEOHead";
import { useLanguage } from "@/i18n/LanguageContext";
import { resumeHeader, resumeProfile, resumeProfileEs, resumeSections } from "@/data/resume";

const ResumePage = () => {
  const { lang } = useLanguage();
  const isEs = lang === "es";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEOHead
        title="Resume — Juan Ignacio Ramos"
        description="Curriculum vitae of Juan Ignacio Ramos: aspiring aerospace engineer in CPGE MPSI at Institut Stanislas Cannes, Advanced Space Academy Scholar, French Baccalauréat Mention Très Bien (16/20), Cor Ad Cor founder, Foro Ágora co-founder, and LFMUN Co-Secretary General."
        keywords="Juan Ignacio Ramos resume, CV, aspiring aerospace engineer, CPGE MPSI Institut Stanislas Cannes, Cor Ad Cor founder, Foro Agora co-founder, BDE Stanislas Cannes, Advanced Space Academy Scholar, LFMUN Secretary General"
      />
      <Navbar />
      <main className="max-w-3xl mx-auto px-6 pt-24 pb-16">
        {/* Access button */}
        <div className="mb-10 flex justify-center">
          <Link
            to="/resume/private"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <Lock size={15} />
            {isEs ? "Acceder a más información" : "Access further info"}
          </Link>
        </div>

        {/* CV header */}
        <header className="border-b border-border pb-6 text-center">
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight uppercase">
            {resumeHeader.name}
          </h1>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} /> {isEs ? resumeHeader.locationEs : resumeHeader.location}
            </span>
            <a className="inline-flex items-center gap-1.5 hover:text-foreground" href={`mailto:${resumeHeader.email}`}>
              <Mail size={13} /> {resumeHeader.email}
            </a>
            <a className="inline-flex items-center gap-1.5 hover:text-foreground" href={`https://${resumeHeader.site}`}>
              <Globe size={13} /> {resumeHeader.site}
            </a>
            <a className="inline-flex items-center gap-1.5 hover:text-foreground" href={resumeHeader.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={13} /> LinkedIn
            </a>
            <a className="inline-flex items-center gap-1.5 hover:text-foreground" href={resumeHeader.github} target="_blank" rel="noreferrer">
              <Github size={13} /> GitHub
            </a>
          </div>
        </header>

        {/* Profile */}
        <section className="mt-8">
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.2em] border-b border-border pb-1 mb-3">
            {isEs ? "Perfil" : "Profile"}
          </h2>
          <p className="text-[15px] leading-relaxed text-muted-foreground">{isEs ? resumeProfileEs : resumeProfile}</p>
        </section>

        {resumeSections.map((section) => (
          <section key={section.id} className="mt-8">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.2em] border-b border-border pb-1 mb-4">
              {isEs ? section.headingEs : section.heading}
            </h2>

            <div className="space-y-5">
              {section.entries.map((entry, i) => {
                const title = isEs && entry.titleEs ? entry.titleEs : entry.title;
                const date = isEs && entry.dateEs ? entry.dateEs : entry.date;
                const org = isEs && entry.orgEs ? entry.orgEs : entry.org;
                const location = isEs && entry.locationEs ? entry.locationEs : entry.location;
                const bullets = isEs && entry.bulletsEs ? entry.bulletsEs : entry.bullets;
                return (
                <article key={`${section.id}-${i}`}>
                  {(title || date) && (
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                      {title && (
                        <h3 className="text-[15px] font-semibold text-foreground">{title}</h3>
                      )}
                      {date && (
                        <span className="text-xs italic text-muted-foreground whitespace-nowrap">{date}</span>
                      )}
                    </div>
                  )}
                  {(org || location) && (
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 text-sm text-muted-foreground">
                      {org && <span>{org}</span>}
                      {location && <span className="text-xs">{location}</span>}
                    </div>
                  )}
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[14.5px] leading-relaxed text-muted-foreground marker:text-muted-foreground/50">
                    {bullets.map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </ul>
                </article>
                );
              })}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
};

export default ResumePage;
