import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import QuoteForm from "@/components/QuoteForm";
import { COMPANY, buildWhatsAppLink } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Solicita una cotización a SIERRAX o contáctanos por correo o WhatsApp. Te ayudamos a encontrar el producto industrial adecuado para tu operación.",
};

export default function ContactoPage({
  searchParams,
}: {
  searchParams: { sector?: string; producto?: string };
}) {
  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title="Solicita tu cotización"
        description="Completa el formulario o escríbenos directamente por correo o WhatsApp. Te responderemos a la brevedad para ayudarte a encontrar la solución adecuada."
      />

      <section className="bg-paper py-20 sm:py-28">
        <Container className="grid grid-cols-1 gap-14 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <QuoteForm
              initialSector={searchParams.sector || ""}
              initialProduct={searchParams.producto || ""}
            />
          </div>

          <aside className="flex flex-col gap-6">
            <div className="rounded-xl2 bg-mist p-7 shadow-card">
              <h2 className="font-heading text-lg font-bold uppercase tracking-tight text-ink">
                Contacto directo
              </h2>
              <dl className="mt-5 flex flex-col gap-4 font-body text-sm text-ink-soft">
                <div>
                  <dt className="text-ink-faint">Correo comercial</dt>
                  <dd>
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="text-ink transition-colors hover:text-accent"
                    >
                      {COMPANY.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-faint">WhatsApp</dt>
                  <dd>
                    <a
                      href={buildWhatsAppLink("Hola SIERRAX, quisiera más información.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink transition-colors hover:text-accent"
                    >
                      Escribir por WhatsApp
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-faint">Sitio web</dt>
                  <dd>{COMPANY.domain}</dd>
                </div>
                <div>
                  <dt className="text-ink-faint">País</dt>
                  <dd>{COMPANY.legalCountry} — cobertura nacional</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-xl2 bg-mist p-7 shadow-card">
              <h2 className="font-heading text-lg font-bold uppercase tracking-tight text-ink">
                ¿Qué pasa después?
              </h2>
              <p className="mt-3 font-body text-sm leading-relaxed text-ink-soft">
                Revisamos tu solicitud y te contactamos por correo o teléfono
                para entender mejor tu necesidad y proponerte la mejor
                solución disponible.
              </p>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
