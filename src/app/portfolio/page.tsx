import type { Metadata } from 'next';
import { projects } from '@/lib/data';
import ProjectCard from '@/components/ProjectCard';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected projects spanning enterprise SaaS, logistics, and personal full-stack builds.',
};

export default function Portfolio() {
  return (
    <div>
      {/* ① Header — dots */}
      <div className="bg-dots border-b border-line">
        <div className="mx-auto max-w-site px-6 py-20 md:px-10 md:py-28">
          <h1 className="text-4xl font-medium tracking-tight text-ink md:text-5xl">Work</h1>
          <p className="mt-4 max-w-prose text-lg leading-relaxed text-ink-soft">
            A mix of enterprise platforms built with distributed teams and personal
            projects built end to end, frontend through infrastructure.
          </p>
        </div>
      </div>

      {/* ② Project grid — clean */}
      <div className="mx-auto max-w-site px-6 py-16 md:px-10 md:py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}
