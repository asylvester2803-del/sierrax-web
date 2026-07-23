import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { products, getProductBySlug } from "@/data/products";
import { COMPANY } from "@/lib/constants";

// generateStaticParams crea automáticamente una página por cada producto
// definido en src/data/products.ts. Cuando agregues una nueva categoría a ese
// archivo, esta página de detalle se generará sola, sin código adicional.
export function generateStaticParams() {
  return products.map((p) => ({ categoria: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { categoria: string };
}): Metadata {
  const product = getProductBySlug(params.categoria);
  if (!product) return {};
  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default function ProductoDetallePage({
  params,
}: {
  params: { categoria: string };
}) {
  const product = getProductBySlug(params.categoria);
  if (!product) notFound();

  const otherProducts = products.filter((p) => p.slug !== product.slug);
  const subject = `Solicitud de información — ${product.name}`;
  const body = `Hola SIERRAX, quisiera más información sobre: ${product.name}.`;

  return (
    <>
      <section className="bg-charcoal-radial pb-16 pt-36 sm:pb-20 sm:pt-40">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="flex flex-col gap-5">
              <Link
                href="/productos"
                className="inline-flex w-fit items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.2em] text-accent-light"
              >
                ← Volver al catálogo
              </Link>
              <h1 className="font-heading text-4xl font-bold uppercase leading-tight tracking-tightest2 text-white sm:text-5xl">
                {product.name}
              </h1>
              <p className="font-body text-base leading-relaxed text-white/70 sm:text-lg">
                {product.longDescription}
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/contacto?producto=${encodeURIComponent(product.name)}`}
                  className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-3.5 font-body text-sm font-semibold uppercase tracking-wide text-white shadow-subtle transition-all duration-200 hover:bg-accent-light hover:shadow-card-hover"
                >
                  Solicitar información
                </Link>
                <a
                  href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(
                    subject
                  )}&body=${encodeURIComponent(body)}`}
                  className="inline-flex items-center justify-center rounded-md border border-white/25 px-6 py-3.5 font-body text-sm font-semibold uppercase tracking-wide text-white transition-colors duration-200 hover:border-white"
                >
                  Escribir por correo
                </a>
              </div>
            </div>
          </Reveal>
          <Reveal delayMs={100}>
            <div className="relative aspect-square w-full overflow-hidden rounded-xl2 shadow-dark-card">
              <Image
                src={product.image}
                alt={product.imageAlt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                style={product.imagePosition ? { objectPosition: product.imagePosition } : undefined}
                className="object-cover"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      {otherProducts.length > 0 && (
        <section className="bg-paper py-16 sm:py-20">
          <Container>
            <h2 className="font-heading text-2xl font-bold uppercase tracking-tight text-ink">
              Otras categorías
            </h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {otherProducts.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/productos/${p.slug}`}
                    className="inline-flex items-center rounded-full border border-line bg-mist px-4 py-2 font-body text-sm text-ink-soft transition-colors hover:border-ink/30 hover:text-ink"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  );
}
