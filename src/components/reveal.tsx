"use client";

import type { ReactNode } from "react";
import { m, useReducedMotion } from "framer-motion";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from "@/lib/motion";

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
    <m.div
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
      variants={fadeUpVariants}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function Stagger({
  children,
  className,
}: MotionContainerProps) {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <m.div
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={staggerContainerVariants}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function StaggerItem({
  children,
  className,
  index = 0,
}: MotionContainerProps & { index?: number }) {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <m.div
      custom={index}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={staggerItemVariants}
      className={className}
    >
      {children}
    </m.div>
  );
}
