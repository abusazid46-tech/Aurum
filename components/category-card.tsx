import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/types";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link href={category.href} className="group relative min-h-[340px] overflow-hidden rounded-lg bg-graphite shadow-luxe">
      <Image
        src={category.image}
        alt={category.title}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover opacity-80 transition duration-700 group-hover:scale-110 group-hover:opacity-95"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className="font-display text-3xl">{category.title}</h3>
            <p className="mt-3 max-w-xs text-sm leading-6 text-white/74">{category.description}</p>
          </div>
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10 backdrop-blur transition group-hover:bg-white group-hover:text-graphite">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
