/** Faint topographic lines for dark panels, echoing land and property maps. Decorative. */
export function ContourLines() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 900"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 -z-10 size-full stroke-white/[0.07]"
      fill="none"
    >
      {[1, 0.82, 0.64, 0.47, 0.31, 0.17].map((scale) => (
        <path
          key={scale}
          transform={`translate(640 560) scale(${scale * 1.9}) translate(-640 -560)`}
          vectorEffect="non-scaling-stroke"
          d="M640 300c120-10 250 40 300 150s10 210-90 260-260 60-370 10-190-140-170-250 60-160 150-170 120 0 180 0z"
        />
      ))}
      {[1, 0.7, 0.42].map((scale) => (
        <path
          key={`top-${scale}`}
          transform={`translate(160 120) scale(${scale * 1.6}) translate(-160 -120)`}
          vectorEffect="non-scaling-stroke"
          d="M160 20c80 0 150 40 160 100s-50 110-140 110S20 190 10 130 80 20 160 20z"
        />
      ))}
    </svg>
  );
}
