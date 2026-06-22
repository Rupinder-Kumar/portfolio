import Link from 'next/link';
import { profile, projects, skills } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';

const featured = projects.filter((p) => p.featured).slice(0, 3);

export default function Home() {
  return (
    <>
      {/* ① Hero — dots */}
      <section className="bg-dots border-b border-line">
        <div className="mx-auto max-w-site px-6 py-20 md:px-10 md:py-28">
          <p className="font-mono text-sm text-pine">{profile.role}</p>
          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-medium leading-[1.1] tracking-tight text-ink md:text-6xl">
            Building fast, durable interfaces for products people rely on every day.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
            I&apos;m {profile.name}, a frontend engineer based in {profile.location} with
            9+ years architecting enterprise SaaS products in React, TypeScript, and
            Next.js — and increasingly, Node.js on the backend.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link
              href="/portfolio/"
              className="border border-ink bg-ink px-6 py-3 font-mono text-sm text-paper transition-colors hover:bg-pine hover:border-pine"
            >
              View work
            </Link>
            <Link
              href="/contact/"
              className="font-mono text-sm text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      {/* ② Selected work — clean */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-site px-6 py-20 md:px-10">
          <div className="flex items-baseline justify-between">
            <h2 className="font-mono text-sm uppercase tracking-wider text-ink-faint">
              Selected work
            </h2>
            <Link
              href="/portfolio/"
              className="font-mono text-sm text-pine hover:underline"
            >
              All projects →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* ③ Currently / skills — dots */}
      <section className="bg-dots border-b border-line">
        <div className="mx-auto max-w-site px-6 py-20 md:px-10">
          <h2 className="font-mono text-sm uppercase tracking-wider text-ink-faint">
            Currently
          </h2>
          <div className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2">
            <div>
              <h3 className="text-lg font-medium text-ink">
                Senior Software Engineer III, HCLSoftware
              </h3>
              <p className="mt-2 max-w-prose text-ink-soft">
                Architecting micro-frontend modules and real-time analytics dashboards
                for HCL BigFix DEX, an enterprise digital employee experience platform.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-medium text-ink">
                Working daily with AI-native tooling
              </h3>
              <p className="mt-2 max-w-prose text-ink-soft">
                Using Claude Code and GitHub Copilot across the development lifecycle —
                from implementation to refactoring and code review.
              </p>
            </div>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-10 gap-y-6">
            {Object.entries(skills).map(([group, items]) => (
              <div key={group} className="min-w-[180px]">
                <p className="font-mono text-xs uppercase tracking-wider text-ink-faint">
                  {group}
                </p>
                <ul className="mt-2 space-y-1">
                  {items.map((item) => (
                    <li key={item} className="text-sm text-ink-soft">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ④ Contact CTA — clean */}
      <section>
        <div className="mx-auto max-w-site px-6 py-20 md:px-10 md:py-28">
          <h2 className="max-w-2xl text-balance text-3xl font-medium tracking-tight text-ink md:text-4xl">
            Open to new opportunities — immediate joiner, open to relocation.
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link
              href="/contact/"
              className="border border-ink bg-ink px-6 py-3 font-mono text-sm text-paper transition-colors hover:bg-pine hover:border-pine"
            >
              Start a conversation
            </Link>
            <a
              href={`mailto:${profile.email}`}
              className="font-mono text-sm text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              {profile.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
