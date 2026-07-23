import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import WhyUsSection from "@/components/WhyUsSection";
import { sectors } from "@/data/sectors";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conoce a SIERRAX: una empresa peruana de importación y distribución de productos industriales para minería, pesca, agro e industria.",
};

export default function NosotrosPage() {
  return (
    <>
      <section className="bg-charcoal-radial pb-16 pt-36 sm:pb-20 sm:pt-40">
        <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="flex flex-col gap-6">
              <span className="inline-flex w-fit items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.22em] text-accent-light">
                <span className="h-px w-8 bg-accent-light" aria-hidden="true" />
                Nosotros
              </span>
              <h1 className="font-heading text-4xl font-bold uppercase leading-tight tracking-tightest2 text-white sm:text-5xl">
                Más que herramientas.
                <br />
                Soluciones industriales.
              </h1>
              <p className="font-body text-base leading-relaxed text-white/70 sm:text-lg">
                En SIERRAX conectamos a las empresas peruanas con productos
                industriales confiables y seleccionados para responder a
                entornos de trabajo exigentes. Nuestra propuesta combina
                atención cercana, conocimiento del mercado y una visión de
                crecimiento orientada a los sectores que impulsan el
                desarrollo del país.
              </p>
            </div>
          </Reveal>
          <Reveal delayMs={100}>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl2 shadow-dark-card">
              <Image
                src="/images/about/nosotros.jpg"
                alt="Equipo trabajando en una planta industrial revisando piezas de acero"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      <WhyUsSection />

      <section className="bg-mist py-20 sm:py-28">
        <Container>
          <Reveal>
            <h2 className="font-heading text-2xl font-bold uppercase tracking-tight text-ink sm:text-3xl">
              Sectores a los que acompañamos
            </h2>
          </Reveal>
          <Reveal delayMs={100}>
            <ul className="mt-7 flex flex-wrap gap-3">
              {sectors.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/sectores/${s.slug}`}
                    className="inline-flex items-center rounded-full border border-line bg-paper px-4 py-2 font-body text-sm text-ink-soft transition-colors hover:border-ink/30 hover:text-ink"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
