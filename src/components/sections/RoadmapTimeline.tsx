import { roadmap } from "@/content/company";

/** Four-phase growth roadmap with a connecting timeline rail. */
export function RoadmapTimeline() {
  return (
    <div>
      <p className="inline-block border border-line bg-surface px-4 py-2 text-sm tracking-[0.18em] text-brand uppercase">
        Phases 1–2 · {roadmap.initialWindow}
      </p>

      <ol className="relative mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <span
          aria-hidden="true"
          className="absolute top-3 right-[12.5%] left-[12.5%] hidden h-1 bg-brand/70 xl:block"
        />
        {roadmap.phases.map((phase) => (
          <li key={phase.phase} className="relative flex flex-col">
            <div className="flex items-center gap-3 xl:flex-col xl:gap-4">
              <span
                aria-hidden="true"
                className="relative z-10 size-7 rounded-full border-4 border-ink bg-brand ring-2 ring-brand"
              />
              <p className="text-sm font-bold tracking-[0.2em] text-brand uppercase">
                Phase {phase.phase}
              </p>
            </div>
            <div className="mt-5 flex-1 border border-line bg-surface p-7">
              <h3 className="font-display text-2xl font-bold text-brand">
                {phase.title}
              </h3>
              <span aria-hidden="true" className="mt-3 block h-1 w-14 bg-brand" />
              <ul className="mt-5 space-y-2.5">
                {phase.points.map((point) => (
                  <li key={point} className="flex gap-3 text-paper/95">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
