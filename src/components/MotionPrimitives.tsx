"use client";

import { useRef, type ReactNode } from "react";
import { MotionConfig, motion, useInView } from "motion/react";

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface FocusCardProps {
  children: ReactNode;
  id?: string;
  className?: string;
}

export function FocusCard({ children, id, className }: FocusCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <div
      ref={ref}
      id={id}
      tabIndex={0}
      data-active={isInView ? "true" : "false"}
      className={className}
    >
      {children}
    </div>
  );
}
