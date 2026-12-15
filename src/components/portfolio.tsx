"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AnimatePresence,
  m,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  Award,
  Download,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { profile } from "../../content/profile";
import { skillGroups } from "../../content/skills";
import { projects, type Project, type ProjectCategory } from "../../content/projects";
import { education, experience } from "../../content/education";
import { certifications } from "../../content/certifications";
import { ContactSection } from "@/components/contact-section";
import { Reveal, Stagger, StaggerItem } from "@/components/reveal";
import { SiteHeader } from "@/components/site-header";
import { fadeUpVariants, heroStaggerVariants, motionTokens } from "@/lib/motion";

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <Reveal className="mb-10">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">{title}</h2>
    </Reveal>
  );
}

export function Portfolio() {
  const [filter, setFilter] = useState<ProjectCategory | "All">("All");
  const reduceMotion = useReducedMotion() ?? false;

  const visibleProjects =
    filter === "All" ? projects : projects.filter((project) => project.categories.includes(filter));

  return (
    <>
      <SiteHeader />

      <main id="main">
        <section className="container-shell grid min-h-[calc(100svh-5rem)] items-center gap-10 py-16 lg:grid-cols-[1.25fr_.75fr]">
          <m.div
            variants={heroStaggerVariants}
            initial="hidden"
            animate="visible"
          >
            <m.p
              variants={fadeUpVariants}
              className="mb-5 inline-flex rounded-full border border-line px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-accent"
            >
              Open to junior developer roles
            </m.p>
            <m.h1
              variants={fadeUpVariants}
              className="max-w-4xl font-serif text-[clamp(2.75rem,6vw,4.5rem)] leading-[0.98]"
            >
              {profile.name}
            </m.h1>
            <m.p variants={fadeUpVariants} className="mt-7 max-w-2xl text-xl leading-relaxed text-muted">
              {profile.intro}
            </m.p>
            <m.p variants={fadeUpVariants} className="mt-4 text-sm font-bold uppercase tracking-[0.16em]">
              {profile.title}
            </m.p>
            <m.div variants={fadeUpVariants} className="mt-8 flex flex-wrap gap-3">
              <a className="motion-hover-lift group inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-bold text-white transition-colors hover:bg-accentStrong" href="#projects">
                View projects <ArrowRight size={17} className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
              <a className="motion-hover-lift inline-flex min-h-12 items-center gap-2 rounded-full border border-line px-6 text-sm font-bold" href={profile.resume} download>
                <Download size={17} /> Download resume
              </a>
              <a className="inline-flex min-h-12 items-center rounded-full px-4 text-sm font-bold" href="#contact">Contact me</a>
            </m.div>
            <m.div variants={fadeUpVariants} className="mt-8 flex gap-3">
              <a className="grid size-11 place-items-center rounded-full border border-line" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github size={18} />
              </a>
              {profile.linkedin && (
                <a className="grid size-11 place-items-center rounded-full border border-line" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin size={18} />
                </a>
              )}
              <a className="grid size-11 place-items-center rounded-full border border-line" href={`mailto:${profile.email}`} aria-label="Email">
                <Mail size={18} />
              </a>
            </m.div>
          </m.div>
          <m.div
            initial={{ opacity: motionTokens.opacity.start }}
            animate={{ opacity: 1 }}
            transition={{ delay: motionTokens.duration.micro, duration: motionTokens.duration.standard }}
            className="mx-auto aspect-[4/5] w-full max-w-md rounded-[2rem] border border-line bg-surface p-5"
          >
            {profile.photo ? (
              <div className="relative h-full overflow-hidden rounded-[1.4rem]">
                <Image
                  src={profile.photo}
                  alt={`${profile.name} profile photo`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  preload
                />
              </div>
            ) : (
              <div className="grid h-full place-items-center rounded-[1.4rem] border border-dashed border-line text-center">
                <div className="px-8">
                  <p className="font-serif text-7xl text-accent">RM</p>
                  <p className="mt-4 text-sm uppercase tracking-[0.18em] text-muted">Profile photo coming soon</p>
                </div>
              </div>
            )}
          </m.div>
        </section>

        <section id="about" className="section-space border-y border-line bg-surface">
          <div className="container-shell grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
            <SectionHeading eyebrow="About" title="A practical builder in progress." />
            <Stagger className="max-w-2xl">
              <StaggerItem index={0}>
                <p className="text-lg leading-8 text-muted">I am a BSIT student specializing in Business Analytics at Laguna University. I enjoy turning practical problems into usable web and mobile applications.</p>
              </StaggerItem>
              <StaggerItem index={1}>
                <p className="mt-5 text-lg leading-8 text-muted">{profile.careerGoal}</p>
              </StaggerItem>
              <StaggerItem index={2} className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="border-l-2 border-accent pl-5">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Strengths</p>
                  <p className="mt-2 leading-7">Self-directed learning, troubleshooting, problem-solving, and hands-on assembly.</p>
                </div>
                <div className="border-l-2 border-accent pl-5">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Interests</p>
                  <p className="mt-2 leading-7">Web and mobile apps, business analytics, dashboards, cybersecurity, and Arduino projects.</p>
                </div>
              </StaggerItem>
            </Stagger>
          </div>
        </section>

        <section id="skills" className="section-space">
          <div className="container-shell">
            <SectionHeading eyebrow="Skills" title="Tools I use and areas I’m growing." />
            <Stagger className="grid min-w-0 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2">
              {skillGroups.map((group) => (
                <StaggerItem key={group.area} index={skillGroups.indexOf(group)} className="min-w-0 bg-surface p-5 transition-shadow sm:p-8">
                  <h3 className="font-serif text-2xl">{group.area}</h3>
                  <div className="mt-6 space-y-4">
                    {group.skills.map((skill) => (
                      <div key={skill.name} className="flex min-w-0 items-center justify-between gap-2 border-b border-line pb-4 last:border-0">
                        <span className="min-w-0 break-words font-semibold">{skill.name}</span>
                        <span className="max-w-[46%] shrink-0 break-words text-right text-sm text-muted">{skill.level}</span>
                      </div>
                    ))}
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>

        <section id="projects" className="section-space border-y border-line bg-surface">
          <div className="container-shell">
            <SectionHeading eyebrow="Projects" title="Selected work and case studies." />
            <div className="mb-8 flex flex-wrap gap-2" aria-label="Project filters">
              {(["All", "Full-stack", "Web", "Mobile"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`relative inline-flex min-h-11 items-center rounded-full border px-5 text-sm font-bold transition-colors duration-200 ${
                    filter === item ? "border-accent text-white" : "border-line"
                  }`}
                  onClick={() => setFilter(item)}
                  aria-pressed={filter === item}
                >
                  {filter === item && (
                    <m.span
                      layoutId="project-filter-indicator"
                      className="absolute inset-0 rounded-full bg-accent"
                      transition={motionTokens.spring}
                    />
                  )}
                  <span className="relative z-10">{item}</span>
                </button>
              ))}
            </div>
            <div className="grid gap-6">
              <AnimatePresence mode="popLayout" initial={false}>
                {visibleProjects.map((project: Project) => (
                <m.article
                  key={project.slug}
                  layout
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
                      {project.stack.map((item) => <span key={item} className="rounded-full border border-line px-3 py-1 text-xs">{item}</span>)}
                    </div>
                    <Link className="mt-7 inline-flex min-h-11 items-center gap-2 font-bold text-accent" href={`/projects/${project.slug}`}>
                      Read case study <ArrowRight size={17} />
                    </Link>
                  </div>
                </m.article>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>

        <section id="education" className="section-space">
          <div className="container-shell grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading eyebrow="Education" title="Academic foundation." />
              <Timeline items={education} />
            </div>
            <div>
              <SectionHeading eyebrow="Experience" title="Where I’ve applied it." />
              <Timeline items={experience} />
              <Reveal className="mt-10">
                <h3 className="mb-5 flex items-center gap-2 font-serif text-2xl"><Award size={20} className="text-accent" /> Certifications and training</h3>
                <Stagger className="grid gap-3">
                  {certifications.map((item) => (
                    <StaggerItem key={item.title} index={certifications.indexOf(item)} className="rounded-2xl border border-line bg-surface p-4">
                      <p className="font-semibold">{item.title}</p>
                      <p className="mt-1 text-sm text-muted">{item.issuer} · {item.date} · {item.type}</p>
                    </StaggerItem>
                  ))}
                </Stagger>
              </Reveal>
            </div>
          </div>
        </section>

        <ContactSection />
      </main>
      <footer className="border-t border-line px-[env(safe-area-inset-left)] pb-[calc(2rem+env(safe-area-inset-bottom))] pt-8 pr-[env(safe-area-inset-right)]">
        <Reveal className="container-shell flex flex-col gap-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Ramil Bonifacio</p>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="font-semibold">GitHub ↗</a>
        </Reveal>
      </footer>
    </>
  );
}

function Timeline({ items }: { items: { title: string; organization: string; location: string; period: string; detail?: string }[] }) {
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
      <m.span
        aria-hidden="true"
        className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-accent"
        style={{ scaleY: reduceMotion ? 1 : lineProgress }}
      />
      {items.map((item, index) => (
        <m.article
          key={`${item.title}-${item.period}`}
          initial={reduceMotion ? false : {
            opacity: motionTokens.opacity.start,
            y: motionTokens.distance.enter,
            x: isLargeViewport ? (index % 2 === 0 ? -10 : 10) : 0,
          }}
          whileInView={{ opacity: 1, y: 0, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: motionTokens.duration.standard, ease: motionTokens.easing.standard }}
          className="relative grid grid-cols-[auto_1fr] gap-4"
        >
          <span className="mt-2 size-3 rounded-full bg-accent" />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">{item.period}</p>
            <h3 className="mt-2 font-serif text-xl">{item.title}</h3>
            <p className="mt-1 text-sm text-muted">{item.organization} · {item.location}</p>
            {item.detail && <p className="mt-2 text-sm leading-6">{item.detail}</p>}
          </div>
        </m.article>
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

