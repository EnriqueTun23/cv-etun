const contactItems = [
  {
    label: "enrique.tun@example.com",
    href: "mailto:enrique.tun@example.com",
    icon: (
      <svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9">
        <path d="M3 6h18v12H3z" />
        <path d="m3 7 9 7 9-7" />
      </svg>
    ),
  },
  {
    label: "+52 999 123 4567",
    href: "tel:+529991234567",
    icon: (
      <svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.32 1.77.59 2.61a2 2 0 0 1-.45 2.11L8 9.69a16 16 0 0 0 6.31 6.31l1.25-1.25a2 2 0 0 1 2.11-.45c.84.27 1.72.47 2.61.59A2 2 0 0 1 22 16.92Z" />
      </svg>
    ),
  },
  {
    label: "Mérida, Yucatán, México",
    href: "https://maps.google.com/?q=M%C3%A9rida%2C%20Yucat%C3%A1n%2C%20M%C3%A9xico",
    icon: (
      <svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9">
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/",
    icon: (
      <svg aria-hidden="true" className="size-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.69c-2.77.6-3.35-1.18-3.35-1.18a2.64 2.64 0 0 0-1.1-1.45c-.9-.61.07-.6.07-.6a2.08 2.08 0 0 1 1.52 1.02 2.12 2.12 0 0 0 2.9.83 2.1 2.1 0 0 1 .63-1.34c-2.21-.25-4.54-1.1-4.54-4.92a3.86 3.86 0 0 1 1.03-2.68 3.58 3.58 0 0 1 .1-2.64s.84-.27 2.75 1.02A9.47 9.47 0 0 1 12 7.05c.85 0 1.7.11 2.5.34 1.9-1.29 2.74-1.02 2.74-1.02.37.84.4 1.8.1 2.64a3.84 3.84 0 0 1 1.03 2.68c0 3.83-2.33 4.67-4.55 4.92.36.31.68.92.68 1.86v2.54c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/",
    icon: (
      <svg aria-hidden="true" className="size-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6.94 8.97H3.68V20h3.26V8.97ZM5.31 4a1.89 1.89 0 1 0 0 3.78 1.89 1.89 0 0 0 0-3.78Zm14.98 9.68c0-3.02-1.62-4.43-3.78-4.43a3.27 3.27 0 0 0-2.95 1.62h-.04v-1.4h-3.12V20h3.25v-5.45c0-1.44.27-2.83 2.05-2.83 1.76 0 1.78 1.64 1.78 2.92V20h3.25l-.44-6.32Z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:enrique.tun@example.com",
    icon: (
      <svg aria-hidden="true" className="size-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9">
        <path d="M3 6h18v12H3z" />
        <path d="m3 7 9 7 9-7" />
      </svg>
    ),
  },
];

export const Contact = () => {
  return (
    <section
      id="contacto"
      className="grid gap-8 text-slate-950 transition-colors duration-300 dark:text-white lg:grid-cols-[0.9fr_1.1fr_0.9fr] lg:items-center"
    >
      <div>
        <div className="mb-7 flex items-center gap-4">
          <span className="h-1 w-8 rounded-full bg-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.75)]" />
          <h2 className="text-2xl font-extrabold tracking-normal text-slate-950 dark:text-white sm:text-3xl">
            Contacto
          </h2>
        </div>

        <p className="text-base font-bold leading-7 text-slate-800 dark:text-slate-200 sm:text-lg">
          ¿Tienes un proyecto en mente?
        </p>
        <p className="mt-2 text-base font-medium leading-7 text-slate-600 dark:text-slate-300 sm:text-lg">
          Hablemos y hagamos algo increíble.
        </p>
      </div>

      <div className="space-y-5">
        {contactItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="flex items-center gap-5 text-base font-bold text-slate-700 transition hover:text-cyan-700 dark:text-slate-300 dark:hover:text-cyan-300 sm:text-lg"
            target={item.href.startsWith("http") ? "_blank" : undefined}
            rel={item.href.startsWith("http") ? "noreferrer" : undefined}
          >
            <span className="grid size-8 shrink-0 place-items-center text-slate-500 dark:text-slate-400">
              {item.icon}
            </span>
            <span>{item.label}</span>
          </a>
        ))}
      </div>

      <div className="flex justify-start gap-6 lg:justify-center">
        {socialLinks.map((socialLink) => (
          <a
            key={socialLink.label}
            href={socialLink.href}
            className="grid size-16 place-items-center rounded-full border border-slate-200 bg-white/80 text-slate-900 shadow-[0_12px_24px_rgba(15,23,42,0.1)] transition hover:border-cyan-500 hover:bg-cyan-50 hover:text-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-white dark:border-white/10 dark:bg-white/[0.08] dark:text-white dark:shadow-[0_0_18px_rgba(255,255,255,0.04)] dark:hover:border-cyan-400/70 dark:hover:bg-cyan-400/10 dark:hover:text-cyan-300 dark:focus:ring-offset-[#04111f]"
            aria-label={socialLink.label}
            target={socialLink.href.startsWith("http") ? "_blank" : undefined}
            rel={socialLink.href.startsWith("http") ? "noreferrer" : undefined}
          >
            {socialLink.icon}
          </a>
        ))}
      </div>
    </section>
  );
};
