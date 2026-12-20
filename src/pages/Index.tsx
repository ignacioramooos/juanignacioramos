import { useState } from "react";
import { Waypoints } from "@/components/atlas/Waypoints";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { HighlightReel } from "@/components/sections/HighlightReel";
import { About } from "@/components/sections/About";
import { WhatDrivesMe } from "@/components/sections/WhatDrivesMe";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Skills } from "@/components/sections/Skills";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { ProBono } from "@/components/sections/ProBono";
import { Volunteering } from "@/components/sections/Volunteering";
import { Athletics } from "@/components/sections/Athletics";
import { Awards } from "@/components/sections/Awards";
import { FeaturedIn } from "@/components/sections/FeaturedIn";
import { DailyQuotes } from "@/components/sections/DailyQuotes";
import { Contact } from "@/components/sections/Contact";
import { EasterEggs } from "@/components/EasterEggs";
import { SEOHead } from "@/components/SEOHead";
import { personJsonLd, websiteJsonLd } from "@/data/profile";

const Index = () => {
  const [place, setPlace] = useState(0);
  return (
    <main className="portfolio relative min-h-screen text-foreground">
      <SEOHead
        title="Juan Ignacio Ramos - Portfolio"
        description="Juan Ignacio Ramos is an aspiring aerospace engineer from Montevideo, Uruguay, studying in CPGE MPSI at Institut Stanislas Cannes (France). Explore his portfolio, aerospace and solar-distillation prototypes, Cor Ad Cor, Foro Ágora, French BAC Mention Très Bien, and Advanced Space Academy scholarship."
        keywords="Juan Ignacio Ramos, aspiring aerospace engineer, CPGE MPSI Institut Stanislas Cannes, Cor Ad Cor founder, Foro Agora co-founder, BDE Stanislas Cannes, Advanced Space Academy Scholar, French BAC Mention Tres Bien, MUN Secretary General, rocketry trajectory simulation, solar water distiller, Uruguay France engineering portfolio"
        jsonLd={{
          "@context": "https://schema.org",
          "@graph": [
            personJsonLd,
            websiteJsonLd,
            {
              "@type": "ProfilePage",
              "@id": "https://juanignacioramos.com/#profile-page",
              url: "https://juanignacioramos.com/",
              name: "Juan Ignacio Ramos - Portfolio",
              mainEntity: { "@id": "https://juanignacioramos.com/#person" },
            },
          ],
        }}
      />
      <Navbar />
      <Hero index={place} select={setPlace} />
      <HighlightReel />
      <About />
      <Waypoints />
      <WhatDrivesMe />
      <Experience />
      <Education />
      <Skills />
      <ServicesPreview />
      <ProBono />
      <Volunteering />
      <Athletics />
      <Awards />
      <FeaturedIn />
      <DailyQuotes />
      <Contact />
      <EasterEggs />
    </main>
  );
};

export default Index;
