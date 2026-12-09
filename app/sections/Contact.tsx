import { Destination, Icon, Reveal } from "~/components/PortfolioUI";
import { destinations } from "~/data/portfolio";
import { motion } from "motion/react";
import { useMotionPreference } from "~/components/motion/useMotionPreference";
export function Contact() {
  const reduced = useMotionPreference();
  return (
    <section id="contacto" className="contact section-space">
      <Reveal className="contact-banner glass-panel">
        <Icon name="code" className="contact-code" />
        <div>
          <h2>¿Tienes un proyecto en mente?</h2>
          <p>Hablemos y llevemos tu idea al siguiente nivel.</p>
        </div>
        <motion.div className="contact-action" whileHover={reduced ? undefined : { y: -6 }}>
          <Destination
            href={destinations.email}
            className="button button-contact"
            message="Contacto próximamente disponible."
          >
            <Icon name="mail" /> Contáctame
          </Destination>
        </motion.div>
      </Reveal>
    </section>
  );
}
