import { Footer, NavBar, ScrollToTopButton } from "~/components";
import { About, Contact, Hero, Jobs, Skills } from "~/sections";
import gridPattern from "~/assets/decorations/grid-pattern.svg";
import sectionGlow from "~/assets/images/backgrounds/section-glow.webp";
import { Projects } from "~/sections/Projects";

export function LandingPage() {
  return (
    <>
      <NavBar />
      <main className="bg-[#020813]">
        <Hero />

        <div className="px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-14">
          <div
            className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#04111f]/90 shadow-[0_0_45px_rgba(14,165,233,0.12)] backdrop-blur"
            style={{
              backgroundImage: `linear-gradient(135deg, rgba(4,17,31,0.96) 0%, rgba(2,8,19,0.94) 54%, rgba(3,22,39,0.92) 100%), url(${sectionGlow}), url(${gridPattern})`,
              backgroundPosition: "center, right top, center",
              backgroundRepeat: "no-repeat, no-repeat, repeat",
              backgroundSize: "cover, 70% auto, 64px 64px",
            }}
          >
            <div className="px-5 py-6 sm:px-7 sm:py-8 lg:px-8 lg:py-9">
              <About />
            </div>

            <div className="mx-5 h-px bg-white/10 sm:mx-7 lg:mx-8" />

            <div className="px-5 py-6 sm:px-7 sm:py-8 lg:px-8 lg:py-9">
              <Projects />
            </div>

            <div className="mx-5 h-px bg-white/10 sm:mx-7 lg:mx-8" />

            <div className="px-5 py-6 sm:px-7 sm:py-8 lg:px-8 lg:py-9">
              <Jobs />
            </div>

            <div className="mx-5 h-px bg-white/10 sm:mx-7 lg:mx-8" />

            <div className="px-5 py-6 sm:px-7 sm:py-8 lg:px-8 lg:py-9">
              <Skills />
            </div>

            <div className="mx-5 h-px bg-white/10 sm:mx-7 lg:mx-8" />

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
