import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "motion/react";

export function Icon({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  const paths: Record<string, ReactNode> = {
    code: (
      <>
        <path d="m8 5-7 7 7 7m8-14 7 7-7 7M14 2l-4 20" />
      </>
    ),
    arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
    left: <path d="m15 5-7 7 7 7" />,
    right: <path d="m9 5 7 7-7 7" />,
    external: (
      <>
        <path d="M14 3h7v7m0-7L11 13M10 4H4v16h16v-6" />
      </>
    ),
    mail: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m3 6 9 7 9-7" />
      </>
    ),
    download: <path d="M12 2v13m-5-5 5 5 5-5M3 16v5h18v-5" />,
    layers: (
      <>
        <path d="m2 7 10-5 10 5-10 5Zm0 5 10 5 10-5M2 17l10 5 10-5" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="7" r="4" />
        <path d="M4 22v-4a8 8 0 0 1 16 0v4" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="7" r="4" />
        <path d="M2 22v-4a7 7 0 0 1 14 0v4M16 3a4 4 0 0 1 0 8m3 3a7 7 0 0 1 3 6v2" />
      </>
    ),
    rocket: (
      <>
        <path d="M7 16c-1-5 5-13 15-14 0 10-9 16-14 15L7 16Zm0-6-5 1-1 7 6-2m7 1-1 6 7-2 1-6M5 19l-3 3" />
        <circle cx="16" cy="8" r="2" />
      </>
    ),
    bolt: <path d="m14 1-11 13h8l-1 9 11-14h-8Z" />,
    briefcase: (
      <>
        <rect x="2" y="6" width="20" height="15" rx="2" />
        <path d="M8 6V3h8v3M2 11l10 4 10-4m-12 1h4v4h-4" />
      </>
    ),
    graduation: (
      <>
        <path d="m1 8 11-5 11 5-11 5ZM5 10v8c4 3 10 3 14 0v-8M23 8v10" />
      </>
    ),
    award: (
      <>
        <circle cx="12" cy="9" r="7" />
        <path d="m8 9 3 3 5-6M6 15 4 23l5-3 3 3 1-7m3-1 3 8 2-3 3 1-3-8" />
      </>
    ),
    moon: <path d="M21 14A9 9 0 0 1 10 3 9 9 0 1 0 21 14Z" />,
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" />
      </>
    ),
    menu: <path d="M3 6h18M3 12h18M3 18h18" />,
    close: <path d="m5 5 14 14M5 19 19 5" />,
    github: (
      <path d="M9 21v-4c-4 1-4-2-6-3m13 7v-4c0-1-.5-2-1-2 4-.5 6-2 6-6 0-2-1-3-2-4 0-1 0-3-.5-3-2 0-3 1-4 1a14 14 0 0 0-5 0C8 2 6 2 5 2c-.5 1-.5 3 0 4-1 1-2 2-2 4 0 3 2 5 6 5" />
    ),
    linkedin: (
      <>
        <path d="M4 9v12M10 21V9h5v2c5-5 7 0 7 3v7M15 13v8" />
        <circle cx="4" cy="4" r="1" />
      </>
    ),
    cube: (
      <>
        <path d="m12 2 10 5v10l-10 5-10-5V7Zm0 10L2 7m10 5L22 7m-10 5v10M7 4l10 5" />
      </>
    ),
  };
  return (
    <svg
      className={`icon ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name] ?? paths.code}
    </svg>
  );
}

export function TechIcon({ name }: { name: string }) {
  const color: Record<string, string> = {
    React: "#00d8f5",
    "Next.js": "currentColor",
    TypeScript: "#00aeef",
    JavaScript: "#ffd500",
    Tailwind: "#00c8eb",
    Flutter: "#00c6f8",
    "Node.js": "#84cc16",
    Go: "#00bcdc",
    PostgreSQL: "#70add8",
    Docker: "#00aee8",
    Git: "#f55136",
    Figma: "#a36bff",
    Excel: "#24c778",
    Drift: "#b668ff",
  };
  let mark: ReactNode;
  switch (name) {
    case "React":
      mark = (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <ellipse cx="16" cy="16" rx="15" ry="5.5" />
          <ellipse
            cx="16"
            cy="16"
            rx="15"
            ry="5.5"
            transform="rotate(60 16 16)"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="15"
            ry="5.5"
            transform="rotate(120 16 16)"
          />
          <circle cx="16" cy="16" r="2.5" fill="currentColor" />
        </svg>
      );
      break;
    case "Flutter":
      mark = (
        <svg viewBox="0 0 32 32" fill="currentColor">
          <path d="M18 1h12L8 23l-6-6ZM18 15h12L19 26l-6-6Zm-5 5 12 12H13l-6-6Z" />
        </svg>
      );
      break;
    case "Tailwind":
    case "Tailwind CSS":
      mark = (
        <svg viewBox="0 0 32 24" fill="currentColor">
          <path d="M16 0C8 0 6 5 6 8c3-4 6-4 9-1 5 5 13 3 17-4-4 3-7 3-10 0-2-2-4-3-6-3ZM0 17c4-3 7-3 10 0 5 5 13 3 16-5-3 4-6 4-9 1C12 8 4 10 0 17Z" />
        </svg>
      );
      break;
    case "Figma":
      mark = (
        <svg viewBox="0 0 24 36">
          <path fill="#f24e1e" d="M6 0h6v12H6A6 6 0 0 1 6 0" />
          <path fill="#ff7262" d="M12 0h6a6 6 0 0 1 0 12h-6" />
          <path fill="#a259ff" d="M6 12h6v12H6a6 6 0 0 1 0-12" />
          <circle fill="#1abcfe" cx="18" cy="18" r="6" />
          <path fill="#0acf83" d="M6 24h6v6a6 6 0 1 1-6-6" />
        </svg>
      );
      break;
    case "Git":
      mark = (
        <svg viewBox="0 0 32 32">
          <rect
            x="5"
            y="5"
            width="22"
            height="22"
            rx="2"
            transform="rotate(45 16 16)"
            fill="currentColor"
          />
          <path d="m10 6 12 12M15 11v14" stroke="#071426" strokeWidth="2" />
          <g fill="#071426">
            <circle cx="15" cy="11" r="2.5" />
            <circle cx="22" cy="18" r="2.5" />
            <circle cx="15" cy="25" r="2.5" />
          </g>
        </svg>
      );
      break;
    case "Docker":
      mark = (
        <svg viewBox="0 0 36 28" fill="currentColor">
          <path d="M1 13h26c2 0 4-1 5-3l4 2c-1 4-4 5-7 5-3 9-9 11-16 10C6 26 2 21 1 13Z" />
          <path d="M4 6h5v5H4zm7 0h5v5h-5zm7 0h5v5h-5zm0-6h5v5h-5zM4 0h5v5H4zm7 0h5v5h-5z" />
          <circle cx="7" cy="17" r="1" fill="#071426" />
        </svg>
      );
      break;
    case "PostgreSQL":
      mark = (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M14 3C-3-2 1 18 6 25l6-3m7-19c16-6 15 12 9 20l-6-3M12 22c-3 6-9 7-9 3 0-2 8 1 10-7M10 4c-4 10 1 13 5 15l1 10c0 4 7 3 7-1V13C27 4 16 1 10 4Z" />
          <path d="m19 12 3 1m-11-1 3 1" />
        </svg>
      );
      break;
    case "Go":
      mark = (
        <svg viewBox="0 0 40 28" fill="currentColor">
          <path d="M0 9h8v2H0zm2 5h5v2H2zm-2 5h6v2H0z" />
          <text
            x="7"
            y="23"
            fontSize="25"
            fontWeight="800"
            fontStyle="italic"
            fontFamily="Arial, sans-serif"
          >
            Go
          </text>
        </svg>
      );
      break;
    case "Drift":
    case "SQLite":
      mark = <Icon name="layers" />;
      break;
    case "Chart.js":
    case "Charts":
      mark = (
        <svg viewBox="0 0 30 30" fill="currentColor">
          <path d="M2 28V18h6v10Zm10 0V10h6v18Zm10 0V2h6v26Z" />
        </svg>
      );
      break;
    case "Node.js":
      mark = (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="m16 1 13 7v16l-13 7-13-7V8Z" />
          <path d="M10 23V10l12 13V10" />
        </svg>
      );
      break;
    default:
      mark = (
        <span>
          {(
            {
              "Next.js": "N",
              TypeScript: "TS",
              JavaScript: "JS",
              Excel: "X",
              Go: "ᴳGO",
            } as Record<string, string>
          )[name] ?? name.slice(0, 2)}
        </span>
      );
  }
  return (
    <span
      className="tech-icon"
      style={{ color: color[name] ?? "#a873ff" }}
      aria-hidden="true"
    >
      {mark}
    </span>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={reduced ? undefined : { opacity: [0.55, 1], y: [22, 0] }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <span className="heading-icon">
        <Icon name={icon} />
      </span>
      <div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
    </div>
  );
}

const NoticeContext = createContext<(message: string) => void>(() => {});
export function NoticeProvider({ children }: { children: ReactNode }) {
  const [notice, setNotice] = useState({ message: "", id: 0 });
  useEffect(() => {
    if (!notice.message) return;
    const timer = window.setTimeout(
      () => setNotice((current) => ({ ...current, message: "" })),
      4500,
    );
    return () => window.clearTimeout(timer);
  }, [notice]);
  const status = (
    <div
      className={`notice ${notice.message ? "notice-visible" : ""}`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      {notice.message}
    </div>
  );
  const modal =
    typeof document !== "undefined"
      ? document.querySelector("dialog[open]")
      : null;
  return (
    <NoticeContext.Provider
      value={(message) => setNotice({ message, id: Date.now() })}
    >
      {children}
      {modal ? createPortal(status, modal) : status}
    </NoticeContext.Provider>
  );
}

export function Destination({
  href,
  message = "Enlace próximamente disponible.",
  children,
  className = "",
  label,
  download,
}: {
  href?: string;
  message?: string;
  children: ReactNode;
  className?: string;
  label?: string;
  download?: boolean;
}) {
  const notify = useContext(NoticeContext);
  return href ? (
    <a
      className={className}
      href={href}
      aria-label={label}
      download={download || undefined}
      target={!download && href.startsWith("http") ? "_blank" : undefined}
      rel={
        !download && href.startsWith("http") ? "noopener noreferrer" : undefined
      }
    >
      {children}
    </a>
  ) : (
    <button
      type="button"
      className={className}
      aria-label={label}
      onClick={() => notify(message)}
    >
      {children}
    </button>
  );
}
