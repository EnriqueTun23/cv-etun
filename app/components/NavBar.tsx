import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useMotionPreference } from "./motion/useMotionPreference";
import { Icon } from "./PortfolioUI";

const navItems = [
  { label: "Inicio", id: "inicio" },
  { label: "Sobre mí", id: "sobre-mi" },
  { label: "Proyectos", id: "proyectos" },
  { label: "Experiencia", id: "experiencia" },
  { label: "Formación", id: "formacion" },
  { label: "Habilidades", id: "habilidades" },
  { label: "Contacto", id: "contacto" },
];
export function NavBar() {
  const reduced = useMotionPreference();
  const [theme, setTheme] = useState("dark");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("inicio");
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const requestedSection = useRef<string | null>(null);
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme ?? "dark");
  }, []);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 16);
      let next = "inicio";
      for (const item of navItems) {
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top <= 130)
          next = item.id;
      }
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4
      )
        next = "contacto";
      setActive(requestedSection.current ?? next);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resumeScrollTracking = () => {
      requestedSection.current = null;
    };
    const handleKey = (event: KeyboardEvent) => {
      if (
        [
          "ArrowDown",
          "ArrowUp",
          "PageDown",
          "PageUp",
          "Home",
          "End",
          " ",
        ].includes(event.key)
      )
        resumeScrollTracking();
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("wheel", resumeScrollTracking, { passive: true });
    window.addEventListener("touchstart", resumeScrollTracking, {
      passive: true,
    });
    window.addEventListener("pointerdown", resumeScrollTracking);
    window.addEventListener("keydown", handleKey);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("wheel", resumeScrollTracking);
      window.removeEventListener("touchstart", resumeScrollTracking);
      window.removeEventListener("pointerdown", resumeScrollTracking);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);
  useEffect(() => {
    const breakpoint = window.matchMedia("(min-width: 900px)");
    const close = () => {
      if (breakpoint.matches) setOpen(false);
    };
    breakpoint.addEventListener("change", close);
    return () => breakpoint.removeEventListener("change", close);
  }, []);
  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.classList.toggle("light", next === "light");
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* Theme works without persistence. */
    }
  };
  return (
    <header
      className={`site-header sticky top-0 backdrop-blur-md ${scrolled ? "header-scrolled" : ""}`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <nav className="nav-container" aria-label="Navegación principal">
        <a
          href="#inicio"
          className="brand"
          aria-label="Enrique Tun, inicio"
          onClick={() => setOpen(false)}
        >
          E<span>T</span>
        </a>
        <div
          id="main-navigation"
          className={`nav-links ${open ? "menu-open" : ""}`}
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? "active" : ""}
              aria-current={active === item.id ? "location" : undefined}
              onClick={() => {
                requestedSection.current = item.id;
                setOpen(false);
                setActive(item.id);
              }}
            >
              {item.label}
              {active === item.id && (
                <motion.span
                  layoutId="nav-active-indicator"
                  className="nav-active-indicator"
                  transition={{ duration: reduced ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
                  aria-hidden="true"
                />
              )}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <button
            className="icon-button theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Activar modo claro" : "Activar modo oscuro"
            }
          >
            <Icon name={theme === "dark" ? "moon" : "sun"} />
          </button>
          <button
            ref={menuButton}
            type="button"
            className="icon-button menu-toggle"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="main-navigation"
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </nav>
    </header>
  );
}
