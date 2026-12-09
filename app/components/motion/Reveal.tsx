import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { motionTiming } from "./settings";
import { useMotionPreference } from "./useMotionPreference";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useMotionPreference();
  const [mounted, setMounted] = useState(false);
  const [focused, setFocused] = useState(false);
  // Initial visibility keeps server-rendered content readable before hydration.
  const inView = useInView(ref, { amount: "some" });
  const visible = !mounted || reduced || inView || focused;
  useEffect(() => setMounted(true), []);

  return (
    <motion.div
      ref={ref}
      className={`scroll-reveal ${className}`}
      initial={false}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{
        duration: reduced || focused
          ? 0
          : visible ? motionTiming.reveal : motionTiming.exit,
        delay: visible && !reduced && !focused ? delay : 0,
        ease: motionTiming.ease,
      }}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      {children}
    </motion.div>
  );
}
