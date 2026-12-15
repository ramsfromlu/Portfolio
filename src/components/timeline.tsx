"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion, useScroll, useSpring } from "framer-motion";
import { article as MotionArticle, span as MotionSpan } from "framer-motion/m";
import { motionTokens } from "@/lib/motion";

type TimelineEntry = {
  title: string;
  organization: string;
  location: string;
  period: string;
  detail?: string;
};

export function Timeline({ items }: { items: TimelineEntry[] }) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion() ?? false;
  const isLargeViewport = useLargeViewport();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 45%"],
  });
  const lineProgress = useSpring(scrollYProgress, motionTokens.spring);

  return (
    <div ref={timelineRef} className="relative space-y-6">
      <span aria-hidden="true" className="absolute bottom-2 left-[5px] top-2 w-px bg-line" />
      <MotionSpan
        aria-hidden="true"
        className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-accent"
        style={{ scaleY: reduceMotion ? 1 : lineProgress }}
      />
      {items.map((item, index) => (
        <MotionArticle
          key={`${item.title}-${item.period}`}
          initial={reduceMotion ? false : {
            opacity: motionTokens.opacity.start,
            y: motionTokens.distance.enter,
            x: isLargeViewport ? (index % 2 === 0 ? -10 : 10) : 0,
          }}
          whileInView={{ opacity: 1, y: 0, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduceMotion ? 0 : motionTokens.duration.standard, ease: motionTokens.easing.standard }}
          className="relative grid grid-cols-[auto_1fr] gap-4"
        >
          <span className="mt-2 size-3 rounded-full bg-accent" />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">{item.period}</p>
            <h3 className="mt-2 font-serif text-xl">{item.title}</h3>
            <p className="mt-1 text-sm text-muted">{item.organization} · {item.location}</p>
            {item.detail && <p className="mt-2 text-sm leading-6">{item.detail}</p>}
          </div>
        </MotionArticle>
      ))}
    </div>
  );
}

function useLargeViewport() {
  const [isLarge, setIsLarge] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsLarge(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return isLarge;
}
