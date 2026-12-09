import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import { useMotionPreference } from "~/components/motion/useMotionPreference";
import useEmblaCarousel from "embla-carousel-react";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import { CardProjects } from "~/components/CardProjects";
import { staggerDelay } from "~/components/motion/settings";
import { Icon, Reveal, SectionHeading } from "~/components/PortfolioUI";
import { destinations, projects } from "~/data/portfolio";

export function Projects() {
  const reduced = useMotionPreference();
  const [emblaRef, api] = useEmblaCarousel({
    align: "start",
    slidesToScroll: "auto",
    duration: reduced ? 0 : 25,
  }, [WheelGesturesPlugin({ forceWheelAxis: "x" })]);
  const [snap, setSnap] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const sync = useCallback(() => {
    if (!api) return;
    setSnap(api.selectedScrollSnap());
    setSnaps(api.scrollSnapList());
    setCanPrev(api.canScrollPrev());
    setCanNext(api.canScrollNext());
  }, [api]);
  useEffect(() => {
    if (!api) return;
    sync();
    api.on("select", sync).on("reInit", sync);
    return () => {
      api.off("select", sync).off("reInit", sync);
    };
  }, [api, sync]);
  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
      opener.current?.focus({ preventScroll: true });
    };
  }, [open]);
  return (
    <section id="proyectos" className="projects section-space">
      <Reveal className="projects-heading">
        <SectionHeading
          icon="code"
          title="Proyectos destacados"
          description="Una selección de proyectos que reflejan mi experiencia y enfoque en la calidad."
        />
        <button
          ref={opener}
          className="button button-small button-outline"
          type="button"
          onClick={() => setOpen(true)}
        >
          Ver todos los proyectos <Icon name="arrow" />
        </button>
      </Reveal>
      <div className="project-carousel">
        <div className="embla__viewport" ref={emblaRef}>
          <div className="embla__container">
            {projects.map((project, index) => (
              <Reveal
                className="embla__slide"
                key={project.title}
                delay={staggerDelay(index)}
              >
                <CardProjects
                  {...project}
                  href={destinations.projects[project.title]}
                />
              </Reveal>
            ))}
          </div>
        </div>
        <button
          className="carousel-arrow previous"
          type="button"
          aria-label="Proyectos anteriores"
          disabled={!canPrev}
          onClick={() => api?.scrollPrev()}
        >
          <Icon name="left" />
        </button>
        <button
          className="carousel-arrow next"
          type="button"
          aria-label="Proyectos siguientes"
          disabled={!canNext}
          onClick={() => api?.scrollNext()}
        >
          <Icon name="right" />
        </button>
        <div className="carousel-dots">
          {snaps.map((_, index) => (
            <button
              type="button"
              key={index}
              className={index === snap ? "selected" : ""}
              aria-label={`Ir al grupo de proyectos ${index + 1}`}
              aria-current={index === snap ? "true" : undefined}
              onClick={() => api?.scrollTo(index)}
            />
          ))}
        </div>
      </div>
      {open &&
        createPortal(
          <dialog
            ref={dialog}
            className="projects-dialog"
            aria-labelledby="all-projects-title"
            onCancel={() => setOpen(false)}
            onClose={() => setOpen(false)}
            onClick={(event) => {
              if (event.target === dialog.current) {
                const bounds = dialog.current.getBoundingClientRect();
                if (
                  event.clientX < bounds.left ||
                  event.clientX > bounds.right ||
                  event.clientY < bounds.top ||
                  event.clientY > bounds.bottom
                )
                  setOpen(false);
              }
            }}
          >
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduced ? 0 : 0.25 }}
            >
              <div className="dialog-heading">
                <h2 id="all-projects-title">Todos los proyectos</h2>
                <button
                  type="button"
                  className="icon-button"
                  aria-label="Cerrar proyectos"
                  onClick={() => setOpen(false)}
                  autoFocus
                >
                  <Icon name="close" />
                </button>
              </div>
              <div className="all-projects-grid">
                {projects.map((project, index) => (
                  <Reveal key={project.title} delay={staggerDelay(index)}>
                    <CardProjects
                      {...project}
                      href={destinations.projects[project.title]}
                    />
                  </Reveal>
                ))}
              </div>
            </motion.div>
          </dialog>,
          document.body,
        )}
    </section>
  );
}
