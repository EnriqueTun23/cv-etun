import heroImage from "~/assets/images/hero/kike2.png";
import heroGlow from "~/assets/images/backgrounds/hero-glow.webp";
import gridPattern from "~/assets/decorations/grid-pattern.svg";
import starField from "~/assets/decorations/star-field.svg";

const socialLinks = [
  {
    label: "GitHub",
    href: "#contacto",
    icon: (
      <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.69c-2.77.6-3.35-1.18-3.35-1.18a2.64 2.64 0 0 0-1.1-1.45c-.9-.61.07-.6.07-.6a2.08 2.08 0 0 1 1.52 1.02 2.12 2.12 0 0 0 2.9.83 2.1 2.1 0 0 1 .63-1.34c-2.21-.25-4.54-1.1-4.54-4.92a3.86 3.86 0 0 1 1.03-2.68 3.58 3.58 0 0 1 .1-2.64s.84-.27 2.75 1.02A9.47 9.47 0 0 1 12 7.05c.85 0 1.7.11 2.5.34 1.9-1.29 2.74-1.02 2.74-1.02.37.84.4 1.8.1 2.64a3.84 3.84 0 0 1 1.03 2.68c0 3.83-2.33 4.67-4.55 4.92.36.31.68.92.68 1.86v2.54c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#contacto",
    icon: (
      <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6.94 8.97H3.68V20h3.26V8.97ZM5.31 4a1.89 1.89 0 1 0 0 3.78 1.89 1.89 0 0 0 0-3.78Zm14.98 9.68c0-3.02-1.62-4.43-3.78-4.43a3.27 3.27 0 0 0-2.95 1.62h-.04v-1.4h-3.12V20h3.25v-5.45c0-1.44.27-2.83 2.05-2.83 1.76 0 1.78 1.64 1.78 2.92V20h3.25l-.44-6.32Z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "#contacto",
    icon: (
      <svg
        aria-hidden="true"
        className="size-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.9"
      >
        <path d="M3 6h18v12H3z" />
        <path d="m3 7 9 7 9-7" />
      </svg>
    ),
  },
];

export const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden bg-slate-50 text-slate-950 transition-colors duration-300 dark:bg-[#020813] dark:text-white"
      style={{
        backgroundImage: `var(--hero-overlay), url(${heroGlow}), url(${starField}), url(${gridPattern})`,
        backgroundPosition: "center, right center, center, center",
        backgroundRepeat: "no-repeat, no-repeat, repeat, repeat",
        backgroundSize: "cover, auto 100%, cover, 64px 64px",
      }}
    >
      <div className="mx-auto grid min-h-[560px] w-full max-w-7xl grid-cols-1 items-center px-4 py-12 sm:px-6 md:min-h-[390px] md:grid-cols-[0.88fr_1.12fr] md:gap-4 md:py-0 lg:min-h-[calc(100svh-6rem)] lg:px-6 xl:min-h-[620px]">
        <div className="relative z-30 mx-auto max-w-xl text-center md:mx-0 md:text-left">
          <p className="mb-3 text-sm font-medium leading-none text-cyan-400 md:text-base">
            &iexcl;Hola! Soy
          </p>

          <h1 className="text-[2.65rem] font-black leading-[1.03] tracking-normal text-slate-950 dark:text-white sm:text-6xl md:text-[3.35rem] lg:text-[4.65rem]">
            Enrique de Jesus
            <span className="block text-cyan-400">Tun Xix</span>
          </h1>

          <p className="mt-5 max-w-md text-base font-medium leading-7 text-slate-700 dark:text-slate-100 sm:text-lg md:text-[1.05rem] lg:text-xl">
            Desarrollador Full Stack apasionado por crear{" "}
            <span className="text-cyan-400">soluciones modernas</span> y
            eficientes.
          </p>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
            <a
              href="#proyectos"
              className="inline-flex h-11 items-center justify-center gap-3 rounded bg-[#119ef3] px-5 text-sm font-bold text-white shadow-[0_14px_28px_rgba(17,158,243,0.28)] transition hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-slate-50 dark:focus:ring-offset-[#020813] sm:min-w-36"
            >
              Ver mis proyectos
              <svg
                aria-hidden="true"
                className="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.9"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>

            <button
              type="button"
              className="inline-flex h-11 items-center justify-center gap-3 rounded border border-slate-300 bg-white/70 px-5 text-sm font-bold text-slate-900 transition hover:border-cyan-500 hover:text-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-slate-50 dark:border-white/20 dark:bg-white/[0.02] dark:text-white dark:hover:border-cyan-400/70 dark:hover:text-cyan-300 dark:focus:ring-offset-[#020813] sm:min-w-32"
            >
              Descargar CV
              <svg
                aria-hidden="true"
                className="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.9"
              >
                <path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14" />
              </svg>
            </button>
          </div>

          <div className="mt-6 flex justify-center gap-3 md:justify-start">
            {socialLinks.map((socialLink) => (
              <a
                key={socialLink.label}
                href={socialLink.href}
                className="grid size-9 place-items-center rounded-full border border-slate-300 bg-white/80 text-slate-900 shadow-[0_10px_22px_rgba(15,23,42,0.08)] transition hover:border-cyan-500 hover:bg-cyan-50 hover:text-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-slate-50 dark:border-white/10 dark:bg-white/[0.08] dark:text-white dark:shadow-[0_0_18px_rgba(255,255,255,0.04)] dark:hover:border-cyan-400/70 dark:hover:bg-cyan-400/10 dark:hover:text-cyan-300 dark:focus:ring-offset-[#020813]"
                aria-label={socialLink.label}
              >
                {socialLink.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="relative mx-auto mt-4 h-[330px] w-full max-w-[25rem] overflow-hidden sm:h-[410px] sm:max-w-[31rem] md:mt-0 md:h-[430px] md:max-w-none lg:h-[calc(100svh-6rem)] lg:min-h-[560px] xl:h-[640px]">
          <div className="absolute left-1/2 top-[13%] z-20 aspect-square w-[72%] -translate-x-1/2 rounded-full border-[3px] border-cyan-300 shadow-[0_0_22px_rgba(56,189,248,0.95),inset_0_0_28px_rgba(56,189,248,0.26)] mix-blend-screen sm:w-[68%] md:left-[55%] md:top-[16%] md:w-[68%] lg:top-[17%] lg:w-[62%]" />
          <div className="absolute left-1/2 top-[10%] z-10 aspect-square w-[78%] -translate-x-1/2 rounded-full bg-cyan-400/20 blur-2xl sm:w-[74%] md:left-[55%] md:w-[74%] lg:w-[68%]" />

          <img
            src={heroImage}
            alt="Enrique de Jesus Tun Xix"
            className="absolute bottom-0 left-1/2 z-30 h-[94%] max-w-none -translate-x-1/2 object-contain object-bottom sm:h-[98%] md:left-[56%] md:h-[100%] lg:h-[98%]"
          />
        </div>
      </div>
    </section>
  );
};
