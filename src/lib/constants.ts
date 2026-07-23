/**
 * -----------------------------------------------------------------------
 * CONSTANTES GLOBALES DE SIERRAX
 * -----------------------------------------------------------------------
 * Edita este archivo para actualizar datos de contacto de toda la web.
 * Todos los componentes importan estos valores: un solo lugar de cambio.
 * -----------------------------------------------------------------------
 */

export const COMPANY = {
  name: "SIERRAX",
  legalCountry: "Perú",
  domain: "sierrax.com.pe",
  email: "ventas@sierrax.com.pe",
  siteUrl: "https://sierrax.com.pe",
  description:
    "SIERRAX importa y distribuye productos, herramientas, equipos y suministros industriales para los sectores de minería, pesca, agro e industria en Perú.",
};

/**
 * NÚMERO DE WHATSAPP — REEMPLAZAR ANTES DE PUBLICAR
 * Formato requerido: código de país + número, solo dígitos, sin "+", sin espacios.
 * Ejemplo Perú: "51987654321"
 */
export const WHATSAPP_NUMBER = "51972177918";

/**
 * Endpoint del formulario de cotización.
 * Vacío por defecto: el formulario funciona en modo "sin backend" (usa mailto y WhatsApp).
 * Cuando tengas una cuenta de Formspree, Resend o una API propia, coloca la URL aquí
 * o mejor aún, defínela como variable de entorno NEXT_PUBLIC_FORM_ENDPOINT en Vercel.
 * Ejemplo Formspree: "https://formspree.io/f/xxxxxxx"
 */
export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";

export function buildWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

export function buildMailtoLink(subject: string, body: string): string {
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);
  return `mailto:${COMPANY.email}?subject=${encodedSubject}&body=${encodedBody}`;
}

export const NAV_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Productos", href: "/productos" },
  { label: "Sectores", href: "/sectores" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Contacto", href: "/contacto" },
];

export const TRUST_ITEMS = [
  "Productos de alto rendimiento",
  "Asesoría especializada",
  "Atención personalizada",
  "Cobertura nacional",
];

// "icon" referencia una clave de src/components/icons.tsx (WhySierrax lee el ícono por nombre).
export const WHY_SIERRAX = [
  {
    icon: "performance",
    title: "Productos de alto rendimiento",
    description:
      "Soluciones enfocadas en durabilidad, eficiencia y continuidad operativa.",
  },
  {
    icon: "import",
    title: "Importación directa",
    description:
      "Trabajamos directamente en la importación de nuestros productos para ofrecer mejores condiciones.",
  },
  {
    icon: "advisory",
    title: "Asesoría especializada",
    description:
      "Orientación comercial para identificar el producto adecuado para cada aplicación.",
  },
  {
    icon: "support",
    title: "Atención personalizada",
    description:
      "Comunicación directa y acompañamiento durante todo el proceso de compra.",
  },
  {
    icon: "coverage",
    title: "Cobertura nacional",
    description:
      "Trabajamos para hacer llegar nuestros productos a operaciones en todo el país.",
  },
];
