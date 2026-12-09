import analyticsDashboard from "~/assets/projects/analytics-dashboard.webp";
import chatApp from "~/assets/projects/chat-app.webp";
import devblog from "~/assets/projects/devblog.webp";
import puntoVenta from "~/assets/projects/punto-venta.webp";
import registroUsuarios from "~/assets/projects/registro-usuarios.webp";
import srmDashboard from "~/assets/projects/srm-dashboard.webp";
import taskManager from "~/assets/projects/task-manager.webp";
import terraclima from "~/assets/projects/terraclima.webp";
import walletApp from "~/assets/projects/wallet-app.webp";

export const projects = [
  {
    title: "TerraClima",
    description:
      "Aplicación web para predecir humedad relativa del aire por ubicación y fecha.",
    img: terraclima,
    platform: "Web" as const,
    skills: ["Next.js", "TypeScript", "Chart.js", "Tailwind"],
  },
  {
    title: "Registro de Usuarios",
    description:
      "Aplicación móvil para registro de usuarios con exportación a Excel y persistencia local.",
    img: registroUsuarios,
    platform: "Mobile" as const,
    skills: ["Flutter", "Drift", "Excel", "SQLite"],
  },
  {
    title: "SRM Dashboard",
    description:
      "Sistema de gestión de relaciones con proveedores con reportes y analíticas.",
    img: srmDashboard,
    platform: "Web" as const,
    skills: ["React", "Node.js", "PostgreSQL", "Tailwind"],
  },
  {
    title: "Analytics Dashboard",
    description:
      "Panel de métricas para visualizar tendencias, conversiones y rendimiento comercial.",
    img: analyticsDashboard,
    platform: "Web" as const,
    skills: ["React", "TypeScript", "Charts", "Tailwind"],
  },
  {
    title: "Wallet App",
    description:
      "Interfaz financiera para revisar balances, movimientos y estadísticas de cartera.",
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
      "Blog técnico con listado de artículos, categorías y una lectura limpia para desarrollo.",
    img: devblog,
    platform: "Web" as const,
    skills: ["Next.js", "MDX", "SEO", "Tailwind"],
  },
  {
    title: "Chat App",
    description:
      "Aplicación de mensajería con conversaciones, estados de usuario y diseño responsive.",
    img: chatApp,
    platform: "Web" as const,
    skills: ["React", "Firebase", "Auth", "CSS"],
  },
];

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

export const jobs = [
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
      "Desarrollo y mantenimiento de aplicaciones móviles con Flutter. Integración de APIs y mejora de rendimiento.",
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
      "Desarrollo de módulos web con React y APIs con Node.js. Optimización de procesos internos.",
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
      "Desarrollo de aplicaciones móviles con Flutter y mantenimiento de soluciones existentes.",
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

export const education = [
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

// Supply real destinations here when they are available. Undefined links show a notice.
export const destinations: {
  github?: string;
  linkedin?: string;
  email?: string;
  cv?: string;
  projects: Record<string, string | undefined>;
} = { projects: {} };
export const skillCategories = [
  "Frontend",
  "Backend",
  "Mobile",
  "DevOps",
  "Herramientas",
] as const;
export const skillsByCategory: Record<
  (typeof skillCategories)[number],
  string[]
> = {
  Frontend: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind",
    "Flutter",
    "Node.js",
    "Go",
    "PostgreSQL",
    "Docker",
    "Git",
    "Figma",
  ],
  Backend: ["Node.js", "Go", "PostgreSQL", "MySQL", "SQLite", "APIs REST"],
  Mobile: ["Flutter", "Dart", "Drift", "SQLite"],
  DevOps: ["Docker", "GitHub", "Google Cloud", "CI/CD"],
  Herramientas: ["Git", "Figma", "Scrum", "Excel"],
};
