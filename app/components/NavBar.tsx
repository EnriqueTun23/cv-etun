import { type MouseEvent, useState } from "react";

const navItems = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Formación", href: "#formacion" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Contacto", href: "#contacto" },
];

export const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const handleThemeToggle = () => {
    setIsDarkMode((currentMode) => {
      const nextMode = !currentMode;

      if (typeof document !== "undefined") {
        document.documentElement.classList.toggle("dark", nextMode);
      }

      return nextMode;
    });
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
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#020813]/95 shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-xl">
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
          <span className="text-[2rem] leading-none text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.55)] sm:text-[2.4rem]">
            E
          </span>
          <span className="-ml-1 text-[2rem] leading-none text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.25)] transition-colors group-hover:text-cyan-100 sm:text-[2.4rem]">
            T
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex xl:gap-10">
          {navItems.map((item, index) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`relative block py-3 text-sm font-semibold text-white/90 transition-colors duration-200 hover:text-cyan-400 xl:text-base ${
                  index === 0 ? "text-cyan-400" : ""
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
            className="grid size-11 place-items-center rounded-lg border border-white/15 bg-white/[0.03] text-white shadow-[0_0_18px_rgba(255,255,255,0.04)] transition duration-200 hover:border-cyan-400/70 hover:text-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/70 sm:size-12"
            aria-label={isDarkMode ? "Activar modo claro" : "Activar modo oscuro"}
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
            className="grid size-11 place-items-center rounded-lg border border-white/15 bg-white/[0.03] text-white transition duration-200 hover:border-cyan-400/70 hover:text-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/70 lg:hidden"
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
        className={`overflow-hidden border-t border-white/10 bg-[#020813]/98 px-5 transition-[max-height,opacity] duration-300 lg:hidden ${
          isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="mx-auto flex max-w-7xl flex-col py-4">
          {navItems.map((item, index) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`flex items-center justify-between border-b border-white/5 py-4 text-base font-semibold text-white/90 transition-colors hover:text-cyan-400 ${
                  index === 0 ? "text-cyan-400" : ""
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
