import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-site flex-col items-start px-6 py-28 md:px-10 md:py-36">
      <p className="label">404</p>
      <h1 className="mt-4 text-4xl font-medium tracking-tight text-ink md:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-prose text-ink-soft">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Link
        href="/"
        className="mt-8 border border-ink bg-ink px-6 py-3 font-mono text-sm text-paper transition-colors hover:bg-pine hover:border-pine"
      >
        Back to home
      </Link>
    </div>
  );
}
