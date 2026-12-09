import type { ReactNode } from "react";
export type JobExperienceCardProps = {
  logo: ReactNode;
  title: string;
  dates: string;
  description: string;
};
export function JobExperienceCard({
  logo,
  title,
  dates,
  description,
}: JobExperienceCardProps) {
  return (
    <article className="job-row glass-panel hover-panel">
      <div className="job-logo">{logo}</div>
      <div className="job-role">
        <h3>{title}</h3>
        <p>{dates}</p>
      </div>
      <p className="job-description">{description}</p>
    </article>
  );
}
