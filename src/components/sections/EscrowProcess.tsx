import { escrowProcess } from "@/content/services";

type Props = {
  tone?: "dark" | "light";
};

/** Numbered walk-through of a milestone-based escrow, from title check to settlement. */
export function EscrowProcess({ tone = "dark" }: Props) {
  const isLight = tone === "light";

  return (
    <ol className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {escrowProcess.map((step, index) => (
        <li
          key={step.title}
          className={`group relative p-8 transition-colors duration-300 ${isLight ? "bg-cloud hover:bg-white" : "bg-surface hover:bg-ink"}`}
        >
          <span
            aria-hidden="true"
            className="font-display text-6xl leading-none font-bold text-brand/90"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3
            className={`mt-6 font-display text-xl font-bold ${isLight ? "text-ink" : "text-brand"}`}
          >
            {step.title}
          </h3>
          <p
            className={`mt-3 leading-relaxed ${isLight ? "text-ink/75" : "text-paper/80"}`}
          >
            {step.detail}
          </p>
        </li>
      ))}
    </ol>
  );
}
