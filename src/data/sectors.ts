/**
 * -----------------------------------------------------------------------
 * SECTORES QUE ATIENDE SIERRAX
 * -----------------------------------------------------------------------
 * Para AGREGAR UN NUEVO SECTOR en el futuro, solo añade un nuevo objeto
 * a este arreglo. La página /sectores y las páginas de detalle
 * /sectores/[slug] se generan automáticamente a partir de esta lista,
 * sin necesidad de crear archivos nuevos ni tocar componentes.
 *
 * "featured: true" hace que el sector aparezca como tarjeta principal
 * en la home y en el listado de /sectores. Los sectores con
 * featured: false se muestran como mención secundaria (p. ej. Industria
 * y manufactura), tal como se definió para el lanzamiento de SIERRAX.
 *
 * SOBRE LAS IMÁGENES: los 4 sectores ya usan fotografías reales en
 * /public/images/sectors/.
 * -----------------------------------------------------------------------
 */

export type Sector = {
  slug: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  image: string;
  imageAlt: string;
  featured: boolean;
};

export const sectors: Sector[] = [
  {
    slug: "mineria",
    name: "Minería",
    shortDescription:
      "Productos y soluciones preparados para responder a las exigencias de las operaciones mineras, priorizando resistencia, seguridad y continuidad operativa.",
    longDescription:
      "Trabajamos para acompañar a operaciones mineras que requieren productos capaces de responder a condiciones exigentes, priorizando la resistencia, la seguridad y la continuidad de cada operación. A medida que ampliemos nuestro catálogo, iremos sumando soluciones específicas para los distintos procesos del sector.",
    image: "/images/sectors/sector-mineria.jpg",
    imageAlt: "Vista aérea de una mina a cielo abierto con camión minero en la vía de acceso",
    featured: true,
  },
  {
    slug: "pesca",
    name: "Pesca",
    shortDescription:
      "Equipos y suministros confiables para embarcaciones, plantas de procesamiento y operaciones vinculadas al sector pesquero.",
    longDescription:
      "Acompañamos a embarcaciones, plantas de procesamiento y operaciones vinculadas al sector pesquero con productos pensados para la confiabilidad y la continuidad del trabajo diario. Nuestro catálogo para este sector seguirá creciendo con nuevas categorías de suministros.",
    image: "/images/sectors/sector-pesca.jpg",
    imageAlt: "Faena de pesca industrial con red cargada junto a una embarcación",
    featured: true,
  },
  {
    slug: "agro",
    name: "Agro",
    shortDescription:
      "Soluciones industriales para actividades agrícolas y agroindustriales que requieren eficiencia, durabilidad y un rendimiento constante.",
    longDescription:
      "Ofrecemos soluciones industriales pensadas para actividades agrícolas y agroindustriales que requieren eficiencia, durabilidad y un rendimiento constante en el día a día de la operación. Con el tiempo incorporaremos más categorías dedicadas a este sector.",
    image: "/images/sectors/sector-agro.jpg",
    imageAlt: "Maquinaria agrícola cosechando en un campo de cultivo",
    featured: true,
  },
  {
    slug: "industria-manufactura",
    name: "Industria y manufactura",
    shortDescription:
      "También acompañamos a empresas de industria y manufactura con productos industriales seleccionados para sus procesos productivos.",
    longDescription:
      "Además de nuestros sectores principales, acompañamos a empresas de industria y manufactura que requieren productos industriales confiables para sus procesos productivos. Es un sector en el que seguiremos ampliando nuestra oferta.",
    image: "/images/sectors/sector-industria.jpg",
    imageAlt: "Interior de planta industrial con bobinas de acero y operarios",
    featured: false,
  },
];

export function getSectorBySlug(slug: string): Sector | undefined {
  return sectors.find((s) => s.slug === slug);
}
