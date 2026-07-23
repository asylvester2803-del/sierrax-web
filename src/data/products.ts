/**
 * -----------------------------------------------------------------------
 * CATÁLOGO DE PRODUCTOS DE SIERRAX
 * -----------------------------------------------------------------------
 * Esta lista es la fuente única de verdad del catálogo. La página
 * /productos y cada página de detalle /productos/[slug] se generan
 * automáticamente a partir de este arreglo.
 *
 * PARA AGREGAR UNA NUEVA CATEGORÍA (por ejemplo, dentro de unos meses
 * cuando SIERRAX sume decenas de productos nuevos), copia uno de los
 * objetos de abajo, cambia sus valores y listo: la nueva categoría
 * aparecerá automáticamente en el sitio, con su propia página de detalle,
 * sin tocar ningún componente ni crear archivos nuevos.
 *
 * IMPORTANTE: no se incluyen medidas, certificaciones, marcas
 * representadas, precios ni disponibilidad porque SIERRAX aún no ha
 * proporcionado esos datos reales. Actualiza "longDescription" y agrega
 * un arreglo "specs" cuando tengas la información definitiva.
 *
 * SOBRE LAS IMÁGENES: las 5 categorías ya usan fotografías reales
 * proporcionadas por SIERRAX. En "Hojas de sierra bimetálicas" la foto
 * muestra el logo SIERRAX superpuesto sobre hojas de otro fabricante
 * ("Bahco" / "Made in Sweden" visibles en la base); su uso fue revisado
 * y autorizado expresamente por SIERRAX, así que la imagen se mantiene
 * sin editar ni recortar ese texto.
 * -----------------------------------------------------------------------
 */

export type Product = {
  slug: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  featured: boolean;
};

export const products: Product[] = [
  {
    slug: "hojas-sierra-bimetalicas",
    name: "Hojas de sierra bimetálicas",
    shortDescription:
      "Hojas diseñadas para el corte eficiente de metales, disponibles en diferentes medidas y configuraciones según la aplicación y el equipo del cliente.",
    longDescription:
      "Nuestra categoría principal actual son las hojas de sierra bimetálicas para corte de metal, diseñadas para el corte eficiente de metales y disponibles en diferentes medidas y configuraciones según la aplicación y el equipo del cliente. Cuéntanos tu equipo y tipo de material a cortar, y te ayudamos a identificar la opción adecuada.",
    // Foto proporcionada y autorizada expresamente por SIERRAX. Se usa
    // object-position "bottom" únicamente para que el recorte de la
    // tarjeta (formato 4:3) no toque el texto de la base de las hojas.
    image: "/images/products/producto-hojas-sierra.jpg",
    imageAlt: "Set de hojas de sierra bimetálicas con logo SIERRAX",
    imagePosition: "bottom",
    featured: true,
  },
  {
    slug: "herramientas-de-corte",
    name: "Herramientas de corte",
    shortDescription:
      "Herramientas seleccionadas para distintas necesidades de corte industrial, según la operación y el material de trabajo.",
    longDescription:
      "Estamos ampliando nuestra oferta de herramientas de corte para responder a distintas necesidades industriales. Escríbenos para contarnos qué tipo de corte necesitas realizar y te orientaremos sobre las opciones disponibles a medida que incorporemos esta categoría.",
    image: "/images/products/producto-herramientas-corte.jpg",
    imageAlt: "Amoladora angular cortando una tabla de madera, primer plano",
    featured: true,
  },
  {
    slug: "abrasivos-y-consumibles",
    name: "Abrasivos y consumibles",
    shortDescription:
      "Consumibles industriales pensados para acompañar procesos de desbaste, pulido y preparación de superficies.",
    longDescription:
      "Próximamente incorporaremos una línea de abrasivos y consumibles pensada para acompañar procesos industriales de desbaste, pulido y preparación de superficies. Si tu operación los requiere, contáctanos y te avisaremos apenas estén disponibles.",
    image: "/images/products/producto-abrasivos.jpg",
    imageAlt: "Disco abrasivo cortando metal con proyección de chispas",
    featured: true,
  },
  {
    slug: "seguridad-industrial",
    name: "Seguridad industrial",
    shortDescription:
      "Equipos de protección personal y seguridad pensados para acompañar operaciones industriales exigentes.",
    longDescription:
      "Estamos incorporando una línea de seguridad industrial con equipos de protección personal pensados para acompañar a los equipos de trabajo en operaciones exigentes. Cuéntanos qué necesitas y te avisaremos apenas esté disponible.",
    image: "/images/products/producto-seguridad.jpg",
    imageAlt: "Trabajador usando casco, lentes y guantes de seguridad industrial",
    featured: true,
  },
  {
    slug: "equipos-y-accesorios-industriales",
    name: "Equipos y accesorios industriales",
    shortDescription:
      "Equipos y accesorios complementarios para distintas operaciones industriales, seleccionados según cada necesidad.",
    longDescription:
      "Estamos trabajando en incorporar equipos y accesorios industriales complementarios a nuestro catálogo, seleccionados según las necesidades reales de cada operación. Cuéntanos qué equipo buscas y te mantendremos informado sobre su disponibilidad.",
    image: "/images/products/producto-equipos.jpg",
    imageAlt: "Nave industrial con tubería de acero apilada y maquinaria",
    featured: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
