"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import { article as MotionArticle } from "framer-motion/m";
import { ArrowRight } from "lucide-react";
import { projects, type Project, type ProjectCategory } from "../../content/projects";
import { motionTokens } from "@/lib/motion";

export function ProjectsGallery() {
  const [filter, setFilter] = useState<ProjectCategory | "All">("All");
  const reduceMotion = useReducedMotion() ?? false;
  const visibleProjects =
    filter === "All" ? projects : projects.filter((project) => project.categories.includes(filter));

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" aria-label="Project filters">
        {(["All", "Full-stack", "Web", "Mobile"] as const).map((item) => (
          <button
            key={item}
            type="button"
            className={`relative inline-flex min-h-11 items-center rounded-full border px-5 text-sm font-bold transition-colors duration-200 ${
              filter === item ? "border-accent bg-accent text-white" : "border-line"
            }`}
            onClick={() => setFilter(item)}
            aria-pressed={filter === item}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="grid gap-6">
        <AnimatePresence initial={false}>
          {visibleProjects.map((project: Project) => (
            <MotionArticle
              key={project.slug}
              initial={reduceMotion ? false : { opacity: motionTokens.opacity.start, y: motionTokens.distance.enter }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: motionTokens.opacity.start, y: -8 }}
              transition={{
                duration: reduceMotion ? 0 : motionTokens.duration.standard,
                ease: motionTokens.easing.standard,
              }}
              className="motion-hover-lift group grid overflow-hidden rounded-3xl border border-line lg:grid-cols-[.7fr_1.3fr]"
            >
              <div className="group relative min-h-64 overflow-hidden border-b border-line bg-background lg:border-b-0 lg:border-r">
                {project.logo ? (
                  <Image
                    src={project.logo.src}
                    alt={project.logo.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="motion-image-zoom object-contain p-6"
                  />
                ) : project.screenshots?.[0] ? (
                  <Image
                    src={project.screenshots[0].src}
                    alt={project.screenshots[0].alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="motion-image-zoom object-cover"
                  />
                ) : (
                  <div className="grid min-h-64 place-items-center p-8">
                    <p className="text-center font-serif text-3xl text-muted">Screenshot coming soon</p>
                  </div>
                )}
              </div>
              <div className="p-7 sm:p-10">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-accent">{project.status}</span>
                  {project.categories.map((category) => (
                    <span key={category} className="text-xs uppercase tracking-[0.14em] text-muted">
                      {category}
                    </span>
                  ))}
                </div>
                <h3 className="mt-5 font-serif text-3xl">{project.name}</h3>
                <p className="mt-4 max-w-2xl leading-7 text-muted">{project.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span key={item} className="rounded-full border border-line px-3 py-1 text-xs">{item}</span>
                  ))}
                </div>
                <Link className="mt-7 inline-flex min-h-11 items-center gap-2 font-bold text-accent" href={`/projects/${project.slug}`}>
                  Read case study <ArrowRight size={17} />
                </Link>
              </div>
            </MotionArticle>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
