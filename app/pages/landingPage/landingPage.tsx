import { Footer, NavBar, ScrollToTopButton } from "~/components";
import { About, Contact, Hero, Jobs, Skills } from "~/sections";
import gridPattern from "~/assets/decorations/grid-pattern.svg";
import sectionGlow from "~/assets/images/backgrounds/section-glow.webp";
import { Projects } from "~/sections/Projects";

export function LandingPage() {
  return (
    <>
      <NavBar />
      <main className="bg-slate-50 transition-colors duration-300 dark:bg-[#020813]">
        <Hero />

        <div className="px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
          <div
            className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-cyan-500/20 bg-white/90 shadow-[0_18px_55px_rgba(15,23,42,0.1)] backdrop-blur transition-colors duration-300 dark:border-cyan-400/20 dark:bg-[#04111f]/90 dark:shadow-[0_0_45px_rgba(14,165,233,0.12)]"
            style={{
              backgroundImage: `var(--section-overlay), url(${sectionGlow}), url(${gridPattern})`,
              backgroundPosition: "center, right top, center",
              backgroundRepeat: "no-repeat, no-repeat, repeat",
              backgroundSize: "cover, 70% auto, 64px 64px",
            }}
          >
            <div className="px-5 py-6 sm:px-7 sm:py-8 lg:px-8 lg:py-9">
              <About />
            </div>

            <div className="mx-5 h-px bg-slate-200 dark:bg-white/10 sm:mx-7 lg:mx-8" />

            <div className="px-5 py-6 sm:px-7 sm:py-8 lg:px-8 lg:py-9">
              <Projects />
            </div>

            <div className="mx-5 h-px bg-slate-200 dark:bg-white/10 sm:mx-7 lg:mx-8" />

            <div className="px-5 py-6 sm:px-7 sm:py-8 lg:px-8 lg:py-9">
              <Jobs />
            </div>

            <div className="mx-5 h-px bg-slate-200 dark:bg-white/10 sm:mx-7 lg:mx-8" />

            <div className="px-5 py-6 sm:px-7 sm:py-8 lg:px-8 lg:py-9">
              <Skills />
            </div>

            <div className="mx-5 h-px bg-slate-200 dark:bg-white/10 sm:mx-7 lg:mx-8" />

            <div className="px-5 py-6 sm:px-7 sm:py-8 lg:px-8 lg:py-9">
              <Contact />
            </div>
          </div>
        </div>
      </main>
      <ScrollToTopButton />
      <Footer />
    </>
  );
}
