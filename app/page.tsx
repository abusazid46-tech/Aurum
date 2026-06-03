import { ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { AnimatedSection } from "@/components/animated-section";
import { BrandSlider } from "@/components/brand-slider";
import { CategoryCard } from "@/components/category-card";
import { FeaturedCarousel } from "@/components/featured-carousel";
import { HomeHero } from "@/components/home-hero";
import { SectionHeading } from "@/components/section-heading";
import { TestimonialsSlider } from "@/components/testimonials-slider";
import { Button } from "@/components/ui/button";
import { categories, products, testimonials, whyChooseUs } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <AnimatedSection>
        <div className="container">
          <SectionHeading
            eyebrow="Product Categories"
            title="Curated collections for every premium interior surface."
            description="From large-format slabs to modular kitchens, each category is presented for architects, retailers and high-value residential projects."
            align="center"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard key={category.title} category={category} />
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-marble-soft">
        <div className="container">
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Featured Collections"
              title="Signature finishes selected for high-impact spaces."
              description="Large visuals, tactile finishes and dealer-ready SKU details for quick specification."
            />
            <Button variant="outline" asChild>
              <Link href="/products">
                View All Products <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <FeaturedCarousel products={products.slice(0, 6)} />
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <div className="container">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="A polished supply experience for luxury interior businesses."
            description="Built for repeat retailer enquiries, project supply and premium brand confidence."
            align="center"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((feature) => (
              <div key={feature.title} className="rounded-lg border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-luxe">
                <feature.icon className="h-9 w-9 text-primary" />
                <h3 className="mt-5 font-display text-2xl">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-graphite text-white">
        <div className="container grid gap-10 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Retailer B2B"
              title="Dealer pricing, bulk quotations and WhatsApp ordering in one premium flow."
              description="Register interest, shortlist products, request availability and receive fast quotations for counter sales or project supply."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {["Retailer registration", "Bulk ordering", "Dealer pricing", "Fast quotation"].map((item) => (
                <div key={item} className="rounded-lg border border-white/10 bg-white/5 p-4 text-sm font-semibold">
                  {item}
                </div>
              ))}
            </div>
            <Button className="mt-8 animate-float" size="lg" variant="whatsapp" asChild>
              <a href={buildWhatsAppUrl("Hello, I want to register as a retailer and place a bulk order enquiry.")} target="_blank" rel="noreferrer">
                <MessageCircle className="h-4 w-4" />
                Order via WhatsApp
              </a>
            </Button>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 p-6 shadow-glow">
            <div className="grid gap-4">
              {[
                ["01", "Share category and quantity"],
                ["02", "Receive dealer pricing"],
                ["03", "Confirm stock and delivery"],
                ["04", "Dispatch for retailer or project site"]
              ].map(([step, text]) => (
                <div key={step} className="flex items-center gap-5 rounded-md bg-white/7 p-5">
                  <span className="font-display text-3xl text-stonegold">{step}</span>
                  <span className="text-white/78">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <div className="container">
          <SectionHeading eyebrow="Testimonials" title="Trusted by dealers, designers and architects." align="center" />
          <div className="mt-10">
            <TestimonialsSlider testimonials={testimonials} />
          </div>
        </div>
      </AnimatedSection>

      <BrandSlider />

      <section className="bg-marble-soft py-20">
        <div className="container">
          <div className="rounded-lg bg-noir-panel p-8 text-white shadow-luxe md:p-14">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-stonegold">Final CTA</p>
              <h2 className="mt-4 font-display text-4xl leading-tight md:text-6xl">Transform Spaces with Premium Designs</h2>
              <p className="mt-5 text-white/70">Explore collections or start a retailer enquiry with curated product support.</p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild>
                <Link href="/products">Explore Collections</Link>
              </Button>
              <Button variant="whatsapp" asChild>
                <a href={buildWhatsAppUrl("Hello, I want to transform a space with premium design collections.")} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  Start Enquiry
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
