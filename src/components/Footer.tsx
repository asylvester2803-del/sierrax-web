import Link from "next/link";
import Logo from "./Logo";
import Container from "./Container";
import { COMPANY, NAV_LINKS, buildWhatsAppLink } from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal">
      <Container className="py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-5">
            {/* Se usa el logo original tal cual, sin filtros de color: ya se ve
                bien sobre negro porque conserva sus tonos metálicos y el acento rojo. */}
            <Logo className="h-9 w-auto" />
            <p className="max-w-xs font-body text-sm leading-relaxed text-white/55">
              {COMPANY.description}
            </p>
          </div>

          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-white/80">
              Navegación
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-white/55 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-white/80">
              Contacto
            </h3>
            <ul className="mt-5 flex flex-col gap-3 font-body text-sm text-white/55">
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="transition-colors hover:text-white"
                >
                  {COMPANY.email}
                </a>
              </li>
              <li>{COMPANY.domain}</li>
              <li>
                <a
                  href={buildWhatsAppLink("Hola SIERRAX, quisiera más información.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  Contáctanos por WhatsApp
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-white/80">
              Legal
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              <li>
                <Link
                  href="/privacidad"
                  className="font-body text-sm text-white/55 transition-colors hover:text-white"
                >
                  Aviso de privacidad
                </Link>
              </li>
              <li>
                <Link
                  href="/terminos"
                  className="font-body text-sm text-white/55 transition-colors hover:text-white"
                >
                  Términos y condiciones
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-white/10 pt-7 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {COMPANY.name}. Todos los derechos reservados.
          </p>
          <p>Perú — Importación y distribución de productos industriales.</p>
        </div>
      </Container>
    </footer>
  );
}
