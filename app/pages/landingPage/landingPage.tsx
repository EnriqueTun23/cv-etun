import { MotionConfig } from "motion/react";
import { NavBar } from "~/components/NavBar";
import { NoticeProvider } from "~/components/PortfolioUI";
import { BackgroundCanvas } from "~/components/background/BackgroundCanvas";
import { SectionTransition } from "~/components/SectionTransition";
import { About, Contact, Hero, Jobs, Projects, Skills } from "~/sections";

export function LandingPage() {
  return (
    <MotionConfig reducedMotion="user">
      <NoticeProvider>
        <div className="portfolio-shell">
          <BackgroundCanvas />
          <a href="#main-content" className="skip-link">
            Saltar al contenido
          </a>
          <NavBar />
          <main id="main-content" className="page-container">
            <Hero />
            <SectionTransition kind="portal" />
            <About />
            <SectionTransition kind="code" />
            <Projects />
            <SectionTransition kind="path" />
            <Jobs />
            <SectionTransition kind="layers" />
            <Skills />
            <SectionTransition kind="pulse" />
            <Contact />
          </main>
        </div>
      </NoticeProvider>
    </MotionConfig>
  );
}
