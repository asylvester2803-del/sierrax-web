import Image from "next/image";
import Link from "next/link";
import Container from "./Container";

// Para reemplazar la foto del hero, sube tu imagen a /public/images/hero/
// y actualiza el "src" de abajo.
export default function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-charcoal pt-20">
      <div className="absolute inset-0">
        <Image
          src="/images/hero/hero-industrial.jpg"
          alt="Mesa de trabajo con herramientas y equipos industriales"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-hero-scrim" />
        <div className="absolute inset-0 bg-hero-scrim-bottom" />
      </div>

      <Container className="relative z-10 py-20 sm:py-28">
        <div className="flex max-w-2xl flex-col gap-7 animate-fade-up">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-[0.2em] text-white/80 backdrop-blur-sm">
            Importación y distribución industrial · Perú
          </span>
          <h1 className="font-heading text-5xl font-bold uppercase leading-[1.02] tracking-tightest2 text-white sm:text-6xl lg:text-[4.5rem]">
            Soluciones para
            <br />
            la industria.
          </h1>
          <p className="max-w-xl font-body text-base leading-relaxed text-white/75 sm:text-lg">
            Importamos y distribuimos productos industriales de alto
            rendimiento para los sectores de minería, agro, pesca e
            industria, ofreciendo soluciones confiables que impulsan la
            productividad y la eficiencia de cada operación.
          </p>
          <div className="mt-2 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/productos"
              className="inline-flex items-center justify-center rounded-md bg-white px-7 py-4 font-body text-sm font-semibold uppercase tracking-wide text-ink shadow-subtle transition-all duration-200 hover:bg-mist hover:shadow-card-hover"
            >
              Ver productos
            </Link>
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center rounded-md border border-white/30 bg-transparent px-7 py-4 font-body text-sm font-semibold uppercase tracking-wide text-white transition-all duration-200 hover:border-white hover:bg-white/10"
            >
              Solicitar cotización
            </Link>
          </div>
        </div>
      </Container>

      {/* Indicador sutil de scroll */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/50 sm:flex">
        <span className="font-body text-[10px] uppercase tracking-[0.3em]">Descubre más</span>
        <span className="h-8 w-px animate-pulse bg-white/40" />
      </div>
    </section>
  );
}
