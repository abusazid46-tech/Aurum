import type { Metadata } from "next";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { RetailerOrderBuilder } from "@/components/retailer-order-builder";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { retailerBenefits } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Retailer B2B Ordering",
  description: "Dealer pricing, bulk orders, WhatsApp ordering and partnership support for retailers."
};

export default function RetailerOrderingPage() {
  return (
    <>
      <section className="noise relative overflow-hidden bg-graphite pt-32 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1800&q=80')"
          }}
        />
        <div className="container relative z-10 py-20">
          <SectionHeading
            eyebrow="Dealer Portal"
            title="A premium B2B ordering experience for retailers."
            description="Build a bulk enquiry, share retailer details and open a ready-to-send WhatsApp order message for fast dealer pricing."
          />
          <Button className="mt-8" size="lg" variant="whatsapp" asChild>
            <a href={buildWhatsAppUrl("Hello, I want dealer pricing and B2B partnership details.")} target="_blank" rel="noreferrer">
              <MessageCircle className="h-4 w-4" />
              Talk to B2B Team
            </a>
          </Button>
        </div>
      </section>

      <AnimatedSection>
        <div className="container">
          <SectionHeading
            eyebrow="Retailer Benefits"
            title="Everything a premium dealer needs for faster sales."
            description="Clear pricing, stock depth, bulk support and delivery coordination for recurring retail requirements."
            align="center"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {retailerBenefits.map((benefit) => (
              <div className="rounded-lg border bg-card p-6 shadow-sm" key={benefit.title}>
                <benefit.icon className="h-9 w-9 text-primary" />
                <h3 className="mt-5 font-display text-2xl">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <section className="section-pad bg-marble-soft">
        <div className="container">
          <SectionHeading
            eyebrow="Bulk Order Process"
            title="From enquiry cart to quotation without backend complexity."
            description="This frontend-only demo generates a structured WhatsApp message that can be extended later with a real CRM or dealer portal."
          />
          <div className="mt-10">
            <RetailerOrderBuilder />
          </div>
        </div>
      </section>

      <AnimatedSection>
        <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Business Partnership"
              title="Built for dealers, project suppliers and design studios."
              description="Aurum supports sampling, catalog sharing, product training and delivery planning for retailers who want a premium counter experience."
            />
          </div>
          <div className="grid gap-4">
            {["Dealer pricing information", "Bulk stock coordination", "Delivery network support", "Catalog and sample assistance"].map((item) => (
              <div className="flex items-center gap-4 rounded-lg border bg-card p-5 shadow-sm" key={item}>
                <CheckCircle2 className="h-6 w-6 text-primary" />
                <span className="font-semibold">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
