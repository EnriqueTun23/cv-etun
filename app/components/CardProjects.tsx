export type CardProjectsProps = {
  img: string;
  title: string;
  description: string;
  skills: string[];
  platform: "Web" | "Mobile";
};

export const CardProjects = ({
  img,
  title,
  description,
  skills,
  platform,
}: CardProjectsProps) => {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white/90 shadow-[0_18px_35px_rgba(15,23,42,0.1)] transition duration-200 hover:-translate-y-1 hover:border-cyan-500/35 hover:shadow-[0_22px_45px_rgba(14,165,233,0.14)] dark:border-white/10 dark:bg-[#061524]/80 dark:shadow-[0_18px_35px_rgba(0,0,0,0.18)] dark:hover:border-cyan-400/35">
      <div className="relative m-2 mb-0 overflow-hidden rounded-md bg-slate-100 dark:bg-slate-950">
        <img
          src={img}
          alt={title}
          className="aspect-[16/9] w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <span className="absolute right-3 top-3 rounded-md bg-violet-500/70 px-3 py-1.5 text-sm font-extrabold leading-none text-white shadow-[0_0_18px_rgba(168,85,247,0.3)] backdrop-blur">
          {platform}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-xl font-extrabold tracking-normal text-slate-950 dark:text-white sm:text-2xl">
          {title}
        </h3>

        <p className="mt-3 flex-1 text-sm font-medium leading-6 text-slate-600 dark:text-slate-300 sm:text-base">
          {description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded bg-slate-100 px-3 py-2 text-xs font-bold leading-none text-slate-700 dark:bg-slate-800/90 dark:text-slate-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};
