import type { ReactNode } from "react";

export type JobExperienceCardProps = {
  logo: ReactNode;
  title: string;
  dates: string;
  description: string;
};

export const JobExperienceCard = ({
  logo,
  title,
  dates,
  description,
}: JobExperienceCardProps) => {
  return (
    <article className="relative flex h-full min-h-64 flex-col rounded-lg border border-slate-200 bg-white/90 p-6 shadow-[0_18px_35px_rgba(15,23,42,0.1)] transition duration-200 hover:-translate-y-1 hover:border-cyan-500/35 hover:shadow-[0_22px_45px_rgba(14,165,233,0.14)] dark:border-white/10 dark:bg-[#061524]/80 dark:shadow-[0_18px_35px_rgba(0,0,0,0.18)] dark:hover:border-cyan-400/35">
      <div className="mb-7 flex h-12 items-center">{logo}</div>

      <h3 className="text-lg font-extrabold leading-tight text-slate-950 dark:text-white">
        {title}
      </h3>

      <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400">{dates}</p>

      <p className="mt-5 text-sm font-medium leading-7 text-slate-600 dark:text-slate-300">
        {description}
      </p>
    </article>
  );
};
