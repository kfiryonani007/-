/**
 * Decorative golden-ratio grid, echoing the proportion lines an architect
 * would draft over a plan. Purely visual — hidden from assistive tech.
 */
export default function GoldenGrid({ className = '' }) {
  // Successive divisions at 1/φ ≈ 0.618, then within the remainder.
  const verticals = [61.8, 38.2, 23.6, 76.4];
  const horizontals = [61.8, 38.2];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg className="h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
        {verticals.map((x) => (
          <line
            key={`v-${x}`}
            x1={x}
            y1="0"
            x2={x}
            y2="100"
            stroke="currentColor"
            strokeWidth="0.08"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {horizontals.map((y) => (
          <line
            key={`h-${y}`}
            x1="0"
            y1={y}
            x2="100"
            y2={y}
            stroke="currentColor"
            strokeWidth="0.08"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
    </div>
  );
}
