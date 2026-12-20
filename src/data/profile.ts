export const canonicalProfile = {
  name: "Juan Ignacio Ramos",
  alternateNames: ["Ignacio Ramos", "Juan Ignacio Ramos Gutierrez", "Nacho Ramos"],
  title: "Aspiring Aerospace Engineer · CPGE MPSI Student",
  location: "Cannes, France (from Montevideo, Uruguay)",
  website: "https://juanignacioramos.com",
  profileUrl: "https://juanignacioramos.com/profile",
  image: "https://juanignacioramos.com/favicon.png",
  email: "contact@juanignacioramos.com",
  description:
    "Juan Ignacio Ramos is an aspiring aerospace engineer from Montevideo, Uruguay, currently studying in the MPSI preparatory program at Institut Stanislas Cannes in France. He combines mathematical and engineering study with hands-on prototypes, large-scale student event leadership, and AI-assisted software development and research across projects like Cor Ad Cor, Foro Ágora, and BDE Stanislas Cannes.",
  shortBio:
    "Aspiring aerospace engineer from Montevideo, Uruguay, currently in CPGE MPSI at Institut Stanislas Cannes (France). Advanced Space Academy Scholar, French BAC Mention Très Bien graduate, LFMUN Co-Secretary General, founder of Cor Ad Cor, and co-founder of Foro Ágora.",
  sameAs: [
    "https://www.linkedin.com/in/juanignacioramos1/",
    "https://github.com/ignacioramooos",
    "https://instagram.com/ignacio.ramooos",
    "https://coradcor.org",
    "https://foroagora.org",
    "https://bdestancannes.com",
    "https://rocketcenterfoundation.org/now-i-know-with-certainty-i-am-going-to-be-an-aerospace-engineer/",
  ],
  knowsAbout: [
    "Aerospace engineering",
    "Model rocketry trajectory simulation",
    "Solar-thermoelectric water distillation",
    "AI-assisted software development",
    "Peer support platforms",
    "Financial education and fundamental analysis",
    "Model United Nations",
    "3D printing and prototyping",
    "Drone surveying",
    "Event operations",
  ],
  knowsLanguage: ["Spanish", "French", "English", "Portuguese"],
  education: [
    {
      name: "Institut Stanislas Cannes",
      detail: "CPGE MPSI (Mathématiques, Physique, Sciences de l'Ingénieur), September 2026 – Present",
    },
    {
      name: "Universidad de la República (UdelaR), Facultad de Ingeniería",
      detail: "First-semester engineering coursework & DHS-C hybrid distiller project, February – July 2026",
    },
    {
      name: "Lycée Français Jules Supervielle",
      detail: "French Baccalauréat, Mention Très Bien (16/20), graduated December 2025; ADN-AEFE Portugal Exchange (2023)",
    },
    {
      name: "Advanced Space Academy — U.S. Space & Rocket Center",
      detail: "Merit-based Space Camp scholarship, Huntsville, Alabama, May 2025",
    },
  ],
  highlights: [
    "Studying in CPGE MPSI at Institut Stanislas Cannes in France toward the Grandes Écoles engineering exams.",
    "Advanced Space Academy Scholar at the U.S. Space & Rocket Center in Huntsville, Alabama (featured by the Rocket Center Foundation).",
    "Graduated with the French Baccalauréat Mention Très Bien (16/20 overall, 16/20 in Mathematics; top 10–15% nationally).",
    "Co-Secretary General of LFMUN 2025 (150+ participants) and organizer of eight student events managing over 1,382,000 UYU (~$35,000 USD).",
    "Founder of Cor Ad Cor (coradcor.org) and co-founder of Foro Ágora (foroagora.org), using AI-assisted software development and research to turn human-first ideas into working platforms.",
    "Built and runs bdestancannes.com for the student union in Cannes, alongside physical prototypes in model rocketry and solar water distillation.",
  ],
  projects: [
    {
      name: "Rocket Trajectory Simulation",
      status: "Aerospace simulation",
      description:
        "Model rocketry flight simulation started in Excel with SimScale aerodynamics for the French BAC Grand Oral, and later expanded with AI-assisted Python scripts and an interactive web replay.",
      url: "https://juanignacioramos.com/projects",
    },
    {
      name: "DHS-C & Solar Water Distillers",
      status: "Hardware & 3D Lab",
      description:
        "From a 2020 home solar still producing drinkable water from seawater to a 2026 team-built hybrid solar-Peltier prototype at FING-UdelaR, documented with an interactive 3D explorer in /lab.",
      url: "https://juanignacioramos.com/lab",
    },
    {
      name: "Cor Ad Cor",
      status: "Active development",
      description:
        "Private, free, human-first peer-support and reflection platform at coradcor.org (built with AI-assisted coding and research). Supports private journaling, optional trained human listening, and clear non-clinical safety boundaries — not therapy or crisis care.",
      url: "https://coradcor.org",
    },
    {
      name: "Foro Ágora",
      status: "Co-founder",
      description:
        "Non-profit youth financial education platform in Uruguay teaching companies and markets through fundamental analysis (launched in-person at Casa INJU), expanded online with AI assistance to include open classrooms and a preparatory math hub.",
      url: "https://foroagora.org",
    },
    {
      name: "BDE Stanislas Cannes Platform",
      status: "Live platform",
      description:
        "Student union website and ticketing system at bdestancannes.com (built with AI assistance), handling digital tickets, Google Wallet passes, QR check-in, and student membership tracking.",
      url: "https://bdestancannes.com",
    },
    {
      name: "Client Web & Operations Builds",
      status: "Freelance",
      description:
        "AI-assisted web and workflow builds including an invoice and margin tracking tool for French beverage wholesaler TRADAZUR and an editorial 3D architectural portfolio for Ana Schaffner.",
      url: "https://juanignacioramos.com/projects",
    },
  ],
};

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${canonicalProfile.website}/#person`,
  name: canonicalProfile.name,
  alternateName: canonicalProfile.alternateNames,
  jobTitle: canonicalProfile.title,
  description: canonicalProfile.description,
  url: canonicalProfile.website,
  image: canonicalProfile.image,
  email: canonicalProfile.email,
  sameAs: canonicalProfile.sameAs,
  nationality: {
    "@type": "Country",
    name: "Uruguay",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cannes",
    addressRegion: "Provence-Alpes-Côte d'Azur",
    addressCountry: "FR",
  },
  knowsAbout: canonicalProfile.knowsAbout,
  knowsLanguage: canonicalProfile.knowsLanguage,
  alumniOf: canonicalProfile.education.map((school) => ({
    "@type": "EducationalOrganization",
    name: school.name,
    description: school.detail,
  })),
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${canonicalProfile.website}/#website`,
  name: canonicalProfile.name,
  url: canonicalProfile.website,
  description: canonicalProfile.shortBio,
  author: { "@id": `${canonicalProfile.website}/#person` },
  inLanguage: ["en", "es"],
};
