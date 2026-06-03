import type { Metadata } from "next";
import { Download, MessageCircle, Ruler, Sparkles } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GalleryModal } from "@/components/gallery-modal";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProductBySlug, getRelatedProducts, products } from "@/data/site";
import { buildWhatsAppUrl, productEnquiryMessage } from "@/lib/whatsapp";

type ProductDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found"
    };
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.image, alt: product.name }]
    }
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product);

  return (
    <>
      <section className="pt-28">
        <div className="container grid gap-10 py-12 lg:grid-cols-[1.05fr_.95fr] lg:items-start">
          <GalleryModal images={product.gallery} title={product.name} />
          <div className="lg:sticky lg:top-28">
            <Badge>{product.category}</Badge>
            <h1 className="heading-balance mt-5 font-display text-4xl leading-tight md:text-6xl">{product.name}</h1>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">{product.description}</p>
            <div className="mt-6 grid gap-4 rounded-lg border bg-card p-5 shadow-sm sm:grid-cols-2">
              <Spec label="SKU" value={product.sku} />
              <Spec label="Brand" value={product.brand} />
              <Spec label="Finish" value={product.finish} />
              <Spec label="Size" value={product.size} />
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" variant="whatsapp" asChild>
                <a href={buildWhatsAppUrl(productEnquiryMessage(product.name, product.sku))} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Enquiry
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="/catalog-aurum-demo.pdf" download>
                  <Download className="h-4 w-4" />
                  Download Catalog
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-marble-soft">
        <div className="container grid gap-8 lg:grid-cols-3">
          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <Sparkles className="h-8 w-8 text-primary" />
            <h2 className="mt-4 font-display text-2xl">Features</h2>
            <ul className="mt-5 grid gap-3 text-sm text-muted-foreground">
              {product.features.map((feature) => (
                <li key={feature} className="rounded-md bg-muted/50 px-4 py-3">
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <Ruler className="h-8 w-8 text-primary" />
            <h2 className="mt-4 font-display text-2xl">Available Sizes</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {product.availableSizes.map((size) => (
                <span className="rounded-full border bg-background px-4 py-2 text-sm" key={size}>
                  {size}
                </span>
              ))}
            </div>
            <h3 className="mt-7 font-semibold">Finish Options</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.finishOptions.map((finish) => (
                <span className="rounded-full bg-primary/10 px-4 py-2 text-sm text-primary" key={finish}>
                  {finish}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-lg border bg-card p-6 shadow-sm">
            <h2 className="font-display text-2xl">Specifications</h2>
            <dl className="mt-5 grid gap-4">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div className="flex justify-between gap-5 border-b pb-3 text-sm" key={key}>
                  <dt className="text-muted-foreground">{key}</dt>
                  <dd className="text-right font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Related Products" title="Continue the specification journey." />
            <Button variant="outline" asChild>
              <Link href="/products">Back to Products</Link>
            </Button>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <ProductCard product={item} key={item.id} />
            ))}
          </div>
        </div>
      </section>

      <div className="fixed inset-x-4 bottom-4 z-40 md:hidden">
        <Button className="w-full" size="lg" variant="whatsapp" asChild>
          <a href={buildWhatsAppUrl(productEnquiryMessage(product.name, product.sku))} target="_blank" rel="noreferrer">
            <MessageCircle className="h-4 w-4" />
            WhatsApp Enquiry
          </a>
        </Button>
      </div>
    </>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{label}</dt>
      <dd className="mt-1 font-medium">{value}</dd>
    </div>
  );
}
