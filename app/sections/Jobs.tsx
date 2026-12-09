import { JobExperienceCard } from "~/components/JobExperienceCard";
import { Reveal, SectionHeading } from "~/components/PortfolioUI";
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
      <div className="timeline">
        {jobs.slice(0, 3).map((job, index) => (
          <Reveal
            key={job.dates}
            className="timeline-item"
            delay={index * 0.08}
          >
            <JobExperienceCard {...job} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
