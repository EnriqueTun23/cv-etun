import { JobExperienceCard } from "~/components/JobExperienceCard";
import { Reveal, SectionHeading } from "~/components/PortfolioUI";
import { ScrollReveal, ScrollRevealItem } from "~/components/motion/ScrollReveal";
import { jobs } from "~/data/portfolio";
export function Jobs() {
  return (
    <section id="experiencia" className="jobs section-space">
      <Reveal>
        <SectionHeading
          icon="briefcase"
          title="Experiencia laboral"
          description="Mi trayectoria profesional y los principales logros."
        />
      </Reveal>
      <ScrollReveal className="timeline" stagger>
        {jobs.slice(0, 3).map((job) => (
          <ScrollRevealItem
            key={job.dates}
            className="timeline-item"
          >
            <JobExperienceCard {...job} />
          </ScrollRevealItem>
        ))}
      </ScrollReveal>
    </section>
  );
}
