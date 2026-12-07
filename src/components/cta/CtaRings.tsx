/** Faint outline rings over the photo, like ripples spreading from the centre. */
export function CtaRings() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 600"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 size-full stroke-white/15"
      fill="none"
    >
      {[110, 190, 280, 380, 490, 610].map((radius, index) => (
        <ellipse
          key={radius}
          cx={500 + index * 6}
          cy={330 - index * 4}
          rx={radius * 1.15}
          ry={radius * 0.82}
          transform={`rotate(${-12 + index * 5} 500 300)`}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
