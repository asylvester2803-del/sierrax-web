import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import SectorCard from "@/components/SectorCard";
import Reveal from "@/components/Reveal";
import { sectors } from "@/data/sectors";

export const metadata: Metadata = {
  title: "Sectores",
  description:
    "SIERRAX atiende a los sectores de minería, pesca, agro e industria y manufactura en Perú con productos industriales seleccionados.",
};

// Igual que /productos: esta página recorre src/data/sectors.ts. Agregar un
// sector nuevo es agregar un objeto a ese arreglo.
export default function SectoresPage() {
  const featured = sectors.filter((s) => s.featured);
  const secondary = sectors.filter((s) => !s.featured);

  return (
    <>
      <PageHero
        eyebrow="Sectores"
        title="Sectores que impulsamos"
        description="Atendemos a operaciones que exigen productos confiables y un acompañamiento cercano en cada etapa del proceso de compra."
      />

      <section className="bg-paper py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((sector, i) => (
              <Reveal key={sector.slug} delayMs={i * 100}>
                <SectorCard sector={sector} />
              </Reveal>
            ))}
          </div>

          {secondary.length > 0 && (
            <div className="mt-20">
              <h2 className="font-heading text-xl font-bold uppercase tracking-tight text-ink">
                También atendemos
              </h2>
              <div className="mt-7 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {secondary.map((sector, i) => (
                  <Reveal key={sector.slug} delayMs={i * 100}>
                    <SectorCard sector={sector} />
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
