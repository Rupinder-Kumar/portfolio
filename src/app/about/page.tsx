import type { Metadata } from 'next';
import { profile, timeline, education, certifications } from '@/lib/data';

export const metadata: Metadata = {
  title: 'About',
  description: profile.summary,
};

export default function About() {
  return (
    <div>
      {/* ① Header band — dots */}
      <div className="bg-dots border-b border-line">
        <div className="mx-auto max-w-site px-6 py-20 md:px-10 md:py-28">
          <div className="grid gap-12 md:grid-cols-[200px_1fr] md:gap-16">
            <div>
              {/* Replace the initials block with <Image src="/headshot.jpg" ... /> once you have a photo */}
              <div className="aspect-square w-full max-w-[200px] border border-line bg-paper-dim">
                <div className="flex h-full w-full items-center justify-center font-mono text-3xl text-ink-faint">
                  RK
                </div>
              </div>
              <p className="mt-3 font-mono text-xs text-ink-faint">{profile.location}</p>
            </div>
            <div>
              <h1 className="text-4xl font-medium tracking-tight text-ink md:text-5xl">
                About
              </h1>
              <p className="mt-6 max-w-prose text-lg leading-relaxed text-ink-soft">
                {profile.summary}
              </p>
              <p className="mt-4 max-w-prose font-mono text-sm text-pine">
                {profile.availability}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ② Career timeline — clean */}
      <div className="border-b border-line">
        <div className="mx-auto max-w-site px-6 py-20 md:px-10">
          <h2 className="font-mono text-sm uppercase tracking-wider text-ink-faint">
            Career timeline
          </h2>
          <ol className="mt-8 divide-y divide-line border-y border-line">
            {timeline.map((item) => (
              <li
                key={item.company}
                className="grid gap-4 py-8 md:grid-cols-[220px_1fr] md:gap-8"
              >
                <div>
                  <p className="font-medium text-ink">{item.role}</p>
                  <p className="text-ink-soft">{item.company}</p>
                  <p className="mt-1 font-mono text-xs text-ink-faint">{item.period}</p>
                </div>
                <ul className="space-y-2">
                  {item.points.map((point, i) => (
                    <li key={i} className="text-ink-soft">
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* ③ Education + certifications — dots */}
      <div className="bg-dots">
        <div className="mx-auto max-w-site px-6 py-20 md:px-10 md:py-24">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="font-mono text-sm uppercase tracking-wider text-ink-faint">
                Education
              </h2>
              <p className="mt-4 font-medium text-ink">{education.degree}</p>
              <p className="text-ink-soft">{education.school}</p>
              <p className="mt-1 font-mono text-xs text-ink-faint">{education.period}</p>
            </div>
            <div>
              <h2 className="font-mono text-sm uppercase tracking-wider text-ink-faint">
                Certifications
              </h2>
              <ul className="mt-4 space-y-2">
                {certifications.map((cert) => (
                  <li key={cert} className="text-ink-soft">
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
