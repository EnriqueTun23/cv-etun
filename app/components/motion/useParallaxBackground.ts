import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function useParallaxBackground() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const match = gsap.matchMedia();
      match.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          desktop: "(min-width: 768px)",
        },
        (context) => {
          if (!context.conditions?.motion || !root.current) return;
          const distance = context.conditions.desktop ? 64 : 24;

          gsap.utils
            .toArray<HTMLElement>(".parallax-scene", root.current)
            .forEach((scene) => {
              // One timeline per scene; no React updates during scrolling.
              const timeline = gsap.timeline({
                scrollTrigger: {
                  trigger: scene,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8,
                  invalidateOnRefresh: true,
                },
              });
              scene.querySelectorAll<HTMLElement>("[data-depth]").forEach((layer) => {
                const offset = distance * Number(layer.dataset.depth);
                timeline.fromTo(
                  layer,
                  { y: -offset },
                  { y: offset, duration: 1, ease: "none" },
                  0,
                );
              });
            });

          // Refresh after layout settles, not on every frame of a list animation.
          let refreshTimer = 0;
          const observer = new ResizeObserver(() => {
            window.clearTimeout(refreshTimer);
            refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
          });
          if (root.current.parentElement) {
            observer.observe(root.current.parentElement);
          }
          return () => {
            window.clearTimeout(refreshTimer);
            observer.disconnect();
          };
        },
      );
      return () => match.revert();
    },
    { scope: root },
  );

  return root;
}
