import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import background5 from "~/assets/background/background5.png";
import background2 from "~/assets/background/background2.jpg";
import background3 from "~/assets/background/background3.jpg";

export function ParallaxBackground() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const match = gsap.matchMedia();
      match.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          desktop: "(min-width: 768px)",
        },
        (context) => {
          if (!context.conditions?.motion) return;
          const distance = context.conditions.desktop ? 90 : 32;
          gsap.utils
            .toArray<HTMLElement>(".parallax-scene", root.current!)
            .forEach((scene) => {
              scene
                .querySelectorAll<HTMLElement>("[data-depth]")
                .forEach((layer) => {
                  const offset = distance * Number(layer.dataset.depth);
                  gsap.fromTo(
                    layer,
                    { y: -offset },
                    {
                      y: offset,
                      ease: "none",
                      scrollTrigger: {
                        trigger: scene,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: 1,
                        invalidateOnRefresh: true,
                      },
                    },
                  );
                });
            });
        },
      );
      const observer = new ResizeObserver(() => ScrollTrigger.refresh());
      if (root.current?.parentElement)
        observer.observe(root.current.parentElement);
      return () => {
        observer.disconnect();
        match.revert();
      };
    },
    { scope: root },
  );
  return (
    <div ref={root} className="parallax-background" aria-hidden="true">
      {[background5, background2, background3, background5].map(
        (src, index) => (
          <div key={index} className={`parallax-scene scene-${index}`}>
            <div
              className="scene-image"
              data-depth="0.7"
              style={{ backgroundImage: `url(${src})` }}
            />
            <div className="scene-glow" data-depth="1.3" />
            <div className="scene-dots" data-depth="1.8" />
            <span className="scene-symbol" data-depth="2">
              {index % 2 ? "</>" : "{ }"}
            </span>
          </div>
        ),
      )}
    </div>
  );
}
