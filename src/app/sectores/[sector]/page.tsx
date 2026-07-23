import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { sectors, getSectorBySlug } from "@/data/sectors";

export function generateStaticParams() {
  return sectors.map((s) => ({ sector: s.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { sector: string };
}): Metadata {
  const sector = getSectorBySlug(params.sector);
  if (!sector) return {};
  return {
    title: sector.name,
    description: sector.shortDescription,
  };
}

export default function SectorDetallePage({
  params,
}: {
  params: { sector: string };
}) {
  const sector = getSectorBySlug(params.sector);
  if (!sector) notFound();

  const otherSectors = sectors.filter((s) => s.slug !== sector.slug);

  return (
    <>
      <section className="bg-charcoal-radial pb-16 pt-36 sm:pb-20 sm:pt-40">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="flex flex-col gap-5">
              <Link
                href="/sectores"
                className="inline-flex w-fit items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.2em] text-accent-light"
              >
                ← Volver a sectores
              </Link>
              <h1 className="font-heading text-4xl font-bold uppercase leading-tight tracking-tightest2 text-white sm:text-5xl">
                {sector.name}
              </h1>
              <p className="font-body text-base leading-relaxed text-white/70 sm:text-lg">
                {sector.longDescription}
              </p>
              <Link
                href={`/contacto?sector=${encodeURIComponent(sector.name)}`}
                className="inline-flex w-fit items-center justify-center rounded-md bg-accent px-6 py-3.5 font-body text-sm font-semibold uppercase tracking-wide text-white shadow-subtle transition-all duration-200 hover:bg-accent-light hover:shadow-card-hover"
              >
                Solicitar cotización para este sector
              </Link>
            </div>
          </Reveal>
          <Reveal delayMs={100}>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl2 shadow-dark-card">
              <Image
                src={sector.image}
                alt={sector.imageAlt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-paper py-16 sm:py-20">
        <Container>
          <h2 className="font-heading text-2xl font-bold uppercase tracking-tight text-ink">
            Otros sectores
          </h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {otherSectors.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/sectores/${s.slug}`}
                  className="inline-flex items-center rounded-full border border-line bg-mist px-4 py-2 font-body text-sm text-ink-soft transition-colors hover:border-ink/30 hover:text-ink"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
