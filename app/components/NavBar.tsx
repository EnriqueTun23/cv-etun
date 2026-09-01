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

export const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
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

    const headerHeight =
      document.querySelector<HTMLElement>("header")?.offsetHeight ?? 0;
    const top =
      target.getBoundingClientRect().top + window.scrollY - headerHeight;

    window.scrollTo({
      top: Math.max(top, 0),
      behavior: "smooth",
    });

    window.history.pushState(null, "", href);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 shadow-[0_8px_30px_rgba(15,23,42,0.08)] backdrop-blur-xl transition-colors duration-300 dark:border-white/5 dark:bg-[#020813]/95 dark:shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
      <nav
        className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-24 lg:px-12"
        aria-label="Navegación principal"
      >
        <a
          href="#inicio"
          className="group flex items-center font-black italic tracking-normal"
          aria-label="Ir al inicio"
          onClick={(event) => handleNavClick(event, "#inicio")}
        >
          <span className="text-[2rem] leading-none text-cyan-500 drop-shadow-[0_0_10px_rgba(34,211,238,0.45)] sm:text-[2.4rem]">
            E
          </span>
          <span className="-ml-1 text-[2rem] leading-none text-slate-950 transition-colors group-hover:text-cyan-700 dark:text-white dark:drop-shadow-[0_0_10px_rgba(255,255,255,0.25)] dark:group-hover:text-cyan-100 sm:text-[2.4rem]">
            T
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex xl:gap-10">
          {navItems.map((item, index) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`relative block py-3 text-sm font-semibold transition-colors duration-200 hover:text-cyan-600 dark:hover:text-cyan-400 xl:text-base ${
                  index === 0
                    ? "text-cyan-500 dark:text-cyan-400"
                    : "text-slate-700 dark:text-white/90"
                }`}
                onClick={(event) => handleNavClick(event, item.href)}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 mx-auto h-0.5 rounded-full bg-cyan-400 transition-all duration-200 ${
                    index === 0 ? "w-full" : "w-0"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="grid size-11 place-items-center rounded-lg border border-slate-300 bg-white/85 text-slate-900 shadow-[0_10px_22px_rgba(15,23,42,0.08)] transition duration-200 hover:border-cyan-500 hover:text-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-400/70 dark:border-white/15 dark:bg-white/[0.03] dark:text-white dark:shadow-[0_0_18px_rgba(255,255,255,0.04)] dark:hover:border-cyan-400/70 dark:hover:text-cyan-400 sm:size-12"
            aria-label={
              isDarkMode ? "Activar modo claro" : "Activar modo oscuro"
            }
            aria-pressed={!isDarkMode}
            onClick={handleThemeToggle}
          >
            {isDarkMode ? (
              <svg
                aria-hidden="true"
                className="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 15.5A8 8 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5z" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                className="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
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
            className="grid size-11 place-items-center rounded-lg border border-slate-300 bg-white/85 text-slate-900 transition duration-200 hover:border-cyan-500 hover:text-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-400/70 dark:border-white/15 dark:bg-white/[0.03] dark:text-white dark:hover:border-cyan-400/70 dark:hover:text-cyan-400 lg:hidden"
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
                strokeWidth="1.8"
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
                strokeWidth="1.8"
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
        className={`overscroll-contain border-t border-slate-200 bg-white/98 px-5 shadow-[0_16px_32px_rgba(15,23,42,0.12)] transition-[max-height,opacity] duration-300 dark:border-white/10 dark:bg-[#020813]/98 dark:shadow-none lg:hidden ${
          isMenuOpen
            ? "max-h-[calc(100svh-5rem)] overflow-y-auto opacity-100"
            : "max-h-0 overflow-hidden opacity-0"
        }`}
      >
        <ul className="mx-auto flex max-w-7xl flex-col py-4 pb-6">
          {navItems.map((item, index) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`flex items-center justify-between border-b border-slate-200 py-4 text-base font-semibold transition-colors hover:text-cyan-600 dark:border-white/5 dark:hover:text-cyan-400 ${
                  index === 0
                    ? "text-cyan-500 dark:text-cyan-400"
                    : "text-slate-800 dark:text-white/90"
                }`}
                onClick={(event) => handleNavClick(event, item.href)}
              >
                {item.label}
                <span
                  className={`h-1.5 w-1.5 rounded-full bg-cyan-400 ${
                    index === 0 ? "opacity-100" : "opacity-0"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};
