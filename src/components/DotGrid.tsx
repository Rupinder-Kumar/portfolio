/**
 * A decorative dot-grid layer. Renders as its own empty, absolutely
 * positioned element so the CSS mask (used to fade the pattern at the
 * edges) never touches sibling text content. Pure CSS — no JS, no canvas,
 * paints on the first frame.
 */
export default function DotGrid({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 bg-dots ${className}`}
    />
  );
}
