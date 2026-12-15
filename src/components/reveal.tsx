"use client";

import { useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { div as MotionDiv } from "framer-motion/m";
import { fadeUpVariants } from "@/lib/motion";

type MotionContainerProps = {
  children: ReactNode;
  className?: string;
};

export function Reveal({
  children,
  className,
}: MotionContainerProps) {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <MotionDiv
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
      variants={fadeUpVariants}
      className={className}
    >
      {children}
    </MotionDiv>
  );
}

export function Stagger({
  children,
  className,
}: MotionContainerProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const [isVisible, setIsVisible] = useState(false);

  return (
    <MotionDiv
      onViewportEnter={() => setIsVisible(true)}
      viewport={{ once: true, amount: 0.12 }}
      data-stagger-visible={isVisible || reduceMotion}
      className={`stagger-container ${className ?? ""}`}
    >
      {children}
    </MotionDiv>
  );
}
