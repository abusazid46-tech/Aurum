import type { Metadata } from "next";
import { ProductFilters } from "@/components/product-filters";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Products",
  description: "Explore premium tiles, sanitaryware, bath fittings, modular kitchens, kitchen accessories and marble stone products."
};

export default async function ProductsPage({
  searchParams
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  return (
    <>
      <section className="bg-noir-panel pt-32 text-white">
        <div className="container pb-16 pt-10">
          <SectionHeading
            eyebrow="Product Showcase"
            title="Advanced product discovery for premium interiors."
            description="Filter by category, size, finish, color, price range and brand, then send product enquiries directly to WhatsApp."
          />
        </div>
      </section>
      <section className="section-pad bg-background">
        <ProductFilters initialCategory={category ? decodeURIComponent(category) : undefined} />
      </section>
    </>
  );
}
