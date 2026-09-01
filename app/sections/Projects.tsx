import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { CardProjects } from "~/components";
import analyticsDashboard from "~/assets/projects/analytics-dashboard.webp";
import chatApp from "~/assets/projects/chat-app.webp";
import devblog from "~/assets/projects/devblog.webp";
import puntoVenta from "~/assets/projects/punto-venta.webp";
import registroUsuarios from "~/assets/projects/registro-usuarios.webp";
import srmDashboard from "~/assets/projects/srm-dashboard.webp";
import taskManager from "~/assets/projects/task-manager.webp";
import terraclima from "~/assets/projects/terraclima.webp";
import walletApp from "~/assets/projects/wallet-app.webp";

const projects = [
  {
    title: "TerraClima",
    description:
      "Aplicacion web para predecir humedad relativa del aire por ubicacion y fecha.",
    img: terraclima,
    platform: "Web" as const,
    skills: ["Next.js", "TypeScript", "Chart.js", "Tailwind"],
  },
  {
    title: "Registro de Usuarios",
    description:
      "Aplicacion movil para registro de usuarios con exportacion a Excel y persistencia local.",
    img: registroUsuarios,
    platform: "Mobile" as const,
    skills: ["Flutter", "Drift", "Excel", "SQLite"],
  },
  {
    title: "SRM Dashboard",
    description:
      "Sistema de gestion de relaciones con proveedores con reportes y analiticas.",
    img: srmDashboard,
    platform: "Web" as const,
    skills: ["React", "Node.js", "PostgreSQL", "Tailwind"],
  },
  {
    title: "Analytics Dashboard",
    description:
      "Panel de metricas para visualizar tendencias, conversiones y rendimiento comercial.",
    img: analyticsDashboard,
    platform: "Web" as const,
    skills: ["React", "TypeScript", "Charts", "Tailwind"],
  },
  {
    title: "Wallet App",
    description:
      "Interfaz financiera para revisar balances, movimientos y estadisticas de cartera.",
    img: walletApp,
    platform: "Mobile" as const,
    skills: ["Flutter", "Dart", "UI Kit", "SQLite"],
  },
  {
    title: "Task Manager",
    description:
      "Gestor de tareas con estados, prioridades y seguimiento visual de productividad.",
    img: taskManager,
    platform: "Web" as const,
    skills: ["React", "TypeScript", "LocalStorage", "CSS"],
  },
  {
    title: "Punto de Venta",
    description:
      "Sistema para administrar ventas, productos, inventario y operaciones diarias.",
    img: puntoVenta,
    platform: "Web" as const,
    skills: ["React", "Node.js", "MySQL", "Tailwind"],
  },
  {
    title: "DevBlog",
    description:
      "Blog tecnico con listado de articulos, categorias y una lectura limpia para desarrollo.",
    img: devblog,
    platform: "Web" as const,
    skills: ["Next.js", "MDX", "SEO", "Tailwind"],
  },
  {
    title: "Chat App",
    description:
      "Aplicacion de mensajeria con conversaciones, estados de usuario y diseno responsive.",
    img: chatApp,
    platform: "Web" as const,
    skills: ["React", "Firebase", "Auth", "CSS"],
  },
];

const featuredProjects = projects.slice(0, 4);

export const Projects = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi],
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    setScrollSnaps(emblaApi.scrollSnapList());
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (typeof document === "undefined") return;

    document.body.style.overflow = isModalOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isModalOpen]);

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isModalOpen]);

  return (
    <section id="proyectos" className="text-slate-950 transition-colors duration-300 dark:text-white">
      <div className="mb-6 flex flex-col gap-4 sm:mb-7 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="h-1 w-8 rounded-full bg-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.75)]" />
          <h2 className="text-2xl font-extrabold tracking-normal text-slate-950 dark:text-white sm:text-3xl">
            Proyectos destacados
          </h2>
        </div>

        <button
          type="button"
          className="inline-flex h-11 items-center justify-center rounded-md border border-slate-300 bg-white/70 px-5 text-sm font-bold text-slate-900 transition hover:border-cyan-500 hover:text-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-white dark:border-white/20 dark:bg-white/[0.03] dark:text-white dark:hover:border-cyan-400/70 dark:hover:text-cyan-300 dark:focus:ring-offset-[#04111f] sm:self-auto"
          onClick={() => setIsModalOpen(true)}
        >
          Ver todos los proyectos
        </button>
      </div>

      <div className="relative">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="-ml-4 flex">
            {featuredProjects.map((project) => (
              <div
                key={project.title}
                className="min-w-0 flex-[0_0_100%] pl-4 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
              >
                <CardProjects {...project} />
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
            className="absolute left-0 top-1/2 z-10 hidden size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white/90 text-slate-900 shadow-[0_12px_30px_rgba(15,23,42,0.16)] transition hover:border-cyan-500 hover:text-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-300 dark:border-white/10 dark:bg-slate-900/85 dark:text-white dark:shadow-[0_12px_30px_rgba(0,0,0,0.25)] dark:hover:border-cyan-400/70 dark:hover:text-cyan-300 md:grid"
          aria-label="Proyecto anterior"
          onClick={scrollPrev}
        >
          <svg
            aria-hidden="true"
            className="size-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.9"
          >
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
        </button>

        <button
          type="button"
            className="absolute right-0 top-1/2 z-10 hidden size-11 translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white/90 text-slate-900 shadow-[0_12px_30px_rgba(15,23,42,0.16)] transition hover:border-cyan-500 hover:text-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-300 dark:border-white/10 dark:bg-slate-900/85 dark:text-white dark:shadow-[0_12px_30px_rgba(0,0,0,0.25)] dark:hover:border-cyan-400/70 dark:hover:text-cyan-300 md:grid"
          aria-label="Proyecto siguiente"
          onClick={scrollNext}
        >
          <svg
            aria-hidden="true"
            className="size-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.9"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      <div className="mt-5 flex justify-center gap-3">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            type="button"
            className={`size-3 rounded-full transition ${
              selectedIndex === index
                ? "bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
                : "bg-slate-300 hover:bg-slate-400 dark:bg-slate-600/70 dark:hover:bg-slate-400"
            }`}
            aria-label={`Ir al grupo de proyectos ${index + 1}`}
            onClick={() => scrollTo(index)}
          />
        ))}
      </div>

      {isModalOpen ? (
        <div
          className="fixed inset-0 z-[9999] isolate flex items-stretch justify-center overflow-hidden bg-slate-950/35 p-3 backdrop-blur-lg dark:bg-black/85 sm:items-center sm:px-6 sm:py-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="all-projects-title"
          onMouseDown={() => setIsModalOpen(false)}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_8%,rgba(14,165,233,0.28),rgba(240,249,255,0.7)_36%,rgba(248,250,252,0.86)_100%)] dark:bg-[radial-gradient(circle_at_50%_8%,rgba(56,189,248,0.32),rgba(2,8,19,0.78)_36%,rgba(0,0,0,0.94)_100%)]" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[82svh] w-[78rem] max-w-[92vw] -translate-x-1/2 -translate-y-1/2 rounded-[2rem] bg-cyan-400/10 blur-3xl" />

          <div
            className="relative z-10 flex max-h-[calc(100svh-1.5rem)] w-full max-w-5xl flex-col overflow-hidden rounded-xl border-2 border-cyan-500/35 bg-[linear-gradient(145deg,rgba(255,255,255,0.99)_0%,rgba(240,249,255,0.99)_48%,rgba(224,242,254,0.99)_100%)] ring-4 ring-cyan-500/10 shadow-[0_0_0_1px_rgba(15,23,42,0.06),0_34px_110px_rgba(15,23,42,0.25),0_0_90px_rgba(14,165,233,0.2)] dark:border-cyan-300/55 dark:bg-[linear-gradient(145deg,rgba(10,39,64,0.99)_0%,rgba(3,15,29,0.99)_42%,rgba(1,9,18,0.99)_100%)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_34px_110px_rgba(0,0,0,0.9),0_0_90px_rgba(34,211,238,0.34)] sm:max-h-[82svh] sm:rounded-[1.35rem] sm:ring-8"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="pointer-events-none absolute -left-32 -top-32 size-72 rounded-full bg-cyan-300/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-36 right-0 size-80 rounded-full bg-sky-500/20 blur-3xl" />
            <div className="pointer-events-none absolute inset-0 rounded-[1.2rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0)_24%)]" />

            <div className="relative flex items-center justify-between gap-3 border-b border-cyan-500/20 bg-cyan-50/70 px-4 py-3 dark:border-cyan-300/25 dark:bg-cyan-400/[0.04] sm:gap-4 sm:px-6 sm:py-4">
              <div className="flex items-center gap-4">
                <span className="h-1 w-8 rounded-full bg-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.75)]" />
                <h3
                  id="all-projects-title"
                  className="text-lg font-extrabold leading-tight text-slate-950 dark:text-white sm:text-2xl"
                >
                  Todos los proyectos
                </h3>
              </div>

              <button
                type="button"
                className="grid size-10 shrink-0 place-items-center rounded-md border border-slate-300 bg-white/80 text-slate-900 transition hover:border-cyan-500 hover:text-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-300 dark:border-white/15 dark:bg-white/[0.03] dark:text-white dark:hover:border-cyan-400/70 dark:hover:text-cyan-300"
                aria-label="Cerrar modal"
                onClick={() => setIsModalOpen(false)}
              >
                <svg
                  aria-hidden="true"
                  className="size-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.9"
                >
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              </button>
            </div>

            <div className="relative flex-1 overflow-y-auto p-4 sm:max-h-[calc(82svh-4.75rem)] sm:p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                  <CardProjects key={project.title} {...project} />
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
};
