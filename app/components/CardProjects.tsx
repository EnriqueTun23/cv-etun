import { Destination, Icon, TechIcon } from "./PortfolioUI";
import { motion } from "motion/react";
import { useMotionPreference } from "./motion/useMotionPreference";

export type CardProjectsProps = {
  img: string;
  title: string;
  description: string;
  skills: string[];
  platform: "Web" | "Mobile";
  href?: string;
};
export function CardProjects({
  img,
  title,
  description,
  skills,
  platform,
  href,
}: CardProjectsProps) {
  const reduced = useMotionPreference();
  return (
    <motion.article className="project-card glass-panel" whileHover={reduced ? undefined : { y: -6 }} transition={{ duration: 0.25 }}>
      <div className="project-image">
        <img
          src={img}
          alt={`Vista previa de ${title}`}
          width="640"
          height="360"
          loading="lazy"
        />
        <span className="platform">{platform}</span>
      </div>
      <div className="project-copy">
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="project-bottom">
          <ul className="project-tech" aria-label="Tecnologías">
            {skills.slice(0, 3).map((skill) => (
              <li key={skill} title={skill}>
                <TechIcon name={skill} />
                <span className="sr-only">{skill}</span>
              </li>
            ))}
          </ul>
          <Destination
            href={href}
            className="project-link"
            label={`Abrir ${title}`}
            message={`Enlace de ${title} próximamente disponible.`}
          >
            <Icon name="external" />
          </Destination>
        </div>
      </div>
    </motion.article>
  );
}
