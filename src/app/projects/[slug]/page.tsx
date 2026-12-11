import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { projects } from "../../../../content/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return {
    title: project ? `${project.name} | Ramil Merida Bonifacio` : "Project not found",
    description: project?.summary,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    return (
      <main className="container-shell min-h-screen py-24">
        <h1 className="font-serif text-5xl">Project not found</h1>
        <Link href="/#projects" className="mt-8 inline-flex items-center gap-2 font-bold text-accent"><ArrowLeft size={18} /> Back to projects</Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <div className="container-shell py-16 sm:py-24">
        <Link href="/#projects" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-muted"><ArrowLeft size={18} /> Back to projects</Link>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.25fr_.75fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{project.status}</p>
            <h1 className="mt-4 font-serif text-5xl sm:text-7xl">{project.name}</h1>
            <p className="mt-6 max-w-3xl text-xl leading-8 text-muted">{project.summary}</p>
          </div>
          <div className="grid min-h-72 place-items-center rounded-3xl border border-dashed border-line bg-surface p-8">
            <p className="text-center font-serif text-2xl text-muted">Screenshot coming soon</p>
          </div>
        </div>
        <div className="mt-14 grid gap-8 border-t border-line pt-10 md:grid-cols-2">
          <CaseSection title="Problem">
            <p>{project.problem}</p>
          </CaseSection>
          <CaseSection title="My role">
            <p>{project.role}</p>
          </CaseSection>
          <CaseSection title="Key features">
            <ul className="list-disc space-y-2 pl-5">{project.features.map((item) => <li key={item}>{item}</li>)}</ul>
          </CaseSection>
          <CaseSection title="What I learned">
            <ul className="list-disc space-y-2 pl-5">{project.learned.map((item) => <li key={item}>{item}</li>)}</ul>
          </CaseSection>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          {project.github && <a className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line px-5 text-sm font-bold" href={project.github} target="_blank" rel="noopener noreferrer"><Github size={18} /> GitHub</a>}
          {project.live && <a className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-5 text-sm font-bold text-white" href={project.live} target="_blank" rel="noopener noreferrer"><ExternalLink size={18} /> Live site</a>}
          <div className="flex flex-wrap items-center gap-2">{project.stack.map((item) => <span key={item} className="rounded-full border border-line px-3 py-2 text-xs">{item}</span>)}</div>
        </div>
      </div>
    </main>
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
