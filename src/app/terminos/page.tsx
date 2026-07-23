import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: "Términos y condiciones de uso del sitio web de SIERRAX.",
};

// NOTA: texto base genérico. Recomendamos revisión legal antes de operar
// formalmente, especialmente si en el futuro se habilita venta en línea.
export default function TerminosPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Términos y condiciones"
        description="Condiciones generales de uso de este sitio web."
      />
      <section className="bg-paper py-20 sm:py-24">
        <Container className="max-w-3xl">
          <div className="flex flex-col gap-6 font-body text-sm leading-relaxed text-ink-soft">
            <p>
              Este sitio web es operado por {COMPANY.name} ({COMPANY.legalCountry}).
              Al navegar en {COMPANY.domain} aceptas estos términos generales
              de uso.
            </p>
            <p>
              La información publicada sobre productos y categorías tiene
              fines informativos y comerciales. Las especificaciones
              técnicas, medidas, certificaciones, marcas y disponibilidad se
              confirman directamente con nuestro equipo comercial antes de
              cerrar cualquier pedido.
            </p>
            <p>
              El envío del formulario de cotización no constituye una compra
              ni una orden de pedido: es una solicitud de información que
              será atendida por nuestro equipo comercial.
            </p>
            <p>
              {COMPANY.name} podrá actualizar estos términos conforme
              evolucione su catálogo y sus operaciones. Cualquier cambio
              relevante será reflejado en esta misma página.
            </p>
            <p className="text-ink-faint">
              Para consultas sobre estos términos, escríbenos a{" "}
              <a href={`mailto:${COMPANY.email}`} className="text-ink underline underline-offset-4 hover:text-accent">
                {COMPANY.email}
              </a>
              .
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
