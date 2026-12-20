export interface Translations {
  nav: { portfolio: string; projects: string; services: string; colleges: string; blog: string; documents: string; lab: string; ideas: string; resume: string; contact: string; toggleTheme: string };
  hero: { location: string; tagline: string; subtitle: string; exploreWork: string; servicesOffer: string; getInTouch: string; pills: string[]; sentence: string; action: string; dragHint: string };
  highlights: { spaceAcademy: string; spaceAcademyDetail: string; bac: string; bacDetail: string; mun: string; munDetail: string; waterPolo: string; waterPoloDetail: string };
  about: { label: string; title: string; motto: string; p1: string; p2: string; p3: string; stats: { languages: string; languagesDesc: string; usdManaged: string; usdManagedDesc: string; attendeesLed: string; attendeesLedDesc: string; keyHonors: string; keyHonorsDesc: string } };
  drives: { label: string; title: string; items: { title: string; desc: string }[] };
  timeline: { label: string; title: string; ariaLabel: string; scrubberLabel: string };
  experience: { label: string; title: string };
  education: { label: string; title: string; nextChapter: string; nextChapterSub: string; nextChapterNote: string; nextChapterBullets: string[]; quote: string };
  skills: { label: string; title: string };
  servicesPreview: { label: string; title: string; viewAll: string; viewAllServices: string };
  volunteering: { label: string; title: string };
  athletics: { label: string; title: string };
  awards: { label: string; title: string };
  featuredIn: { label: string; title: string };
  quotes: { title: string; prev: string; next: string };
  contact: { label: string; title: string; namePlaceholder: string; emailPlaceholder: string; messagePlaceholder: string; send: string; sending: string; sent: string; error: string; contactInfo: string; social: string; askAI: string; closeChat: string; aiTitle: string; aiWelcome: string; aiPlaceholder: string; aiThinking: string };
  servicesPage: { label: string; title: string; description: string; learnMore: string };
  serviceDetail: { allServices: string; whoItsFor: string; useCases: string; deliverables: string; pricing: string; businessFeatures: string; bundleTitle: string; bundleDesc: string; timelinesTitle: string; timelines: string[] };
  serviceForm: { title: string; subtitle: string; name: string; email: string; description: string; budget: string; selectBudget: string; deadline: string; industry: string; industryPlaceholder: string; submit: string; submitting: string; success: string; error: string };
  printQuote: { title: string; subtitle: string; material: string; weight: string; printTime: string; estimatedTotal: string; estPrintTime: string; materialCost: string; note: string };
  proBono: { label: string; title: string; p1: string; p2: string; areas: string[]; cta: string; ctaLink: string };
  notFound: { title: string; back: string };
  common: { language: string };
}

export const en: Translations = {
  nav: { portfolio: "Portfolio", projects: "Projects", services: "Services", colleges: "Colleges", blog: "Blog", documents: "Documents", lab: "Lab", ideas: "Ideas", resume: "Resume", contact: "Contact", toggleTheme: "Toggle theme (Ctrl+D)" },
  hero: { location: "Montevideo, Uruguay", tagline: "Building the path to aerospace engineering from Uruguay to France", subtitle: "Aspiring Aerospace Engineer · CPGE MPSI · Institut Stanislas Cannes", exploreWork: "Explore My Work", servicesOffer: "Services I Offer", getInTouch: "Get in Touch", pills: ["Aerospace", "Systems Thinking", "Leadership", "Real-world Impact"], sentence: "Aspiring aerospace engineer from Uruguay.", action: "Enter", dragHint: "Drag sideways" },
  highlights: { spaceAcademy: "Advanced Space Academy Scholar", spaceAcademyDetail: "Huntsville, Alabama · Merit Scholarship", bac: 'French BAC "Mention Très Bien"', bacDetail: "16/20 Overall · 16/20 Maths · Top 10–15%", mun: "LFMUN Co-Secretary General", munDetail: "150+ Delegates · Best Delegate 2024", waterPolo: "National U18 Water Polo Pre-Selection", waterPoloDetail: "20+ hrs/wk · 3 Open-Water Podiums" },
  about: {
    label: "About Me", title: "Mind & Hand", motto: "Mens et Manus",
    p1: "I'm from Montevideo, Uruguay, and currently live in Cannes, France, where I study in the MPSI preparatory program at Institut Stanislas. I graduated from the French Baccalauréat with Mention Très Bien and attended the Advanced Space Academy in Huntsville, Alabama on a merit scholarship — after applying four times starting at age eleven.",
    p2: "I try to live by a simple principle — Mens et Manus, mind and hand: think rigorously, then build it in the real world. That has taken me from garage prototypes and leading Model UN conferences to managing over $35,000 USD across eight student events and building projects like Cor Ad Cor and Foro Ágora. I speak four languages and lean heavily on AI as a technical and research multiplier to ship software and go further than I could alone.",
    p3: "Right now I'm preparing for France's Grandes Écoles engineering exams with a long-term goal: designing space vehicles and helping open an aerospace pathway back home in Uruguay.",
    stats: { languages: "Languages", languagesDesc: "Spanish · French · English · Portuguese", usdManaged: "USD Managed", usdManagedDesc: "Across 8 student events", attendeesLed: "Attendees & Students", attendeesLedDesc: "Events, LFMUN & BDE Stanislas", keyHonors: "Key Distinctions", keyHonorsDesc: "BAC Très Bien · Space Camp · MUN · U18" },
  },
  drives: { label: "Purpose", title: "What Drives Me", items: [
    { title: "Opening an aerospace path in South America", desc: "Training abroad to design space vehicles and help build aerospace opportunities in Uruguay where none exist yet." },
    { title: "Pairing rigorous study with hands-on building", desc: "Going beyond theory: prototyping, testing, learning from mistakes, and using code and AI to turn ideas into working tools." },
    { title: "Creating useful, human-first projects", desc: "From Cor Ad Cor for private reflection and peer listening, to Foro Ágora for free financial and academic education." },
    { title: "Stepping up under real-world pressure", desc: "Leading teams, stewarding real budgets, and solving last-minute crises across large events, conferences, and competitive sports." },
  ]},
  timeline: { label: "Trajectory", title: "Trajectory & Milestones", ariaLabel: "Interactive trajectory and milestone timeline", scrubberLabel: "Trajectory sample convergence and timeline scrubber" },
  experience: { label: "Career Path", title: "Experience" },
  // INTENTIONAL: Next Chapter copy intentionally avoids "U.S. college" / "Class of 2030" per owner. Do NOT re-add without explicit owner ask.
  education: { label: "Foundation", title: "Education", nextChapter: "Next Chapter", nextChapterSub: "The journey is never over", nextChapterNote: "Loading what comes next…", nextChapterBullets: ["Building the foundation for what comes next", "The journey never stops loading…"], quote: '"The educational journey is never over."' },
  skills: { label: "Capabilities", title: "Skills" },
  servicesPreview: { label: "Professional", title: "Services I Offer", viewAll: "View all", viewAllServices: "View all services" },
  volunteering: { label: "Impact", title: "Volunteering & Leadership" },
  athletics: { label: "Discipline", title: "Athletics" },
  awards: { label: "Recognition", title: "Awards & Honors" },
  featuredIn: { label: "Press", title: "Featured In" },
  quotes: { title: "In My Own Words — Today's Quote", prev: "Previous quote", next: "Next quote" },
  contact: { label: "Connect", title: "Get in Touch", namePlaceholder: "Your name", emailPlaceholder: "Your email", messagePlaceholder: "Your message", send: "Send Message", sending: "Sending...", sent: "Message sent! I'll get back to you soon.", error: "Failed to send message. Please try again.", contactInfo: "Contact Info", social: "Social", askAI: "Ask my AI Assistant", closeChat: "Close Chat", aiTitle: "AI Assistant", aiWelcome: "👋 Hi! Ask me anything about Ignacio — his skills, projects, experience, or education.", aiPlaceholder: "Type a question...", aiThinking: "Thinking..." },
  servicesPage: { label: "Professional", title: "Services", description: "From web design to drone videography, 3D printing to AI automation — I offer professional services grounded in engineering rigor and creative problem-solving.", learnMore: "Learn more" },
  serviceDetail: { allServices: "All Services", whoItsFor: "Who It's For", useCases: "Example Use Cases", deliverables: "Deliverables", pricing: "💰 Pricing Guidance", businessFeatures: "Business Features Included", bundleTitle: "📦 Website + Automation Bundle", bundleDesc: "Get a website with fully wired automations: forms → Google Sheets/CRM → email/WhatsApp notifications via Zapier, Make, or Google Apps Script. Perfect for lead-generating businesses.", timelinesTitle: "⏱️ Typical Timelines", timelines: ["Single-page site: 3–5 business days", "Multi-page with CMS: 1–2 weeks", "Website + Automation bundle: 2–3 weeks"] },
  serviceForm: { title: "Request This Service", subtitle: "Fill out the form below and I'll get back to you within 24 hours.", name: "Name", email: "Email", description: "Describe your project", budget: "Budget Range", selectBudget: "Select range", deadline: "Deadline (optional)", industry: "Industry", industryPlaceholder: "e.g. Real Estate, Education", submit: "Submit Request", submitting: "Submitting...", success: "Request submitted! I'll be in touch within 24 hours.", error: "Something went wrong. Please try again." },
  printQuote: { title: "Quick Quote Estimator", subtitle: "Rough estimate based on weight, material, and print time. Final price may vary.", material: "Material", weight: "Part Weight", printTime: "Estimated Print Time", estimatedTotal: "Estimated Total", estPrintTime: "Est. Print Time", materialCost: "Material Cost", note: "* This is a rough estimate. Upload your STL file in the request form below for a precise quote." },
  proBono: { label: "Pro Bono", title: "Engineering for Impact", p1: "I provide my professional services free of charge to non-profit organizations driving measurable change. This is not about goodwill — it's about deploying real skills where they create the most impact.", p2: "If your organization operates in one of the areas below and needs web design, drone mapping, 3D prototyping, or automation support, I want to hear from you.", areas: ["Education & Access", "Environmental Sustainability", "Innovation & Technology", "Community Development"], cta: "Non-profit organizations can request services through the standard project intake process.", ctaLink: "Explore Services" },
  notFound: { title: "Page not found", back: "Go back home" },
  common: { language: "Language" },
};
