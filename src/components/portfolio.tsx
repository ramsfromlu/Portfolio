"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";
import { m } from "framer-motion";
import {
  ArrowRight,
  Award,
  Contrast,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
} from "lucide-react";
import { profile } from "../../content/profile";
import { skillGroups } from "../../content/skills";
import { projects, type Project, type ProjectCategory } from "../../content/projects";
import { education, experience } from "../../content/education";
import { certifications } from "../../content/certifications";
import { ContactSection } from "@/components/contact-section";
import { motionTokens } from "@/lib/motion";

const navItems = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Education", "education"],
  ["Contact", "contact"],
] as const;

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-accent">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">{title}</h2>
    </div>
  );
}

function ThemeButton() {
  const { theme, setTheme } = useTheme();
  return (
    <button
      type="button"
      className="grid size-11 place-items-center rounded-full border border-line"
      aria-label="Toggle color theme"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      <Contrast size={18} aria-hidden="true" />
    </button>
  );
}

export function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("about");
  const [filter, setFilter] = useState<ProjectCategory | "All">("All");

  useEffect(() => {
    const sections = navItems.map(([, id]) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-35% 0px -55%", threshold: 0 },
    );
    sections.forEach((section) => section && observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const visibleProjects =
    filter === "All" ? projects : projects.filter((project) => project.categories.includes(filter));

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:z-50 focus:top-4 focus:bg-surface focus:p-3">
        Skip to main content
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-background/95 backdrop-blur">
        <nav className="container-shell flex h-20 items-center justify-between" aria-label="Primary navigation">
          <a href="#main" className="font-serif text-xl font-bold">{profile.name}</a>
          <div className="hidden items-center gap-7 md:flex">
            {navItems.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className={`text-sm font-semibold ${active === id ? "text-accent" : "text-muted"}`}
              >
                {label}
              </a>
            ))}
            <ThemeButton />
          </div>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
        {menuOpen && (
          <div id="mobile-menu" className="border-t border-line bg-surface px-4 py-5 md:hidden">
            <div className="container-shell flex flex-col">
              {navItems.map(([label, id]) => (
                <a key={id} href={`#${id}`} className="min-h-11 py-3 text-sm font-semibold" onClick={() => setMenuOpen(false)}>
                  {label}
                </a>
              ))}
              <div className="mt-3"><ThemeButton /></div>
            </div>
          </div>
        )}
      </header>

      <main id="main">
        <section className="container-shell grid min-h-[calc(100svh-5rem)] items-center gap-10 py-16 lg:grid-cols-[1.25fr_.75fr]">
          <m.div
            initial={{ opacity: motionTokens.opacity.start, y: motionTokens.distance.enter }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: motionTokens.duration.standard, ease: motionTokens.easing.standard }}
          >
            <p className="mb-5 inline-flex rounded-full border border-line px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
              Open to junior developer roles
            </p>
            <h1 className="max-w-4xl font-serif text-5xl leading-[0.98] sm:text-7xl">
              {profile.name}
            </h1>
            <p className="mt-7 max-w-2xl text-xl leading-relaxed text-muted">{profile.intro}</p>
            <p className="mt-4 text-sm font-bold uppercase tracking-[0.16em]">{profile.title}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-bold text-white transition-colors hover:bg-accentStrong" href="#projects">
                View projects <ArrowRight size={17} />
              </a>
              <a className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line px-6 text-sm font-bold" href={profile.resume} download>
                <Download size={17} /> Download resume
              </a>
              <a className="inline-flex min-h-12 items-center rounded-full px-4 text-sm font-bold" href="#contact">Contact me</a>
            </div>
            <div className="mt-8 flex gap-3">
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
            </div>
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
            <div className="max-w-2xl">
              <p className="text-lg leading-8 text-muted">I am a BSIT student specializing in Business Analytics at Laguna University. I enjoy turning practical problems into usable web and mobile applications.</p>
              <p className="mt-5 text-lg leading-8 text-muted">{profile.careerGoal}</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="border-l-2 border-accent pl-5">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Strengths</p>
                  <p className="mt-2 leading-7">Self-directed learning, troubleshooting, problem-solving, and hands-on assembly.</p>
                </div>
                <div className="border-l-2 border-accent pl-5">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">Interests</p>
                  <p className="mt-2 leading-7">Web and mobile apps, business analytics, dashboards, cybersecurity, and Arduino projects.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section-space">
          <div className="container-shell">
            <SectionHeading eyebrow="Skills" title="Tools I use and areas I’m growing." />
            <div className="grid min-w-0 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2">
              {skillGroups.map((group) => (
                <div key={group.area} className="min-w-0 bg-surface p-5 sm:p-8">
                  <h3 className="font-serif text-2xl">{group.area}</h3>
                  <div className="mt-6 space-y-4">
                    {group.skills.map((skill) => (
                      <div key={skill.name} className="flex min-w-0 items-center justify-between gap-2 border-b border-line pb-4 last:border-0">
                        <span className="min-w-0 break-words font-semibold">{skill.name}</span>
                        <span className="max-w-[46%] shrink-0 break-words text-right text-sm text-muted">{skill.level}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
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
                  className={`min-h-11 rounded-full border px-5 text-sm font-bold ${filter === item ? "border-accent bg-accent text-white" : "border-line"}`}
                  onClick={() => setFilter(item)}
                  aria-pressed={filter === item}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="grid gap-6">
              {visibleProjects.map((project: Project) => (
                <article key={project.slug} className="grid overflow-hidden rounded-3xl border border-line lg:grid-cols-[.7fr_1.3fr]">
                  <div className="relative min-h-64 border-b border-line bg-background lg:border-b-0 lg:border-r">
                    {project.logo ? (
                      <Image
                        src={project.logo.src}
                        alt={project.logo.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 35vw"
                        className="object-contain p-6"
                      />
                    ) : project.screenshots?.[0] ? (
                      <Image
                        src={project.screenshots[0].src}
                        alt={project.screenshots[0].alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 35vw"
                        className="object-cover"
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
                </article>
              ))}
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
              <div className="mt-10">
                <h3 className="mb-5 flex items-center gap-2 font-serif text-2xl"><Award size={20} className="text-accent" /> Certifications and training</h3>
                <div className="grid gap-3">
                  {certifications.map((item) => (
                    <div key={item.title} className="rounded-2xl border border-line bg-surface p-4">
                      <p className="font-semibold">{item.title}</p>
                      <p className="mt-1 text-sm text-muted">{item.issuer} · {item.date} · {item.type}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <ContactSection />
      </main>
      <footer className="border-t border-line px-[env(safe-area-inset-left)] pb-[calc(2rem+env(safe-area-inset-bottom))] pt-8 pr-[env(safe-area-inset-right)]">
        <div className="container-shell flex flex-col gap-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Ramil Bonifacio</p>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="font-semibold">GitHub ↗</a>
        </div>
      </footer>
    </>
  );
}

function Timeline({ items }: { items: { title: string; organization: string; location: string; period: string; detail?: string }[] }) {
  return (
    <div className="space-y-6">
      {items.map((item) => (
        <article key={`${item.title}-${item.period}`} className="grid grid-cols-[auto_1fr] gap-4">
          <span className="mt-2 size-3 rounded-full bg-accent" />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">{item.period}</p>
            <h3 className="mt-2 font-serif text-xl">{item.title}</h3>
            <p className="mt-1 text-sm text-muted">{item.organization} · {item.location}</p>
            {item.detail && <p className="mt-2 text-sm leading-6">{item.detail}</p>}
          </div>
        </article>
      ))}
    </div>
  );
}

