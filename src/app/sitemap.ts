import type { MetadataRoute } from "next";
import { COMPANY } from "@/lib/constants";
import { sectors } from "@/data/sectors";
import { products } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/productos", "/sectores", "/nosotros", "/contacto", "/privacidad", "/terminos"];
  const sectorRoutes = sectors.map((s) => `/sectores/${s.slug}`);
  const productRoutes = products.map((p) => `/productos/${p.slug}`);

  return [...staticRoutes, ...sectorRoutes, ...productRoutes].map((path) => ({
    url: `${COMPANY.siteUrl}${path}`,
    lastModified: new Date(),
  }));
}
