/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Los formatos modernos reducen el peso de las imágenes reales que reemplacen los placeholders.
    formats: ["image/avif", "image/webp"],
    // Permite mostrar los placeholders .svg incluidos por defecto. Una vez que reemplaces
    // los placeholders por fotografías .jpg/.png reales, puedes quitar esta línea si lo prefieres.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
