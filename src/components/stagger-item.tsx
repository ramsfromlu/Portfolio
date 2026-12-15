import type { ReactNode } from "react";
import { motionTokens } from "@/lib/motion";

export function StaggerItem({
  children,
  className,
  index = 0,
}: {
  children: ReactNode;
  className?: string;
  index?: number;
}) {
  const delay = Math.min(index, motionTokens.maxStaggeredItems - 1) * motionTokens.stagger * 1000;

  return (
    <div
      className={`stagger-item ${className ?? ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
