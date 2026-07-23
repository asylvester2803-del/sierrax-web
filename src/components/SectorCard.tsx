import Image from "next/image";
import Link from "next/link";
import Icon from "./icons";
import type { Sector } from "@/data/sectors";

export default function SectorCard({ sector }: { sector: Sector }) {
  return (
    <Link
      href={`/sectores/${sector.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-xl2 bg-paper shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card-hover"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-charcoal">
        <Image
          src={sector.image}
          alt={sector.imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/10 to-transparent transition-opacity duration-500 group-hover:from-charcoal/95" />

        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-8">
          <h3 className="font-heading text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
            {sector.name}
          </h3>
          <p className="max-w-[26rem] font-body text-sm leading-relaxed text-white/75">
            {sector.shortDescription}
          </p>
          <span className="link-underline mt-1 inline-flex w-fit items-center gap-2 font-body text-sm font-semibold text-white">
            Conocer soluciones
            <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
