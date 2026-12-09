import { useEffect, useRef } from "react";
import autoAnimate from "@formkit/auto-animate";
import { motionTiming } from "./settings";

export function useAnimatedList<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let controller: ReturnType<typeof autoAnimate> | undefined;
    const sync = () => {
      controller?.destroy?.();
      controller = undefined;
      if (!preference.matches) {
        controller = autoAnimate(element, {
          duration: motionTiming.layout * 1000,
          easing: "ease-out",
        });
      }
    };

    sync();
    preference.addEventListener("change", sync);
    return () => {
      preference.removeEventListener("change", sync);
      controller?.destroy?.();
    };
  }, []);

  return ref;
}
