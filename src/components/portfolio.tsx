"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { profile } from "../../content/profile";
import { skillGroups } from "../../content/skills";
import { projects, type Project } from "../../content/projects";
import { education, experience } from "../../content/education";
import { certifications } from "../../content/certifications";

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
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

export function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("about");
  const [filter, setFilter] = useState("All");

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
    filter === "All" ? projects : projects.filter((project) => project.category === filter);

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
        <section className="container-shell grid min-h-[calc(100vh-80px)] items-center gap-10 py-16 lg:grid-cols-[1.25fr_.75fr]">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
            <p className="mb-5 inline-flex rounded-full border border-line px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-accent">
              Open to junior developer roles
            </p>
            <h1 className="max-w-4xl font-serif text-5xl leading-[0.98] sm:text-7xl">
              Ramil Merida <span className="italic text-accent">Bonifacio</span>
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
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.08, duration: 0.25 }} className="mx-auto aspect-[4/5] w-full max-w-md rounded-[2rem] border border-line bg-surface p-5">
            <div className="grid h-full place-items-center rounded-[1.4rem] border border-dashed border-line text-center">
              <div className="px-8">
                <p className="font-serif text-7xl text-accent">RM</p>
                <p className="mt-4 text-sm uppercase tracking-[0.18em] text-muted">Profile photo coming soon</p>
              </div>
            </div>
          </motion.div>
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
            <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2">
              {skillGroups.map((group) => (
                <div key={group.area} className="bg-surface p-6 sm:p-8">
                  <h3 className="font-serif text-2xl">{group.area}</h3>
                  <div className="mt-6 space-y-4">
                    {group.skills.map((skill) => (
                      <div key={skill.name} className="flex items-center justify-between gap-4 border-b border-line pb-4 last:border-0">
                        <span className="font-semibold">{skill.name}</span>
                        <span className="text-right text-sm text-muted">{skill.level}</span>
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
              {["All", "Full-stack", "Web", "Mobile"].map((item) => (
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
                  <div className="grid min-h-64 place-items-center border-b border-line bg-background p-8 lg:border-b-0 lg:border-r">
                    <p className="text-center font-serif text-3xl text-muted">Screenshot coming soon</p>
                  </div>
                  <div className="p-7 sm:p-10">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-accent">{project.status}</span>
                      <span className="text-xs uppercase tracking-[0.14em] text-muted">{project.category}</span>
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

        <section id="contact" className="section-space border-t border-line bg-surface">
          <div className="container-shell grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <SectionHeading eyebrow="Contact" title="Let’s build something practical." />
              <p className="max-w-md leading-8 text-muted">I’m open to junior developer roles, internship opportunities, and projects where I can continue learning with a team.</p>
              <a className="mt-6 inline-flex min-h-11 items-center gap-2 font-bold" href={`mailto:${profile.email}`}>
                <Mail size={18} className="text-accent" /> {profile.email}
              </a>
              <p className="mt-4 text-sm text-muted">{profile.address}</p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="border-t border-line py-8">
        <div className="container-shell flex flex-col gap-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Ramil Merida Bonifacio</p>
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

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error" | "unconfigured">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!key) {
      setStatus("unconfigured");
      return;
    }
    setStatus("loading");
    const data = Object.fromEntries(new FormData(form).entries());
    if (data.website) return;
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: key, subject: "Portfolio inquiry", ...data }),
      });
      const result = await response.json();
      if (result.success) {
        setStatus("success");
        form.reset();
      } else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 rounded-3xl border border-line bg-background p-6 sm:p-8" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold">
          Name
          <input className="min-h-12 rounded-xl border border-line bg-surface px-4" name="name" required maxLength={80} />
        </label>
        <label className="grid gap-2 text-sm font-semibold">
          Email
          <input className="min-h-12 rounded-xl border border-line bg-surface px-4" name="email" type="email" required />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-semibold">
        Message
        <textarea className="min-h-36 rounded-xl border border-line bg-surface px-4 py-3" name="message" required minLength={10} maxLength={2000} />
      </label>
      <input className="hidden" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="min-h-12 rounded-full bg-accent px-6 text-sm font-bold text-white disabled:opacity-60" type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending..." : "Send message"}
      </button>
      {status === "success" && <p role="status" className="text-sm font-semibold text-accent">Message sent successfully.</p>}
      {status === "error" && <p role="alert" className="text-sm font-semibold text-red-700">Message could not be sent. Please email me instead.</p>}
      {status === "unconfigured" && <p role="status" className="text-sm text-muted">The form is prepared but not live yet. Please use the email address as a fallback.</p>}
    </form>
  );
}
