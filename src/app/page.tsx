import Link from "next/link";
import Image from "next/image";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import SectorCard from "@/components/SectorCard";
import ProductCard from "@/components/ProductCard";
import WhyUsSection from "@/components/WhyUsSection";
import Reveal from "@/components/Reveal";
import Icon from "@/components/icons";
import { sectors } from "@/data/sectors";
import { products } from "@/data/products";

export default function HomePage() {
  const featuredSectors = sectors.filter((s) => s.featured);
  const secondarySectors = sectors.filter((s) => !s.featured);

  return (
    <>
      <Hero />
      <TrustBar />

      {/* Sectores que impulsamos */}
      <section id="sectores" className="bg-paper py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Sectores"
              title="Sectores que impulsamos"
              description="Atendemos a operaciones que exigen productos confiables y un acompañamiento cercano en cada etapa del proceso de compra."
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featuredSectors.map((sector, i) => (
              <Reveal key={sector.slug} delayMs={i * 100}>
                <SectorCard sector={sector} />
              </Reveal>
            ))}
          </div>

          {secondarySectors.length > 0 && (
            <Reveal delayMs={300}>
              <p className="mt-12 max-w-3xl font-body text-sm leading-relaxed text-ink-soft">
                También acompañamos a empresas de{" "}
                <Link
                  href={`/sectores/${secondarySectors[0].slug}`}
                  className="font-semibold text-accent underline decoration-accent/30 underline-offset-4 hover:text-accent-dark"
                >
                  industria y manufactura
                </Link>
                , con productos industriales seleccionados para sus procesos
                productivos.
              </p>
            </Reveal>
          )}

          <Reveal delayMs={350}>
            <Link
              href="/sectores"
              className="link-underline mt-10 inline-flex items-center gap-2 font-body text-sm font-semibold text-ink"
            >
              Ver todos los sectores
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </Reveal>
        </Container>
      </section>

      {/* Soluciones para cada operación (productos) */}
      <section id="productos" className="bg-mist py-24 sm:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Catálogo"
              title="Soluciones para cada operación"
              description="Iniciamos con hojas de sierra bimetálicas y seguiremos ampliando nuestro catálogo con nuevas categorías industriales."
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, i) => (
              <Reveal key={product.slug} delayMs={i * 80}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>

          <Reveal delayMs={320}>
            <Link
              href="/productos"
              className="link-underline mt-12 inline-flex items-center gap-2 font-body text-sm font-semibold text-ink"
            >
              Ver catálogo completo
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </Reveal>
        </Container>
      </section>

      <WhyUsSection />

      {/* Nosotros (resumen) */}
      <section id="nosotros" className="bg-paper py-24 sm:py-32">
        <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl2 shadow-card">
              <Image
                src="/images/about/nosotros.jpg"
                alt="Equipo trabajando en una planta industrial revisando piezas de acero"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delayMs={100}>
            <div className="flex flex-col gap-6">
              <span className="inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                <span className="h-px w-8 bg-accent" aria-hidden="true" />
                Nosotros
              </span>
              <h2 className="font-heading text-3xl font-bold uppercase leading-tight tracking-tightest2 text-ink sm:text-4xl">
                Más que herramientas.
                <br />
                Soluciones industriales.
              </h2>
              <p className="font-body text-base leading-relaxed text-ink-soft sm:text-lg">
                En SIERRAX conectamos a las empresas peruanas con productos
                industriales confiables y seleccionados para responder a
                entornos de trabajo exigentes. Nuestra propuesta combina
                atención cercana, conocimiento del mercado y una visión de
                crecimiento orientada a los sectores que impulsan el
                desarrollo del país.
              </p>
              <Link
                href="/nosotros"
                className="link-underline mt-1 inline-flex w-fit items-center gap-2 font-body text-sm font-semibold text-ink"
              >
                Conocer más sobre SIERRAX
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* CTA final — sección de énfasis en negro */}
      <section className="bg-charcoal py-20 sm:py-28">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="font-heading text-3xl font-bold uppercase tracking-tightest2 text-white sm:text-4xl">
            ¿Listo para impulsar tu operación?
          </h2>
          <p className="max-w-xl font-body text-base leading-relaxed text-white/70">
            Cuéntanos qué necesitas y te ayudamos a encontrar la solución
            industrial adecuada para tu sector.
          </p>
          <Link
            href="/contacto"
            className="mt-2 inline-flex items-center justify-center rounded-md bg-accent px-8 py-4 font-body text-sm font-semibold uppercase tracking-wide text-white shadow-subtle transition-all duration-200 hover:bg-accent-light hover:shadow-card-hover"
          >
            Solicitar cotización
          </Link>
        </Container>
      </section>
    </>
  );
}
