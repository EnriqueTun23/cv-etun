import { motion } from "motion/react";
import { useMotionPreference } from "~/components/motion/useMotionPreference";
import heroImage from "~/assets/images/hero/kike2.png";
import { destinations } from "~/data/portfolio";
import { Destination, Icon } from "~/components/PortfolioUI";
import { ScrollReveal, ScrollRevealItem } from "~/components/motion/ScrollReveal";

export function Hero() {
  const reduced = useMotionPreference();
  const entrance = (delay: number) => ({
    initial: false as const,
    animate: reduced ? { opacity: 1, y: 0 } : { opacity: [0, 1], y: [18, 0] },
    transition: { duration: reduced ? 0 : 0.75, delay: reduced ? 0 : delay },
  });
  return (
    <section id="inicio" className="hero">
      <div className="hero-main">
        <div className="hero-copy">
          <motion.span className="eyebrow" {...entrance(0.05)}>
            <Icon name="code" /> ¡Hola! Soy
          </motion.span>
          <motion.h1 {...entrance(0.12)}>
            Enrique de Jesus <span className="gradient-text">Tun Xix</span>
          </motion.h1>
          <motion.p className="hero-description" {...entrance(0.2)}>
            Desarrollador Full Stack apasionado por crear soluciones digitales
            modernas, escalables
            <br className="desktop-break" /> y con impacto real.
          </motion.p>
          <motion.div className="hero-actions" {...entrance(0.28)}>
            <motion.a className="button button-primary" href="#proyectos" whileHover={reduced ? undefined : { y: -6 }}>
              Ver mis proyectos <Icon name="arrow" />
            </motion.a>
            <Destination
              href={destinations.cv}
              className="button button-outline"
              message="CV próximamente disponible."
              download
            >
              <Icon name="download" /> Descargar CV
            </Destination>
          </motion.div>
          <motion.div className="social-links" {...entrance(0.36)}>
            <Destination
              href={destinations.github}
              className="social-button"
              label="GitHub"
            >
              <Icon name="github" />
            </Destination>
            <Destination
              href={destinations.linkedin}
              className="social-button"
              label="LinkedIn"
            >
              <Icon name="linkedin" />
            </Destination>
            <Destination
              href={destinations.email}
              className="social-button"
              label="Correo electrónico"
              message="Contacto próximamente disponible."
            >
              <Icon name="mail" />
            </Destination>
          </motion.div>
        </div>
        <div className="hero-art">
          <div className="hero-halo" />
          <div className="floating-code code-ghost" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="floating-symbol symbol-code" aria-hidden="true">
            <Icon name="code" />
          </div>
          <div className="floating-symbol symbol-cube" aria-hidden="true">
            <Icon name="cube" />
            <i />
            <i />
            <i />
          </div>
          <div className="portrait-crop">
            <img
              src={heroImage}
              alt="Enrique de Jesus Tun Xix"
              width="631"
              height="1221"
              fetchPriority="high"
            />
          </div>
          <motion.div className="developer-window" {...entrance(0.3)}>
            <div className="window-bar">
              <span />
              <span />
              <span />
              <small>developer.ts</small>
              <b>TS</b>
            </div>
            <pre>
              <span className="syntax-blue">const</span> developer = {"{"}
              {"\n"}
              <span className="syntax-blue"> name:</span>{" "}
              <span className="syntax-green">"Enrique Tun Xix"</span>,{"\n"}
              <span className="syntax-purple"> role:</span>{" "}
              <span className="syntax-green">"Full Stack"</span>,{"\n"}
              <span className="syntax-blue"> stack:</span> [
              <span className="syntax-green">"React","Flutter","Go"</span>],
              {"\n"}
              <span className="syntax-purple"> passion:</span>{" "}
              <span className="syntax-green">"Crear soluciones"</span>
              {"\n"}
              {"};"}
            </pre>
          </motion.div>
        </div>
      </div>
      <ScrollReveal className="stats glass-panel" delay={0.25} stagger>
        {[
          { icon: "code", value: "+3 años", label: "de experiencia" },
          { icon: "layers", value: "+10", label: "proyectos desarrollados" },
          { icon: "users", value: "3", label: "empresas" },
          { icon: "rocket", value: "100%", label: "enfoque en soluciones" },
        ].map((item) => (
          <ScrollRevealItem className="stat hover-panel" key={item.label}>
            <Icon name={item.icon} />
            <div>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          </ScrollRevealItem>
        ))}
      </ScrollReveal>
    </section>
  );
}
