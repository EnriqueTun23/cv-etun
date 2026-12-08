import { type MouseEvent, useEffect, useState } from "react";

type Theme = "dark" | "light";

const navItems = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Formación", href: "#formacion" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Contacto", href: "#contacto" },
];

const getInitialTheme = (): Theme => {
  if (typeof window === "undefined") return "dark";

  let savedTheme: string | null = null;

  try {
    savedTheme = window.localStorage.getItem("theme");
  } catch {
    savedTheme = null;
  }

  if (savedTheme === "dark" || savedTheme === "light") {
    return savedTheme;
  }

  return window.matchMedia?.("(prefers-color-scheme: dark)")?.matches
    ? "dark"
    : "light";
};

const getHeaderHeight = () =>
  document.querySelector<HTMLElement>("header nav")?.offsetHeight ?? 0;

export const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [activeHref, setActiveHref] = useState(navItems[0].href);
  const isDarkMode = theme === "dark";

  useEffect(() => {
    const root = document.documentElement;

    root.classList.toggle("dark", isDarkMode);
    root.classList.toggle("light", !isDarkMode);
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    try {
      window.localStorage.setItem("theme", theme);
    } catch {
      // The visual theme still works if storage is unavailable.
    }
  }, [isDarkMode, theme]);

  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      frame = 0;

      const offset = getHeaderHeight() + 96;
      let nextActiveHref = navItems[0].href;

      for (const item of navItems) {
        const section = document.querySelector<HTMLElement>(item.href);

        if (!section) continue;

        if (section.getBoundingClientRect().top <= offset) {
          nextActiveHref = item.href;
        } else {
          break;
        }
      }

      setActiveHref((currentHref) =>
        currentHref === nextActiveHref ? currentHref : nextActiveHref,
      );
    };

    const handleScroll = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);

      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const handleThemeToggle = () => {
    setTheme((currentTheme) => (currentTheme === "dark" ? "light" : "dark"));
  };

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    const target = document.querySelector<HTMLElement>(href);

    if (!target) {
      setIsMenuOpen(false);
      return;
    }

    event.preventDefault();
    setIsMenuOpen(false);
    setActiveHref(href);

    const top =
      target.getBoundingClientRect().top + window.scrollY - getHeaderHeight();

    window.scrollTo({
      top: Math.max(top, 0),
      behavior: "smooth",
    });

    window.history.pushState(null, "", href);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 shadow-[0_18px_40px_-30px_rgba(15,23,42,0.45)] backdrop-blur-2xl transition-colors duration-300 dark:border-[#12314c]/80 dark:bg-[#030a16]/95 dark:shadow-[0_24px_60px_-32px_rgba(0,0,0,0.95)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 dark:hidden"
      >
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(248,250,252,0.92))]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_8%_150%,rgba(186,230,253,0.38),transparent_56%)]" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden dark:block"
      >
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,9,20,0.99),rgba(4,14,29,0.94))]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_170%,rgba(88,78,232,0.24),transparent_52%),radial-gradient(ellipse_at_58%_190%,rgba(14,165,233,0.15),transparent_56%)]" />
      </div>

      <nav
        className="relative z-10 mx-auto flex h-20 w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-24 lg:px-10"
        aria-label="Navegación principal"
      >
        <a
          href="#inicio"
          className="group flex shrink-0 items-center font-black italic leading-none"
          aria-label="Ir al inicio"
          onClick={(event) => handleNavClick(event, "#inicio")}
        >
          <span className="text-[2rem] leading-none text-slate-950 transition-colors duration-200 group-hover:text-slate-700 dark:text-white dark:drop-shadow-[0_0_16px_rgba(255,255,255,0.16)] dark:group-hover:text-cyan-50 sm:text-[2.35rem] lg:text-[2.5rem]">
            E
          </span>
          <span className="-ml-1 text-[2rem] leading-none text-cyan-500 drop-shadow-[0_0_12px_rgba(6,182,212,0.25)] transition-colors duration-200 group-hover:text-cyan-600 dark:text-cyan-400 dark:drop-shadow-[0_0_16px_rgba(34,211,238,0.6)] dark:group-hover:text-cyan-300 sm:text-[2.35rem] lg:text-[2.5rem]">
            T
          </span>
        </a>

        <ul className="hidden h-full items-center gap-8 lg:flex xl:gap-10">
          {navItems.map((item) => {
            const isActive = activeHref === item.href;

            return (
              <li key={item.href} className="h-full">
                <a
                  href={item.href}
                  className={`relative flex h-full items-center whitespace-nowrap text-[0.9375rem] font-semibold tracking-[0.005em] transition-colors duration-200 xl:text-base ${
                    isActive
                      ? "text-cyan-500 dark:text-cyan-400 dark:drop-shadow-[0_0_10px_rgba(34,211,238,0.32)]"
                      : "text-slate-700 hover:text-cyan-600 dark:text-slate-300/90 dark:hover:text-white"
                  }`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(event) => handleNavClick(event, item.href)}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-4 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.55)] transition-all duration-300 ${
                      isActive ? "w-full opacity-100" : "w-0 opacity-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            className="grid size-10 place-items-center rounded-md border border-slate-300 bg-white/80 text-slate-900 shadow-sm transition duration-200 hover:border-cyan-500 hover:text-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-400/70 dark:border-cyan-300/25 dark:bg-[#071626]/80 dark:text-slate-100 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] dark:hover:border-cyan-300/60 dark:hover:text-cyan-300"
            aria-label={
              isDarkMode ? "Activar modo claro" : "Activar modo oscuro"
            }
            aria-pressed={!isDarkMode}
            onClick={handleThemeToggle}
          >
            {isDarkMode ? (
              <svg
                aria-hidden="true"
                className="size-[18px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 15.5A8 8 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5z" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                className="size-[18px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            )}
          </button>

          <button
            type="button"
            className="grid size-10 place-items-center rounded-md border border-slate-300 bg-white/80 text-slate-900 transition duration-200 hover:border-cyan-500 hover:text-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-400/70 dark:border-cyan-300/25 dark:bg-[#071626]/80 dark:text-slate-100 dark:hover:border-cyan-300/60 dark:hover:text-cyan-300 lg:hidden"
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((currentValue) => !currentValue)}
          >
            {isMenuOpen ? (
              <svg
                aria-hidden="true"
                className="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                className="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        className={`relative z-10 overscroll-contain border-t border-slate-200 bg-white/98 px-5 shadow-[0_16px_32px_rgba(15,23,42,0.12)] transition-[max-height,opacity] duration-300 dark:border-[#12314c]/70 dark:bg-[#030a16]/98 dark:shadow-none lg:hidden ${
          isMenuOpen
            ? "max-h-[calc(100svh-5rem)] overflow-y-auto opacity-100"
            : "max-h-0 overflow-hidden opacity-0"
        }`}
      >
        <ul className="mx-auto flex max-w-[1440px] flex-col py-4 pb-6">
          {navItems.map((item) => {
            const isActive = activeHref === item.href;

            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`flex items-center justify-between border-b border-slate-200 py-4 text-base font-semibold transition-colors hover:text-cyan-600 dark:border-white/[0.06] dark:hover:text-cyan-300 ${
                    isActive
                      ? "text-cyan-500 dark:text-cyan-400"
                      : "text-slate-800 dark:text-slate-300/90"
                  }`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(event) => handleNavClick(event, item.href)}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.6)] transition-opacity duration-200 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
};
