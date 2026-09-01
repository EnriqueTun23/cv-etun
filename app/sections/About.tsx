import workspaceImage from "~/assets/images/about/workspace.webp";

const highlights = [
  {
    title: "Desarrollo",
    description: "Aplicaciones web y móviles escalables",
    icon: (
      <svg aria-hidden="true" className="size-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9">
        <path d="m16 18 6-6-6-6" />
        <path d="m8 6-6 6 6 6" />
        <path d="m14 4-4 16" />
      </svg>
    ),
  },
  {
    title: "Diseño UI/UX",
    description: "Interfaces modernas centradas en el usuario",
    icon: (
      <svg aria-hidden="true" className="size-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9">
        <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
        <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
        <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
        <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
        <path d="M12 3a9 9 0 0 0 0 18h1.5a2.5 2.5 0 0 0 1.8-4.24 1.5 1.5 0 0 1 1.08-2.56H18a3 3 0 0 0 2.8-4.08A9 9 0 0 0 12 3Z" />
      </svg>
    ),
  },
  {
    title: "Rendimiento",
    description: "Soluciones rápidas, seguras y eficientes",
    icon: (
      <svg aria-hidden="true" className="size-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9">
        <path d="M4.5 16.5c-1.1-3.8.3-8.1 3.5-10.9 3.3-2.8 7.7-3.4 11.2-1.5.5 3.9-.7 8-3.7 11.2-2.8 3-6.9 4.3-11 1.2Z" />
        <path d="M9 15 4 20" />
        <path d="M14 8h.01" />
        <path d="M5 15c.5-2.4 2-4.4 4-5.7" />
        <path d="M15 19c-.4-1.9-1.5-3.4-3.1-4.4" />
      </svg>
    ),
  },
];

export const About = () => {
  return (
    <section
      id="sobre-mi"
      className="grid items-center gap-7 text-slate-950 transition-colors duration-300 dark:text-white lg:grid-cols-[0.78fr_1.22fr] lg:gap-10"
    >
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.12)] dark:border-white/10 dark:bg-white/[0.03] dark:shadow-[0_18px_45px_rgba(0,0,0,0.28)]">
        <img
          src={workspaceImage}
          alt="Espacio de trabajo con código en pantalla"
          className="h-64 w-full object-cover sm:h-72 md:h-80 lg:h-[22rem]"
        />
      </div>

      <div>
        <div className="mb-4 flex items-center gap-4">
          <span className="h-1 w-8 rounded-full bg-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.75)]" />
          <h2 className="text-2xl font-extrabold tracking-normal text-slate-950 dark:text-white sm:text-3xl">
            Sobre mí
          </h2>
        </div>

        <div className="max-w-3xl space-y-2 text-sm font-medium leading-7 text-slate-700 dark:text-slate-200 sm:text-base">
          <p>
            Soy desarrollador Full Stack con más de{" "}
            <span className="font-bold text-cyan-500 dark:text-cyan-400">3 años</span>{" "}
            de experiencia en la construcción de aplicaciones web y móviles. Me
            especializo en tecnologías modernas como React, Next.js, Node.js,
            Flutter y bases de datos relacionales.
          </p>
          <p>
            Me apasiona escribir código limpio, crear experiencias de usuario
            excepcionales y resolver problemas que generen impacto.
          </p>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-3 lg:gap-6">
          {highlights.map((highlight) => (
            <div key={highlight.title} className="flex items-center gap-4 sm:items-start">
              <div className="grid size-14 shrink-0 place-items-center rounded-md border border-cyan-500/25 bg-cyan-50 text-cyan-600 shadow-[0_10px_24px_rgba(14,165,233,0.1)] dark:border-cyan-400/20 dark:bg-slate-900/60 dark:text-cyan-400 dark:shadow-[0_0_20px_rgba(14,165,233,0.08)]">
                {highlight.icon}
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-extrabold text-slate-950 dark:text-white">
                  {highlight.title}
                </h3>
                <p className="mt-1 text-xs font-medium leading-5 text-slate-600 dark:text-slate-300">
                  {highlight.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
