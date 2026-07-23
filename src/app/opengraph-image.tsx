import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Imagen Open Graph generada automáticamente (se ve al compartir el link en WhatsApp,
// Facebook, LinkedIn, etc.). No requiere ningún archivo de imagen: se dibuja en cada build.
// Si más adelante prefieres una imagen fotográfica propia, reemplaza este archivo por
// public/images/og/og-image.jpg y actualiza "openGraph.images" en src/app/layout.tsx.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(135deg, #1b1f22 0%, #08090a 70%)",
          color: "#f4f5f6",
        }}
      >
        <div
          style={{
            fontSize: 110,
            fontWeight: 900,
            letterSpacing: -2,
            fontStyle: "italic",
          }}
        >
          SIERRAX
        </div>
        <div style={{ fontSize: 32, color: "#a7adb2", marginTop: 12 }}>
          Soluciones para la industria
        </div>
      </div>
    ),
    { ...size }
  );
}
