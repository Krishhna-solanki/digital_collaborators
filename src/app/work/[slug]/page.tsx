import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SubPage } from "@/components/SubPage";
import { PROJECTS } from "@/lib/projects";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  return {
    title: project ? `${project.name} | Digital Collaborators` : "Work | Digital Collaborators",
    description: project?.description,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();
  const others = PROJECTS.filter((p) => p.slug !== slug);

  return (
    <SubPage
      kicker={`${project.category.toUpperCase()} · ${project.year}${project.demo ? " · DEMO" : ""}`}
      title={project.name}
      intro={project.description}
    >
      <div
        className="flex aspect-[16/9] flex-col items-center justify-center rounded-[28px] border border-white/[0.08] p-8 text-center"
        style={{ background: `radial-gradient(120% 120% at 20% 10%, ${project.mock.surface}, ${project.mock.bg} 70%)`, color: project.mock.ink }}
      >
        <p className="font-display text-sm tracking-[0.35em]" style={{ color: project.mock.accent }}>
          {project.mock.brand.toUpperCase()}
        </p>
        <p className="mt-4 max-w-xl font-display text-3xl font-bold leading-tight sm:text-5xl">{project.mock.headline}</p>
        {project.demo ? (
          <p className="mt-6 rounded-full border border-white/20 px-3 py-1 text-[11px] tracking-[0.2em]">DEMO CONCEPT</p>
        ) : null}
      </div>

      <div className="mt-12 grid gap-10 sm:grid-cols-2">
        <div>
          <h2 className="font-display text-[11px] tracking-[0.3em] text-lavender">SERVICES</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.services.map((s) => (
              <li key={s} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-lavender">{s}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-[11px] tracking-[0.3em] text-lavender">TECHNOLOGY</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-lavender">{t}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-14 flex flex-wrap gap-4">
        <Link
          href="/contact"
          className="inline-flex items-center gap-3 rounded-full bg-electric px-7 py-4 font-display text-sm font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-orchid hover:text-obsidian"
        >
          Start a similar project →
        </Link>
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-white/15 px-7 py-4 font-display text-sm font-semibold uppercase tracking-[0.14em] transition-colors hover:border-orchid"
          >
            Visit live site ↗
          </a>
        ) : null}
      </div>

      <h2 className="mt-16 font-display text-2xl font-bold">More work</h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {others.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/work/${p.slug}`}
              className="block rounded-[24px] border border-white/[0.08] bg-white/[0.02] p-6 transition-colors hover:border-orchid/40"
            >
              <span className="font-display text-lg font-semibold">{p.name}</span>
              <span className="mt-2 block text-sm leading-relaxed text-lavender">{p.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </SubPage>
  );
}
