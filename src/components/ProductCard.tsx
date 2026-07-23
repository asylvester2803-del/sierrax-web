import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-xl2 bg-paper shadow-card ring-1 ring-line transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(min-width: 1024px) 22vw, 100vw"
          style={product.imagePosition ? { objectPosition: product.imagePosition } : undefined}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-7">
        <h3 className="font-heading text-lg font-bold uppercase tracking-tight text-ink">
          {product.name}
        </h3>
        <p className="flex-1 font-body text-sm leading-relaxed text-ink-soft">
          {product.shortDescription}
        </p>
        <Link
          href={`/productos/${product.slug}`}
          className="mt-1 inline-flex items-center justify-center rounded-md border border-ink/15 px-4 py-2.5 font-body text-xs font-semibold uppercase tracking-wide text-ink transition-all duration-200 hover:border-accent hover:bg-accent hover:text-white"
        >
          Solicitar información
        </Link>
      </div>
    </div>
  );
}
