import useEmblaCarousel from "embla-carousel-react";
import { CardProjects } from "~/components";

export const Projects = () => {
  const [emblaRef] = useEmblaCarousel();
  return (
    <div className="embla">
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container">
          <div className="embla__slide">
            <CardProjects title="Slice Slide 1" img="" description="lorems asdasdadadadadasdasda" skills={['Next.js, Typescrip']} />
          </div>
          <div className="embla__slide">
            <CardProjects title="Slice 2" img="" description="lorems asdasdadadadadasdasda" skills={['Next.js, Typescrip']} />
          </div>
          <div className="embla__slide">
            <CardProjects title="Slice 3" img="" description="lorems asdasdadadadadasdasda" skills={['Next.js, Typescrip']} />
          </div>
          <div className="embla__slide">
            <CardProjects title="Slice 4" img="" description="lorems asdasdadadadadasdasda" skills={['Next.js, Typescrip']} />
          </div>
        </div>
      </div>

      <button className="embla__prev">Scroll to prev</button>
      <button className="embla__next">Scroll to next</button>
    </div>
  );
};
