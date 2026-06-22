import type { Metadata } from 'next';
import { profile } from '@/lib/data';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description: `Get in touch with ${profile.name}.`,
};

export default function Contact() {
  return (
    <div>
      {/* ① Header — dots */}
      <div className="bg-dots border-b border-line">
        <div className="mx-auto max-w-site px-6 py-16 md:px-10 md:py-20">
          <h1 className="text-4xl font-medium tracking-tight text-ink md:text-5xl">
            Contact
          </h1>
          <p className="mt-4 max-w-prose text-lg leading-relaxed text-ink-soft">
            Open to senior frontend and full-stack roles, India and abroad.
            Immediate joiner, open to relocation and visa sponsorship.
          </p>
        </div>
      </div>

      {/* ② Form + details — clean */}
      <div className="mx-auto max-w-site px-6 py-16 md:px-10 md:py-20">
        <div className="grid gap-16 md:grid-cols-[1fr_300px]">
          <ContactForm />
          <aside className="space-y-8 md:border-l md:border-line md:pl-12">
            <div>
              <p className="label">Email</p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-2 block font-mono text-sm text-ink underline-grow"
              >
                {profile.email}
              </a>
            </div>
            <div>
              <p className="label">Phone</p>
              <a
                href={`tel:${profile.phone}`}
                className="mt-2 block font-mono text-sm text-ink underline-grow"
              >
                {profile.phone}
              </a>
            </div>
            <div>
              <p className="label">LinkedIn</p>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-2 block font-mono text-sm text-ink underline-grow"
              >
                linkedin.com/in/rupinder-kumar
              </a>
            </div>
            <div>
              <p className="label">Based in</p>
              <p className="mt-2 font-mono text-sm text-ink">{profile.location}</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
