import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "./ThemeProvider";
import { Sun, Moon, ChevronDown, ExternalLink, Menu, X } from "@/components/icons";
import { useLanguage } from "@/i18n/LanguageContext";

export const Navbar = () => {
  const { theme, toggle } = useTheme();
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const nav = useRef<HTMLElement>(null);
  const { scrollY, scrollYProgress } = useScroll();
  const opacity = useTransform(scrollY, [20, 96], [0, 1]);

  // INTENTIONAL: Colleges stays hidden per owner request.
  const sections = [
    [t.about.label, "/#about"],
    [t.timeline.title, "/#journey"],
    [t.drives.title, "/#what-drives-me"],
    [t.experience.title, "/#experience"],
    [t.education.title, "/#education"],
    [t.skills.title, "/#skills"],
    [t.volunteering.title, "/#volunteering"],
    [t.athletics.title, "/#athletics"],
    [t.awards.title, "/#awards"],
  ];
  const pages = [
    [t.nav.projects, "/projects"],
    [t.nav.lab, "/lab"],
    [t.nav.services, "/services"],
    [t.nav.resume, "/resume"],
    [t.nav.contact, "/contact"],
  ];
  const other = [
    [lang === "es" ? "Perfil" : "Profile", "/profile"],
    [t.nav.blog, "/blog"],
    [t.nav.documents, "/documents"],
    [t.nav.ideas, "/ideas"],
  ];

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!nav.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      nav.current?.querySelectorAll<HTMLButtonElement>("[aria-expanded]").forEach((el) => {
        if (el.offsetWidth) el.focus();
      });
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  const link = ([label, href]: string[]) => (
    <Link
      key={href}
      to={href}
      aria-current={pathname === href ? "page" : undefined}
      onClick={() => {
        setOpen(false);
        if (pathname === href) window.scrollTo({ top: 0 });
        if (pathname === "/" && href.startsWith("/#")) document.getElementById(href.slice(2))?.scrollIntoView();
      }}
      className="nav-link"
    >
      {label}
      {href === "/contact" && <ExternalLink size={15} />}
    </Link>
  );

  return (
    <nav
      ref={nav}
      className="site-nav"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <motion.div
        style={{ opacity: open ? 1 : opacity }}
        className="absolute inset-0 bg-background/95 backdrop-blur-xl -z-10"
      >
        <motion.div
          className="absolute bottom-0 inset-x-0 h-px origin-left bg-foreground/40"
          style={{ scaleX: scrollYProgress }}
        />
      </motion.div>
      <Link
        to="/"
        className="brand"
        aria-label="Juan Ignacio Ramos"
        onClick={() => {
          setOpen(false);
          if (pathname === "/") window.scrollTo({ top: 0 });
        }}
      >
        <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden>
          <circle cx="20" cy="20" r="12.8" stroke="currentColor" strokeWidth="1.5" />
          <ellipse
            cx="20"
            cy="20"
            rx="21"
            ry="5.6"
            transform="rotate(-40 20 20)"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle cx="32" cy="5.5" r="2.5" fill="var(--signal)" />
        </svg>
        JIR
      </Link>
      <div className="hidden md:flex items-center gap-[clamp(16px,2.5vw,48px)]">
        <button
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="nav-link"
          aria-controls="site-index"
        >
          {t.nav.portfolio}
          <ChevronDown size={13} className={open ? "rotate-180" : ""} />
        </button>
        {pages.map(link)}
      </div>
      <div className="flex items-center">
        <button
          className="min-h-11 px-2 text-xs tracking-wider flex gap-2 items-center"
          title={t.common.language}
          onClick={() => setLang(lang === "en" ? "es" : "en")}
        >
          <span className={lang === "es" ? "text-muted-foreground" : ""}>EN</span>
          <span className="opacity-40">/</span>
          <span className={lang === "en" ? "text-muted-foreground" : ""}>ES</span>
        </button>
        <button
          onClick={toggle}
          aria-label={t.nav.toggleTheme}
          title={t.nav.toggleTheme}
          className="w-11 h-11 grid place-items-center md:-mr-3"
        >
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button
          onClick={() => setOpen(!open)}
          className="w-11 h-11 grid place-items-center -mr-3 md:hidden"
          aria-label={lang === "es" ? "Menú" : "Menu"}
          aria-controls="site-index"
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            id="site-index"
            className="site-index"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
          >
            <div className="flex flex-col">{sections.map(link)}</div>
            <div className="flex flex-col">
              <div className="flex flex-col md:hidden">{pages.map(link)}</div>
              {other.map(link)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
