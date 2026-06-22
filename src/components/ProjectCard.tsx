import Link from 'next/link';
import type { Project } from '@/lib/data';

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}/`}
      className="group block border border-line bg-paper p-6 transition-colors hover:border-pine focus-visible:border-pine md:p-8"
    >
      <div className="flex items-baseline justify-between gap-4">
        <span className="font-mono text-xs uppercase tracking-wider text-ink-faint">
          {project.category}
        </span>
        <span className="font-mono text-xs text-ink-faint">{project.year}</span>
      </div>
      <h3 className="mt-4 text-2xl font-medium tracking-tight text-ink">
        {project.title}
      </h3>
      <p className="mt-3 max-w-prose text-ink-soft">{project.summary}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.slice(0, 5).map((t) => (
          <span
            key={t}
            className="font-mono text-xs text-ink-faint before:mr-2 before:text-line first:before:content-none before:content-['·']"
          >
            {t}
          </span>
        ))}
      </div>
      <span className="mt-6 inline-block font-mono text-sm text-pine underline decoration-line underline-offset-4 group-hover:decoration-pine">
        View project →
      </span>
    </Link>
  );
}
