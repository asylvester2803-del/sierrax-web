import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Productos",
  description:
    "Conoce el catálogo de productos industriales de SIERRAX: hojas de sierra bimetálicas, herramientas de corte, abrasivos, seguridad industrial y equipos y accesorios industriales.",
};

// Esta página lista TODO el arreglo "products" definido en src/data/products.ts.
// Para agregar una nueva categoría de producto en el futuro, agrega un objeto
// nuevo en ese archivo: aparecerá aquí y en su propia página de detalle
// automáticamente, sin tocar este componente.
export default function ProductosPage() {
  return (
    <>
      <PageHero
        eyebrow="Catálogo"
        title="Soluciones para cada operación"
        description="SIERRAX inicia operaciones con hojas de sierra bimetálicas y sumará progresivamente nuevas categorías de productos, herramientas, equipos y suministros industriales."
      />

      <section className="bg-paper py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, i) => (
              <Reveal key={product.slug} delayMs={i * 80}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>

          <Reveal delayMs={320}>
            <p className="mt-16 max-w-2xl font-body text-sm leading-relaxed text-ink-faint">
              Estamos ampliando nuestro catálogo constantemente. Si buscas un
              producto industrial que no ves aquí todavía, escríbenos y te
              ayudamos a encontrar una solución.
            </p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
