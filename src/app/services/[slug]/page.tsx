import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SubPage } from "@/components/SubPage";
import { SERVICES } from "@/lib/services";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  return {
    title: service ? `${service.title} | Digital Collaborators` : "Services | Digital Collaborators",
    description: service?.summary,
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();
  const others = SERVICES.filter((s) => s.slug !== slug);

  return (
    <SubPage kicker="SERVICE" title={service.title} intro={service.summary}>
      <ul className="flex flex-wrap gap-3">
        {service.tags.map((t) => (
          <li key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-lavender">
            {t}
          </li>
        ))}
      </ul>

      <div className="mt-14 rounded-[28px] border border-white/[0.08] bg-[#071638] p-6 sm:p-10">
        <h2 className="font-display text-2xl font-bold">How we work</h2>
        <ol className="mt-6 grid gap-6 text-lavender sm:grid-cols-3">
          <li><span className="text-orchid">01</span><p className="mt-2"><strong className="text-white">Understand.</strong> We learn about your business, audience and goals.</p></li>
          <li><span className="text-orchid">02</span><p className="mt-2"><strong className="text-white">Create.</strong> We design and build with modern technology and clean creative direction.</p></li>
          <li><span className="text-orchid">03</span><p className="mt-2"><strong className="text-white">Grow.</strong> We launch, measure and keep improving your digital presence.</p></li>
        </ol>
        <Link
          href="/contact"
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-electric px-7 py-4 font-display text-sm font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-orchid hover:text-obsidian"
        >
          Start a project →
        </Link>
      </div>

      <h2 className="mt-16 font-display text-2xl font-bold">Other services</h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {others.map((s) => (
          <li key={s.slug}>
            <Link
              href={`/services/${s.slug}`}
              className="block rounded-[24px] border border-white/[0.08] bg-white/[0.02] p-6 transition-colors hover:border-orchid/40"
            >
              <span className="font-display text-lg font-semibold">{s.title}</span>
              <span className="mt-2 block text-sm leading-relaxed text-lavender">{s.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </SubPage>
  );
}
