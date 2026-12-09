import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import { useMotionPreference } from "./motion/useMotionPreference";

type TransitionKind = "portal" | "code" | "path" | "layers" | "pulse";

/** A short, scroll-linked interlude between two portfolio sections. */
export function SectionTransition({ kind }: { kind: TransitionKind }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMotionPreference();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.38, 0.62, 1],
    [0.48, 1, 1, 0.48],
  );
  const pathPosition = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const fromLeft = useTransform(scrollYProgress, [0, 1], [-38, 38]);
  const fromRight = useTransform(scrollYProgress, [0, 1], [38, -38]);
  const rise = useTransform(scrollYProgress, [0, 1], [15, -15]);
  const turn = useTransform(scrollYProgress, [0, 1], [-24, 24]);
  const reveal = useTransform(scrollYProgress, [0, 0.48, 1], [0.28, 1, 0.28]);
  const still = reduced ? undefined : { opacity };

  return (
    <div
      ref={ref}
      className={`section-transition transition-${kind}`}
      aria-hidden="true"
    >
      <motion.div className="transition-art" style={still}>
        {kind === "portal" && (
          <>
            <motion.span
              className="portal-ring portal-ring-outer"
              style={reduced ? undefined : { rotate: turn, scale: reveal }}
            />
            <motion.span
              className="portal-ring portal-ring-inner"
              style={reduced ? undefined : { rotate: turn }}
            />
            <motion.span
              className="portal-ray portal-ray-left"
              style={reduced ? undefined : { x: fromLeft }}
            />
            <motion.span
              className="portal-ray portal-ray-right"
              style={reduced ? undefined : { x: fromRight }}
            />
            <span className="portal-center" />
          </>
        )}

        {kind === "code" && (
          <>
            <motion.span
              className="code-fragment code-fragment-left"
              style={reduced ? undefined : { x: fromLeft }}
            >
              &lt;/
            </motion.span>
            <span className="code-line code-line-first" />
            <motion.span
              className="code-caret"
              style={reduced ? undefined : { x: fromRight, opacity: reveal }}
            />
            <span className="code-line code-line-second" />
            <motion.span
              className="code-fragment code-fragment-right"
              style={reduced ? undefined : { x: fromRight }}
            >
              &gt;
            </motion.span>
          </>
        )}

        {kind === "path" && (
          <>
            <span className="path-line" />
            <span className="path-node path-node-start" />
            <motion.span
              className="path-traveler-track"
              style={reduced ? undefined : { x: pathPosition }}
            >
              <span className="path-traveler" />
            </motion.span>
            <span className="path-node path-node-middle" />
            <span className="path-node path-node-end" />
          </>
        )}

        {kind === "layers" && (
          <>
            <motion.span
              className="stack-layer stack-layer-back"
              style={reduced ? undefined : { x: fromLeft, y: rise }}
            />
            <motion.span
              className="stack-layer stack-layer-middle"
              style={reduced ? undefined : { x: fromRight }}
            />
            <motion.span
              className="stack-layer stack-layer-front"
              style={reduced ? undefined : { x: fromLeft, y: rise }}
            />
          </>
        )}

        {kind === "pulse" && (
          <>
            <motion.span
              className="pulse-beam pulse-beam-left"
              style={reduced ? undefined : { x: fromLeft, scaleX: reveal }}
            />
            <motion.span
              className="pulse-beam pulse-beam-right"
              style={reduced ? undefined : { x: fromRight, scaleX: reveal }}
            />
            <motion.span
              className="pulse-core"
              style={reduced ? undefined : { rotate: turn, scale: reveal }}
            />
            <span className="pulse-spark pulse-spark-a" />
            <span className="pulse-spark pulse-spark-b" />
          </>
        )}
      </motion.div>
    </div>
  );
}
