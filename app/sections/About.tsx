import workspaceImage from "~/assets/images/about/workspace.webp";
import { Icon, Reveal } from "~/components/PortfolioUI";
import { ScrollReveal, ScrollRevealItem } from "~/components/motion/ScrollReveal";

export function About() {
  return (
    <section id="sobre-mi" className="about section-space">
      <Reveal className="workspace-wrap">
        <div className="workspace-frame">
          <img
            src={workspaceImage}
            alt="Escritorio de desarrollo con una laptop y código en pantalla"
            width="222"
            height="248"
            loading="lazy"
          />
        </div>
      </Reveal>
      <Reveal className="about-copy" delay={0.1}>
        <span className="eyebrow">
          <Icon name="user" /> Sobre mí
        </span>
        <h2>
          Construyo soluciones digitales
          <br className="wide-break" /> centradas en{" "}
          <span className="gradient-text">las personas.</span>
        </h2>
        <p>
          Soy desarrollador Full Stack con más de 3 años de experiencia en el
          desarrollo de aplicaciones web y móviles. Me especializo en
          tecnologías modernas, arquitectura limpia y la creación de productos
          de calidad.
        </p>
        <ScrollReveal className="services" stagger>
          {[
            { icon: "code", title: "Desarrollo", text: "Web y móvil" },
            {
              icon: "layers",
              title: "Diseño UI/UX",
              text: "Interfaces modernas",
            },
            {
              icon: "bolt",
              title: "Optimización",
              text: "Rendimiento y escalabilidad",
            },
          ].map((item) => (
            <ScrollRevealItem className="service glass-panel hover-panel" key={item.title}>
              <Icon name={item.icon} />
              <div>
                <h3>{item.title}</h3>
                <span>{item.text}</span>
              </div>
            </ScrollRevealItem>
          ))}
        </ScrollReveal>
      </Reveal>
    </section>
  );
}
