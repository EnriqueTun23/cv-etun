import { MotionConfig } from "motion/react";
import { NavBar } from "~/components/NavBar";
import { NoticeProvider } from "~/components/PortfolioUI";
import { ParallaxBackground } from "~/components/ParallaxBackground";
import { About, Contact, Hero, Jobs, Projects, Skills } from "~/sections";

export function LandingPage() {
  return (
    <MotionConfig reducedMotion="user">
      <NoticeProvider>
        <div className="portfolio-shell">
          <ParallaxBackground />
          <a href="#main-content" className="skip-link">
            Saltar al contenido
          </a>
          <NavBar />
          <main id="main-content" className="page-container">
            <Hero />
            <About />
            <Projects />
            <Jobs />
            <Skills />
            <Contact />
          </main>
        </div>
      </NoticeProvider>
    </MotionConfig>
  );
}
