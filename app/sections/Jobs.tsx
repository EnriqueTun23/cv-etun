import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { JobExperienceCard } from "~/components";

const codeLogo = (
  <svg
    aria-hidden="true"
    className="size-12 text-cyan-400"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.9"
  >
    <path d="m16 18 6-6-6-6" />
    <path d="m8 6-6 6 6 6" />
    <path d="m14 4-4 16" />
  </svg>
);

const jobs = [
  // Agrega nuevas experiencias aqui; el carrusel conserva el orden de esta lista.
  {
    logo: (
      <span className="text-4xl font-black tracking-[-0.08em] text-slate-950 dark:text-white">
        KAVAK
      </span>
    ),
    title: "Desarrollador Mobile",
    dates: "Nov 2023 - Mar 2025",
    description:
      "Desarrollo y mantenimiento de aplicaciones moviles con Flutter. Integracion de APIs y mejora de rendimiento.",
  },
  {
    logo: (
      <span className="flex items-center gap-3 text-3xl font-light tracking-[0.18em] text-slate-950 dark:text-white">
        GENTERA
        <span className="grid size-9 grid-cols-2 overflow-hidden rounded-[0.35rem]">
          <span className="bg-lime-400" />
          <span className="bg-yellow-400" />
          <span className="bg-cyan-400" />
          <span className="bg-fuchsia-500" />
        </span>
      </span>
    ),
    title: "Desarrollador Full Stack",
    dates: "Jul 2022 - Oct 2023",
    description:
      "Desarrollo de modulos web con React y APIs con Node.js. Optimizacion de procesos internos.",
  },
  {
    logo: (
      <span className="text-5xl font-black italic tracking-normal text-[#1c9cff]">
        TriRx
      </span>
    ),
    title: "Desarrollador Mobile",
    dates: "Ene 2022 - Jun 2022",
    description:
      "Desarrollo de aplicaciones moviles con Flutter y mantenimiento de soluciones existentes.",
  },
  {
    logo: codeLogo,
    title: "Freelance",
    dates: "2021 - Presente",
    description:
      "Desarrollo de sitios web y aplicaciones a la medida para diferentes clientes y proyectos personales.",
  },
  {
    logo: codeLogo,
    title: "Freelance 2",
    dates: "2021 - Presente",
    description:
      "Desarrollo de sitios web y aplicaciones a la medida para diferentes clientes y proyectos personales.",
  },
];

export const Jobs = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: "start",
      containScroll: "trimSnaps",
      loop: false,
    },
    [],
  );
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi],
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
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

  return (
    <section id="experiencia" className="text-slate-950 transition-colors duration-300 dark:text-white">
      <div className="mb-6 flex items-center gap-4 sm:mb-7">
        <span className="h-1 w-8 rounded-full bg-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.75)]" />
        <h2 className="text-2xl font-extrabold tracking-normal text-slate-950 dark:text-white sm:text-3xl">
          Experiencia laboral
        </h2>
      </div>

      <div className="relative">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="-ml-5 flex xl:-ml-6">
            {jobs.map((job, index) => (
              <div
                key={`${job.title}-${job.dates}`}
                className="min-w-0 flex-[0_0_100%] pl-5 sm:flex-[0_0_50%] xl:flex-[0_0_25%] xl:pl-6"
              >
                <div className="relative h-full">
                  {index > 0 ? (
                    <span className="pointer-events-none absolute -left-6 top-1/2 z-10 hidden h-px w-6 -translate-y-1/2 bg-cyan-400/35 xl:block" />
                  ) : null}

                  {index < jobs.length - 1 ? (
                    <span className="pointer-events-none absolute -right-6 top-1/2 z-10 hidden h-px w-6 -translate-y-1/2 bg-cyan-400/35 xl:block" />
                  ) : null}

                  {index < jobs.length - 1 ? (
                    <span className="pointer-events-none absolute -right-[1.9rem] top-1/2 z-20 hidden size-3 -translate-y-1/2 rounded-full border-2 border-white bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.85)] dark:border-[#04111f] xl:block" />
                  ) : null}

                  <JobExperienceCard {...job} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {canScrollPrev ? (
          <button
            type="button"
            className="absolute left-0 top-1/2 z-20 hidden size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white/90 text-slate-900 shadow-[0_12px_30px_rgba(15,23,42,0.16)] transition hover:border-cyan-500 hover:text-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-300 dark:border-white/10 dark:bg-slate-900/85 dark:text-white dark:shadow-[0_12px_30px_rgba(0,0,0,0.25)] dark:hover:border-cyan-400/70 dark:hover:text-cyan-300 md:grid"
            aria-label="Experiencia anterior"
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
        ) : null}

        {canScrollNext ? (
          <button
            type="button"
            className="absolute right-0 top-1/2 z-20 hidden size-11 translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white/90 text-slate-900 shadow-[0_12px_30px_rgba(15,23,42,0.16)] transition hover:border-cyan-500 hover:text-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-300 dark:border-white/10 dark:bg-slate-900/85 dark:text-white dark:shadow-[0_12px_30px_rgba(0,0,0,0.25)] dark:hover:border-cyan-400/70 dark:hover:text-cyan-300 md:grid"
            aria-label="Experiencia siguiente"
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
        ) : null}
      </div>

      {scrollSnaps.length > 1 ? (
        <div className="mt-6 flex justify-center gap-3">
          {scrollSnaps.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`size-3 rounded-full transition ${
                selectedIndex === index
                  ? "bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
                  : "bg-slate-300 hover:bg-slate-400 dark:bg-slate-600/70 dark:hover:bg-slate-400"
              }`}
              aria-label={`Ir al grupo de experiencia ${index + 1}`}
              onClick={() => scrollTo(index)}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
};
