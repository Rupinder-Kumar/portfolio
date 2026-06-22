import Link from 'next/link';

const links = [
  { href: '/about/', label: 'About' },
  { href: '/portfolio/', label: 'Work' },
  { href: '/contact/', label: 'Contact' },
];

export default function Header() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-site items-center justify-between px-6 py-5 md:px-10">
        <Link
          href="/"
          className="font-mono text-sm font-medium tracking-tight text-ink hover:text-pine"
        >
          Rupinder Kumar
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-7">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-mono text-sm text-ink-soft transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
