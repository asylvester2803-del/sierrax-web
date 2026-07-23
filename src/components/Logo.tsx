import Image from "next/image";

/**
 * Logo real de SIERRAX (archivo original proporcionado por el cliente).
 * Se conserva exactamente igual: misma tipografía, proporciones, colores y
 * detalles. Lo único que se hizo fue recortar el margen en blanco excedente
 * y quitar el fondo blanco plano original para que se vea bien tanto sobre
 * fondo claro (header) como sobre fondo negro (footer). El archivo base
 * está en /public/images/logo/sierrax-logo.png; el original sin tocar
 * (tal como fue entregado) se conserva en
 * /public/images/logo/sierrax-logo-original.jpg por si necesitas volver a
 * procesarlo.
 */
export default function Logo({ className = "h-9 w-auto" }: { className?: string }) {
  return (
    <Image
      src="/images/logo/sierrax-logo.png"
      alt="SIERRAX"
      width={500}
      height={100}
      priority
      className={className}
    />
  );
}
