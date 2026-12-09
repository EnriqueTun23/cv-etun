import { Destination, Icon, Reveal } from "~/components/PortfolioUI";
import { destinations } from "~/data/portfolio";
export function Contact() {
  return (
    <section id="contacto" className="contact section-space">
      <Reveal className="contact-banner glass-panel">
        <Icon name="code" className="contact-code" />
        <div>
          <h2>¿Tienes un proyecto en mente?</h2>
          <p>Hablemos y llevemos tu idea al siguiente nivel.</p>
        </div>
        <Destination
          href={destinations.email}
          className="button button-contact"
          message="Contacto próximamente disponible."
        >
          <Icon name="mail" /> Contáctame
        </Destination>
      </Reveal>
    </section>
  );
}
