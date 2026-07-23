"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import Container from "./Container";
import { NAV_LINKS } from "@/lib/constants";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cierra el menú móvil al cambiar de página
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-line bg-paper/95 shadow-subtle backdrop-blur-md"
          : "border-transparent bg-paper/80 backdrop-blur-sm"
      }`}
    >
      <Container>
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="shrink-0" aria-label="SIERRAX — Inicio">
            <Logo className="h-8 w-auto sm:h-9" />
          </Link>

          <nav
            className="hidden items-center gap-9 lg:flex"
            aria-label="Navegación principal"
          >
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`link-underline font-body text-[13px] font-semibold uppercase tracking-[0.08em] transition-colors duration-200 ${
                    active ? "text-ink" : "text-ink-soft hover:text-ink"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Link
              href="/contacto"
              className="inline-flex items-center justify-center rounded-md bg-accent px-5 py-2.5 font-body text-[13px] font-semibold uppercase tracking-wide text-white shadow-subtle transition-all duration-200 hover:bg-accent-light hover:shadow-card"
            >
              Solicitar cotización
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink lg:hidden"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
              {menuOpen ? (
                <path
                  d="M6 6L20 20M20 6L6 20"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              ) : (
                <>
                  <path d="M4 7H22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M4 13H22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M4 19H22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </div>
      </Container>

      {/* Menú móvil */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-line bg-paper transition-[max-height] duration-300 ease-in-out lg:hidden ${
          menuOpen ? "max-h-[26rem]" : "max-h-0"
        }`}
      >
        <Container>
          <nav
            className="flex flex-col gap-1 py-4"
            aria-label="Navegación móvil"
          >
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-md px-3 py-3 font-body text-base font-medium uppercase tracking-wide transition-colors ${
                    active
                      ? "bg-mist text-ink"
                      : "text-ink-soft hover:bg-mist hover:text-ink"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contacto"
              className="mt-3 inline-flex items-center justify-center rounded-md bg-accent px-5 py-3 font-body text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-accent-light"
            >
              Solicitar cotización
            </Link>
          </nav>
        </Container>
      </div>
    </header>
  );
}
