import { ArrowUpRight, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";
import { buildWhatsAppUrl, productEnquiryMessage } from "@/lib/whatsapp";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group overflow-hidden rounded-lg border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-luxe">
      <Link href={`/products/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden bg-muted">
        <Image
          src={product.image}
          alt={product.name}
          fill
          loading="eager"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
        <Badge className="absolute left-4 top-4 bg-background/80 backdrop-blur">{product.category}</Badge>
      </Link>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-xl leading-tight">{product.name}</h3>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{product.sku}</p>
          </div>
          <span className="rounded-full border px-3 py-1 text-xs text-primary">{product.priceRange}</span>
        </div>
        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-muted-foreground">Finish</dt>
            <dd className="font-medium">{product.finish}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Size</dt>
            <dd className="font-medium">{product.size}</dd>
          </div>
        </dl>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <Button variant="outline" asChild>
            <Link href={`/products/${product.slug}`}>
              Details <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="whatsapp" asChild>
            <a href={buildWhatsAppUrl(productEnquiryMessage(product.name, product.sku))} target="_blank" rel="noreferrer">
              <MessageCircle className="h-4 w-4" />
              Enquiry
            </a>
          </Button>
        </div>
      </div>
    </article>
  );
}
