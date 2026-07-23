import Link from "next/link";
import Container from "@/components/Container";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-charcoal-radial pt-20">
      <Container className="flex flex-col items-center gap-6 py-20 text-center">
        <span className="font-heading text-6xl font-bold text-accent-light">404</span>
        <h1 className="font-heading text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
          Página no encontrada
        </h1>
        <p className="max-w-md font-body text-sm leading-relaxed text-white/70">
          La página que buscas no existe o fue movida. Vuelve al inicio para
          seguir explorando nuestros productos y sectores.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 font-body text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-accent-light"
        >
          Volver al inicio
        </Link>
      </Container>
    </section>
  );
}
