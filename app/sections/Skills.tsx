import { useState } from "react";

const education = [
  {
    title: "Ingeniería en Sistemas Computacionales",
    institution: "Universidad Tecnológica Metropolitana",
    dates: "2017 - 2021",
    icon: (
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
        <path d="m22 10-10-5-10 5 10 5 10-5Z" />
        <path d="M6 12v5c3 2 9 2 12 0v-5" />
        <path d="M22 10v6" />
      </svg>
    ),
  },
  {
    title:
      "Técnico Superior Universitario en Desarrollo de Software Multiplataforma",
    institution: "Universidad Tecnológica Metropolitana",
    dates: "2015 - 2017",
    icon: (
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
        <path d="M8 2h8l4 4v16H4V2h4Z" />
        <path d="M14 2v6h6" />
        <path d="M8 13h8M8 17h6" />
      </svg>
    ),
  },
  {
    title: "Certificaciones",
    institution: "Google Cloud, Docker, GitHub, Scrum Master",
    dates: "2022 - 2024",
    icon: (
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
        <path d="M8.5 14.5 10.5 16.5 15.5 11.5" />
        <path d="M6.2 19.3a3 3 0 0 1-2.4-3.7 3 3 0 0 1 0-5.2 3 3 0 0 1 3.7-4.8 3 3 0 0 1 5.1-2.6 3 3 0 0 1 5.1 2.6 3 3 0 0 1 3.7 4.8 3 3 0 0 1 0 5.2 3 3 0 0 1-2.4 3.7 3 3 0 0 1-4.8 1.5 3 3 0 0 1-5.2 0 3 3 0 0 1-4.8-1.5Z" />
      </svg>
    ),
  },
];

const skillCategories = [
  "Frontend",
  "Backend",
  "Mobile",
  "DevOps",
  "Herramientas",
] as const;

const reactLogo = (
  <svg
    aria-hidden="true"
    className="size-12"
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <ellipse cx="24" cy="24" rx="19" ry="7" />
    <ellipse cx="24" cy="24" rx="19" ry="7" transform="rotate(60 24 24)" />
    <ellipse cx="24" cy="24" rx="19" ry="7" transform="rotate(120 24 24)" />
    <circle cx="24" cy="24" r="3" fill="currentColor" stroke="none" />
  </svg>
);

const skillsByCategory = {
  Frontend: [
    { name: "React", logo: reactLogo, color: "text-cyan-400" },
    { name: "Next.js", logo: "N", color: "text-slate-950 dark:text-white" },
    { name: "TypeScript", logo: "TS", color: "text-sky-300" },
    { name: "JavaScript", logo: "JS", color: "text-yellow-300" },
    { name: "Tailwind CSS", logo: "~", color: "text-cyan-400" },
    { name: "HTML5", logo: "5", color: "text-orange-400" },
    { name: "CSS3", logo: "3", color: "text-blue-400" },
    { name: "Node.js", logo: "N", color: "text-lime-400" },
    { name: "Flutter", logo: "F", color: "text-sky-400" },
    { name: "PostgreSQL", logo: "PG", color: "text-sky-300" },
    { name: "Git", logo: "G", color: "text-orange-500" },
    { name: "Docker", logo: "D", color: "text-sky-400" },
  ],
  Backend: [
    { name: "Node.js", logo: "N", color: "text-lime-400" },
    { name: "Express", logo: "Ex", color: "text-slate-950 dark:text-white" },
    { name: "PostgreSQL", logo: "PG", color: "text-sky-300" },
    { name: "MySQL", logo: "SQL", color: "text-cyan-300" },
    { name: "SQLite", logo: "DB", color: "text-blue-300" },
    { name: "APIs REST", logo: "{ }", color: "text-cyan-400" },
  ],
  Mobile: [
    { name: "Flutter", logo: "F", color: "text-sky-400" },
    { name: "Dart", logo: "D", color: "text-cyan-300" },
    { name: "Drift", logo: "DB", color: "text-blue-300" },
    { name: "SQLite", logo: "SQL", color: "text-cyan-300" },
  ],
  DevOps: [
    { name: "Docker", logo: "D", color: "text-sky-400" },
    { name: "GitHub", logo: "GH", color: "text-slate-950 dark:text-white" },
    { name: "Google Cloud", logo: "G", color: "text-cyan-300" },
    { name: "CI/CD", logo: "CI", color: "text-cyan-400" },
  ],
  Herramientas: [
    { name: "Git", logo: "G", color: "text-orange-500" },
    { name: "Figma", logo: "F", color: "text-fuchsia-400" },
    { name: "Scrum", logo: "S", color: "text-cyan-300" },
    { name: "Excel", logo: "X", color: "text-emerald-400" },
  ],
};

export const Skills = () => {
  const [activeCategory, setActiveCategory] =
    useState<(typeof skillCategories)[number]>("Frontend");

  return (
    <section className="grid min-w-0 gap-9 text-slate-950 transition-colors duration-300 dark:text-white lg:grid-cols-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:gap-10">
      <div id="formacion" className="min-w-0">
        <div className="mb-7 flex items-center gap-4">
          <span className="h-1 w-8 rounded-full bg-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.75)]" />
          <h2 className="text-2xl font-extrabold tracking-normal text-slate-950 dark:text-white sm:text-3xl">
            Formación académica
          </h2>
        </div>

        <div className="relative min-w-0 space-y-8 pl-14 sm:pl-16">
          <span className="absolute left-6 top-8 h-[calc(100%-4rem)] w-px bg-cyan-500/45 dark:bg-cyan-400/45" />

          {education.map((item) => (
            <article key={item.title} className="relative min-w-0">
              <div className="absolute -left-14 top-0 grid size-11 place-items-center rounded-full border border-cyan-500/25 bg-cyan-50 text-cyan-700 shadow-[0_10px_24px_rgba(14,165,233,0.12)] dark:border-cyan-400/25 dark:bg-[#082034] dark:text-white dark:shadow-[0_0_22px_rgba(14,165,233,0.16)] sm:-left-16 sm:size-12">
                {item.icon}
              </div>

              <h3 className="break-words text-base font-extrabold leading-6 text-slate-950 dark:text-white sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                {item.institution}
              </p>
              <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                {item.dates}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div
        id="habilidades"
        className="min-w-0 overflow-hidden border-t border-slate-200 pt-8 dark:border-white/10 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
      >
        <div className="mb-6 flex items-center gap-4">
          <span className="h-1 w-8 rounded-full bg-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.75)]" />
          <h2 className="text-2xl font-extrabold tracking-normal text-slate-950 dark:text-white sm:text-3xl">
            Habilidades
          </h2>
        </div>

        <div className="mb-6 flex max-w-full gap-3 overflow-x-auto pb-2">
          {skillCategories.map((category) => (
            <button
              key={category}
              type="button"
              className={`h-11 shrink-0 rounded-md px-5 text-sm font-bold transition focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-[#04111f] ${
                activeCategory === category
                  ? "bg-[#119ef3] text-white shadow-[0_12px_24px_rgba(17,158,243,0.28)]"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-950 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-4 min-[360px]:grid-cols-2 sm:grid-cols-3 xl:grid-cols-4">
          {skillsByCategory[activeCategory].map((skill) => (
            <article
              key={skill.name}
              className="flex min-h-24 min-w-0 flex-col items-center justify-center rounded-lg border border-slate-200 bg-white/90 p-4 text-center shadow-[0_18px_35px_rgba(15,23,42,0.08)] transition duration-200 hover:-translate-y-1 hover:border-cyan-500/30 dark:border-white/5 dark:bg-[#061524]/80 dark:shadow-[0_18px_35px_rgba(0,0,0,0.14)] dark:hover:border-cyan-400/30 sm:min-h-28"
            >
              <div
                className={`flex h-11 items-center justify-center text-3xl font-black leading-none sm:h-12 sm:text-4xl ${skill.color}`}
              >
                {skill.logo}
              </div>
              <h3 className="mt-3 max-w-full break-words text-sm font-bold text-slate-700 dark:text-slate-200">
                {skill.name}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
