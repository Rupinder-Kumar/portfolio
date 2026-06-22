import { profile } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="bg-dots bg-dots-up border-t border-line">
      <div className="mx-auto flex max-w-site flex-col gap-4 px-6 py-10 text-sm text-ink-soft md:flex-row md:items-center md:justify-between md:px-10">
        <p className="font-mono">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <div className="flex gap-6 font-mono">
          <a href={`mailto:${profile.email}`} className="hover:text-ink transition-colors">
            {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="hover:text-ink transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
