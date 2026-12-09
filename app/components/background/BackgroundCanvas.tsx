import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const scenes = [
  { id: "inicio", cyan: [2, -4, 0.62], violet: [-3, 1, 0.52], wave: [0, 0, 0.42] },
  { id: "sobre-mi", cyan: [-12, 8, 0.4], violet: [10, -6, 0.45], wave: [-4, -5, 0.36] },
  { id: "proyectos", cyan: [-30, 14, 0.34], violet: [26, -12, 0.48], wave: [8, -10, 0.46] },
  { id: "experiencia", cyan: [14, -14, 0.32], violet: [-22, 12, 0.36], wave: [-8, 8, 0.28] },
  { id: "formacion", cyan: [-14, 16, 0.37], violet: [18, -10, 0.4], wave: [7, 4, 0.35] },
  { id: "contacto", cyan: [18, -2, 0.56], violet: [-16, 2, 0.56], wave: [0, -8, 0.52] },
] as const;

export function BackgroundCanvas() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const element = root.current;
    if (!element) return;
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const cyan = element.querySelector<HTMLElement>(".background-orb-cyan");
      const violet = element.querySelector<HTMLElement>(".background-orb-violet");
      const wave = element.querySelector<HTMLElement>(".background-wave");
      const pointer = element.querySelector<HTMLElement>(".background-pointer");
      if (!cyan || !violet || !wave || !pointer) return;

      scenes.forEach((scene, index) => {
        const section = scene.id === "formacion"
          ? document.querySelector<HTMLElement>(".education-skills")
          : document.getElementById(scene.id);
        if (!section) return;
        const previous = scenes[Math.max(0, index - 1)];
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top center",
            end: "bottom center",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        timeline.fromTo(cyan,
          { xPercent: previous.cyan[0], yPercent: previous.cyan[1], opacity: previous.cyan[2] },
          { xPercent: scene.cyan[0], yPercent: scene.cyan[1], opacity: scene.cyan[2], ease: "none" }, 0);
        timeline.fromTo(violet,
          { xPercent: previous.violet[0], yPercent: previous.violet[1], opacity: previous.violet[2] },
          { xPercent: scene.violet[0], yPercent: scene.violet[1], opacity: scene.violet[2], ease: "none" }, 0);
        timeline.fromTo(wave,
          { xPercent: previous.wave[0], yPercent: previous.wave[1], opacity: previous.wave[2], rotation: index * -3 },
          { xPercent: scene.wave[0], yPercent: scene.wave[1], opacity: scene.wave[2], rotation: (index + 1) * -3, ease: "none" }, 0);
      });

      const desktop = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 768px)");
      if (!desktop.matches) return;
      const x = gsap.quickTo(pointer, "x", { duration: 0.7, ease: "power2.out" });
      const y = gsap.quickTo(pointer, "y", { duration: 0.7, ease: "power2.out" });
      const onMove = (event: PointerEvent) => {
        x(event.clientX);
        y(event.clientY);
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      return () => window.removeEventListener("pointermove", onMove);
    });

    return () => media.revert();
  }, { scope: root });

  return (
    <div ref={root} className="background-canvas fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
      <div className="background-grid" />
      <div className="background-orb background-orb-cyan blur-3xl" />
      <div className="background-orb background-orb-violet blur-3xl" />
      <svg className="background-wave" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="background-wave-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#00d8fa" stopOpacity=".42" />
            <stop offset=".52" stopColor="#8a68ff" stopOpacity=".3" />
            <stop offset="1" stopColor="#00d8fa" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M-120 640C170 350 370 760 700 420S1130 150 1560 360" />
        <path d="M-160 710C170 420 440 850 770 510S1200 240 1600 440" />
        <path d="M-200 770C180 500 460 920 810 590S1230 350 1640 510" />
      </svg>
      <div className="background-pointer" />
    </div>
  );
}
