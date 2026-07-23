import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description: "Aviso de privacidad de SIERRAX sobre el tratamiento de datos personales.",
};

// NOTA: este es un texto base genérico para lanzar el sitio. Antes de operar
// formalmente, se recomienda que un abogado lo revise y lo adapte a la Ley
// N° 29733 (Ley de Protección de Datos Personales del Perú) y a la operación
// real de SIERRAX.
export default function PrivacidadPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Aviso de privacidad"
        description="Cómo tratamos la información que nos compartes a través de este sitio web."
      />
      <section className="bg-paper py-20 sm:py-24">
        <Container className="max-w-3xl">
          <div className="flex flex-col gap-6 font-body text-sm leading-relaxed text-ink-soft">
            <p>
              En {COMPANY.name} recopilamos los datos personales que
              proporcionas voluntariamente a través de nuestro formulario de
              cotización (nombre, empresa, correo, teléfono, ciudad, sector,
              producto de interés, cantidad aproximada y mensaje) con la
              única finalidad de responder a tu solicitud, brindarte
              asesoría comercial y hacer seguimiento a tu requerimiento.
            </p>
            <p>
              No compartimos tus datos personales con terceros ajenos a{" "}
              {COMPANY.name}, salvo obligación legal. Conservamos la
              información solo durante el tiempo necesario para atender tu
              solicitud y mantener una relación comercial contigo.
            </p>
            <p>
              Puedes solicitar en cualquier momento el acceso, la
              rectificación o la eliminación de tus datos personales
              escribiéndonos a{" "}
              <a href={`mailto:${COMPANY.email}`} className="text-ink underline underline-offset-4 hover:text-accent">
                {COMPANY.email}
              </a>
              .
            </p>
            <p className="text-ink-faint">
              Este documento es un texto base y será actualizado conforme{" "}
              {COMPANY.name} formalice sus políticas internas de protección
              de datos.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
