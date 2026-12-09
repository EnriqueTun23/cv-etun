import type { ReactNode } from "react";
import { motion } from "motion/react";
import { motionTiming } from "./settings";
import { useMotionPreference } from "./useMotionPreference";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: boolean;
};

export function ScrollReveal({ children, className = "", delay = 0, stagger = false }: ScrollRevealProps) {
  const reduced = useMotionPreference();

  return (
    <motion.div
      className={`scroll-reveal ${className}`}
      initial={reduced ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: false, amount: "some", margin: "-50px 0px -50px 0px" }}
      variants={{
        hidden: { opacity: reduced ? 1 : 0, y: reduced ? 0 : 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { staggerChildren: reduced || !stagger ? 0 : motionTiming.stagger },
        },
      }}
      transition={{
        duration: reduced ? 0 : motionTiming.reveal,
        delay: reduced ? 0 : delay,
        ease: motionTiming.ease,
      }}
    >
      {children}
    </motion.div>
  );
}

export function ScrollRevealItem({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useMotionPreference();
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: reduced ? 1 : 0, y: reduced ? 0 : 30 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: reduced ? 0 : motionTiming.reveal, ease: motionTiming.ease }}
    >
      {children}
    </motion.div>
  );
}
