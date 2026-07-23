export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  /** "light" = section sobre fondo blanco/gris claro. "dark" = section sobre fondo negro (charcoal). */
  tone?: "light" | "dark";
}) {
  const alignment = align === "center" ? "text-center items-center" : "text-left items-start";
  const titleColor = tone === "dark" ? "text-white" : "text-ink";
  const descColor = tone === "dark" ? "text-white/70" : "text-ink-soft";

  return (
    <div className={`flex flex-col gap-4 ${alignment}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.22em] text-accent">
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className={`font-heading text-3xl font-bold uppercase leading-[1.08] tracking-tightest2 sm:text-4xl lg:text-[2.75rem] ${titleColor}`}>
        {title}
      </h2>
      {description && (
        <p className={`max-w-2xl font-body text-base leading-relaxed sm:text-lg ${descColor}`}>
          {description}
        </p>
      )}
    </div>
  );
}
