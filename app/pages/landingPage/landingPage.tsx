import { Footer, NavBar } from "~/components";
import { About, Hero, Jobs } from "~/sections";
import { Projects } from "~/sections/Projects";


export function LandingPage() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <hr />
        <About />
        <hr />
        <Projects />
        <hr />
        <Jobs />
      </main>
      <Footer />
    </>

  );
}