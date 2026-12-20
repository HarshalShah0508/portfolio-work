/**
 * Hero illustration for the clinic redesign.
 *
 * Drawn as inline SVG rather than placed as a photo. Two reasons: a stock
 * photo of a stranger in a dental chair is the most replaceable element on
 * any clinic site, and the "before" page's 5.9 MB hero is the thing this case
 * study is measured against — answering it with another raster image would
 * undercut the point. This renders at any size, costs nothing to download,
 * and is the reason the page keeps a 0.6s largest contentful paint.
 */
export function HeroArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 420"
      className={className}
      role="img"
      aria-label="Illustration of a tooth beside an evening clock, indicating late opening hours"
    >
      <defs>
        <linearGradient id="clinic-tooth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e7f0ed" />
        </linearGradient>
        <linearGradient id="clinic-sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--surface-2)" />
          <stop offset="100%" stopColor="var(--surface)" />
        </linearGradient>
      </defs>

      <rect width="520" height="420" rx="24" fill="url(#clinic-sky)" />

      {/* Soft concentric arcs — calm, and they carry the accent colour
          without a gradient wash. */}
      {[150, 190, 230].map((r, i) => (
        <circle
          key={r}
          cx="372"
          cy="330"
          r={r}
          fill="none"
          stroke="var(--accent)"
          strokeOpacity={0.09 - i * 0.02}
          strokeWidth="1.5"
        />
      ))}

      {/* Tooth */}
      <g transform="translate(118 86)">
        <path
          d="M96 8c26 0 38 14 56 14s30-10 44-2c18 10 22 34 16 64-5 26-14 44-20 76-5 27-6 62-10 82-4 19-13 26-24 24-13-3-16-18-19-44-3-23-6-42-18-42s-15 19-18 42c-3 26-6 41-19 44-11 2-20-5-24-24-4-20-5-55-10-82-6-32-15-50-20-76-6-30-2-54 16-64 14-8 26 2 44 2s30-14 56-14Z"
          fill="url(#clinic-tooth)"
          stroke="var(--accent)"
          strokeOpacity="0.35"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Highlight, the way a glazed surface actually catches light. */}
        <path
          d="M58 44c-9 12-11 30-6 52"
          fill="none"
          stroke="#ffffff"
          strokeWidth="9"
          strokeLinecap="round"
          opacity="0.9"
        />
      </g>

      {/* Evening clock, reading 7:40 — the promise that they are still open */}
      <g transform="translate(348 250)">
        <circle r="62" fill="var(--surface)" stroke="var(--line)" strokeWidth="2" />
        <circle r="62" fill="none" stroke="var(--accent)" strokeWidth="3" strokeDasharray="4 10" opacity="0.35" />
        {[0, 90, 180, 270].map((deg) => (
          <line
            key={deg}
            x1="0"
            y1="-50"
            x2="0"
            y2="-42"
            stroke="var(--muted)"
            strokeWidth="3"
            strokeLinecap="round"
            transform={`rotate(${deg})`}
          />
        ))}
        <line x1="0" y1="0" x2="0" y2="-30" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" transform="rotate(210)" />
        <line x1="0" y1="0" x2="0" y2="-44" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" transform="rotate(240)" />
        <circle r="5" fill="var(--ink)" />
      </g>
    </svg>
  );
}
