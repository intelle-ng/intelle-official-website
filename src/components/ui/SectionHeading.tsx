type Props = {
  id?: string;
  title: string;
  eyebrow?: string;
  intro?: string;
  tone?: "dark" | "light";
  as?: "h1" | "h2";
};

/** Serif title with the deck's green rule and letter-spaced eyebrow. */
export function SectionHeading({
  id,
  title,
  eyebrow,
  intro,
  tone = "dark",
  as: Tag = "h2",
}: Props) {
  const isLight = tone === "light";
  const size =
    Tag === "h1"
      ? "text-4xl sm:text-5xl lg:text-6xl"
      : "text-3xl sm:text-4xl lg:text-5xl";

  return (
    <div className="max-w-3xl">
      <Tag
        id={id}
        className={`font-display font-bold leading-[1.1] tracking-tight ${size} ${isLight ? "text-ink" : "text-white"}`}
      >
        {title}
      </Tag>
      <span aria-hidden="true" className="mt-5 block h-1.5 w-24 bg-brand" />
      {eyebrow && (
        <p
          className={`mt-5 text-sm font-bold uppercase tracking-[0.22em] ${isLight ? "text-brand-dark" : "text-muted"}`}
        >
          {eyebrow}
        </p>
      )}
      {intro && (
        <p
          className={`mt-5 text-lg leading-relaxed ${isLight ? "text-ink/80" : "text-paper/85"}`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
