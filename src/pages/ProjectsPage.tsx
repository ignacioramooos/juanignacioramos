import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/sections/Projects";
import { SEOHead } from "@/components/SEOHead";

const ProjectsPage = () => (
  <main className="min-h-screen bg-background text-foreground">
    <SEOHead
      title="Projects — Juan Ignacio Ramos"
      description="Engineering prototypes, simulations, and AI-assisted software builds by Juan Ignacio Ramos — including model rocketry simulation, hybrid solar water distillation, Cor Ad Cor, Foro Ágora, BDE Stanislas Cannes, TRADAZUR, and Ana Schaffner."
      keywords="Juan Ignacio Ramos projects, rocket trajectory simulation, DHS-C hybrid solar distiller, Cor Ad Cor, Foro Agora, BDE Stanislas Cannes, TRADAZUR, Ana Schaffner portfolio, student engineering portfolio"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Projects — Juan Ignacio Ramos",
        description:
          "Curated portfolio of aerospace simulations, engineering builds, and software by Juan Ignacio Ramos.",
        url: "https://juanignacioramos.com/projects",
        isPartOf: {
          "@type": "WebSite",
          name: "Juan Ignacio Ramos",
          url: "https://juanignacioramos.com",
        },
        about: {
          "@type": "Person",
          name: "Juan Ignacio Ramos",
          url: "https://juanignacioramos.com",
        },
      }}
    />
    <Navbar />
    <div className="pt-16">
      <Projects />
    </div>
  </main>
);

export default ProjectsPage;
