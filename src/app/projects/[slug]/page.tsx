import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '@/lib/data';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
  };
}

export default function ProjectDetail({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === params.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="mx-auto max-w-site px-6 py-20 md:px-10 md:py-28">
      <Link
        href="/portfolio/"
        className="font-mono text-sm text-ink-soft underline-grow hover:text-ink"
      >
        ← All work
      </Link>

      <div className="mt-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-8">
        <div>
          <p className="label">{project.category}</p>
          <h1 className="mt-3 text-4xl font-medium tracking-tight text-ink md:text-5xl">
            {project.title}
          </h1>
        </div>
        <p className="font-mono text-sm text-ink-faint">{project.year}</p>
      </div>

      <div className="mt-12 grid gap-12 md:grid-cols-[1fr_240px]">
        <div className="space-y-6">
          {project.description.map((para, i) => (
            <p key={i} className="max-w-prose leading-relaxed text-ink-soft">
              {para}
            </p>
          ))}
        </div>

        <aside>
          <p className="label">Stack</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li
                key={t}
                className="border border-line px-2.5 py-1 font-mono text-xs text-ink-soft"
              >
                {t}
              </li>
            ))}
          </ul>

          {project.links && project.links.length > 0 && (
            <div className="mt-8">
              <p className="label">Links</p>
              <ul className="mt-3 space-y-2">
                {project.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="font-mono text-sm text-pine underline-grow"
                    >
                      {link.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      <div className="mt-24 border-t border-line pt-10">
        <p className="label">Next project</p>
        <Link
          href={`/projects/${next.slug}/`}
          className="mt-3 inline-block text-2xl font-medium tracking-tight text-ink underline-grow"
        >
          {next.title} →
        </Link>
      </div>
    </article>
  );
}
