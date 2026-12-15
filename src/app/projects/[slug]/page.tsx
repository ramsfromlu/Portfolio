import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { projects } from "../../../../content/projects";
import { ProjectScreenshotCarousel } from "@/components/project-screenshot-carousel";
import { Reveal, Stagger } from "@/components/reveal";
import { StaggerItem } from "@/components/stagger-item";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return {
    title: project ? `${project.name} | Ramil Bonifacio` : "Project not found",
    description: project?.summary,
  };
}

export default function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <main className="min-h-screen">
      <div className="container-shell py-16 sm:py-24">
        <Link href="/#projects" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-muted"><ArrowLeft size={18} /> Back to projects</Link>
        <Suspense fallback={<ProjectFallback />}>
          <ProjectContent params={params} />
        </Suspense>
      </div>
    </main>
  );
}

async function ProjectContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    return (
      <section className="py-24">
        <h1 className="font-serif text-5xl">Project not found</h1>
        <Link href="/#projects" className="mt-8 inline-flex items-center gap-2 font-bold text-accent"><ArrowLeft size={18} /> Back to projects</Link>
      </section>
    );
  }

  return (
    <section className="mt-10">
      <Reveal className="grid gap-10 lg:grid-cols-[1.25fr_.75fr]">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{project.status}</p>
          <h1 className="mt-4 break-words font-serif text-[clamp(2.75rem,6vw,4.5rem)]">{project.name}</h1>
          <p className="mt-6 max-w-3xl text-xl leading-8 text-muted">{project.summary}</p>
        </div>
        <div className="group relative grid min-h-72 place-items-center overflow-hidden rounded-3xl border border-line bg-surface p-8">
          {project.logo ? (
            <Image
              src={project.logo.src}
              alt={project.logo.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 35vw"
              className="motion-image-zoom object-contain"
              loading="eager"
            />
          ) : (
            project.screenshots?.[0] ? (
              <Image
                src={project.screenshots[0].src}
                alt={project.screenshots[0].alt}
                fill
                sizes="(max-width: 1024px) 100vw, 35vw"
                className="motion-image-zoom object-contain"
              />
            ) : (
              <p className="text-center font-serif text-2xl text-muted">Screenshot coming soon</p>
            )
          )}
        </div>
        </Reveal>
      <ProjectScreenshotCarousel
        screenshots={project.screenshots ?? []}
        orientation={project.screenshotOrientation}
      />
      <Stagger className="mt-14 grid gap-8 border-t border-line pt-10 md:grid-cols-2">
        <StaggerItem index={0}><CaseSection title="Problem">
          <p>{project.problem}</p>
        </CaseSection></StaggerItem>
        <StaggerItem index={1}><CaseSection title="My role">
          <p>{project.role}</p>
        </CaseSection></StaggerItem>
        <StaggerItem index={2}><CaseSection title="Key features">
          <ul className="list-disc space-y-2 pl-5">{project.features.map((item) => <li key={item}>{item}</li>)}</ul>
        </CaseSection></StaggerItem>
        <StaggerItem index={3}><CaseSection title="What I learned">
          <ul className="list-disc space-y-2 pl-5">{project.learned.map((item) => <li key={item}>{item}</li>)}</ul>
        </CaseSection></StaggerItem>
      </Stagger>
      <div className="mt-10 flex flex-wrap gap-3">
        {project.github && <a className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line px-5 text-sm font-bold" href={project.github} target="_blank" rel="noopener noreferrer"><Github size={18} /> GitHub</a>}
        {project.live && <a className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-5 text-sm font-bold text-white" href={project.live} target="_blank" rel="noopener noreferrer"><ExternalLink size={18} /> Live site</a>}
        <div className="flex flex-wrap items-center gap-2">{project.stack.map((item) => <span key={item} className="rounded-full border border-line px-3 py-2 text-xs">{item}</span>)}</div>
      </div>
    </section>
  );
}

function ProjectFallback() {
  return (
    <section className="mt-10" aria-label="Loading project details">
      <div className="grid gap-10 lg:grid-cols-[1.25fr_.75fr]">
        <div className="space-y-5">
          <div className="h-4 w-28 animate-pulse rounded bg-line" />
          <div className="h-16 w-3/4 animate-pulse rounded bg-line" />
          <div className="h-6 w-full max-w-2xl animate-pulse rounded bg-line" />
        </div>
        <div className="min-h-72 animate-pulse rounded-3xl bg-line" />
      </div>
      <div className="mt-14 grid gap-8 md:grid-cols-2">
        {[1, 2, 3, 4].map((item) => <div key={item} className="h-40 animate-pulse rounded-3xl bg-line" />)}
      </div>
    </section>
  );
}

function CaseSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl border border-line bg-surface p-7">
      <h2 className="font-serif text-2xl">{title}</h2>
      <div className="mt-4 leading-7 text-muted">{children}</div>
    </section>
  );
}
