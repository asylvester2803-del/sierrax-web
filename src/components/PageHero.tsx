import Container from "./Container";

export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="bg-charcoal-radial pb-20 pt-36 sm:pb-24 sm:pt-40">
      <Container>
        <div className="flex max-w-3xl flex-col gap-5">
          <span className="inline-flex w-fit items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.22em] text-accent-light">
            <span className="h-px w-8 bg-accent-light" aria-hidden="true" />
            {eyebrow}
          </span>
          <h1 className="font-heading text-4xl font-bold uppercase leading-tight tracking-tightest2 text-white sm:text-5xl">
            {title}
          </h1>
          <p className="font-body text-base leading-relaxed text-white/70 sm:text-lg">
            {description}
          </p>
        </div>
      </Container>
    </section>
  );
}
