import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact showroom, send enquiry, view business hours and WhatsApp the Aurum team."
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-noir-panel pt-32 text-white">
        <div className="container py-20">
          <SectionHeading
            eyebrow="Contact"
            title="Visit the showroom or send a premium enquiry."
            description="Connect for product catalogs, retailer pricing, bulk orders or architectural project support."
          />
        </div>
      </section>
      <section className="section-pad">
        <div className="container grid gap-10 lg:grid-cols-[1fr_.9fr]">
          <form className="rounded-lg border bg-card p-6 shadow-luxe">
            <h2 className="font-display text-3xl">Enquiry Form</h2>
            <div className="mt-6 grid gap-4">
              <Input placeholder="Name" />
              <Input placeholder="Phone" />
              <Input placeholder="Email" />
              <Input placeholder="Requirement type" />
              <Textarea placeholder="Tell us about your product or retailer requirement" />
              <Button type="button" size="lg">
                Submit Enquiry
              </Button>
            </div>
          </form>

          <div className="grid gap-5">
            <div className="rounded-lg border bg-card p-6 shadow-sm">
              <h2 className="font-display text-3xl">Showroom Details</h2>
              <div className="mt-6 grid gap-4 text-sm text-muted-foreground">
                <p className="flex gap-3">
                  <MapPin className="mt-1 h-5 w-5 text-primary" />
                  18, Design District, MG Road, New Delhi 110030
                </p>
                <p className="flex gap-3">
                  <Phone className="h-5 w-5 text-primary" />
                  +91 98765 43210
                </p>
                <p className="flex gap-3">
                  <Mail className="h-5 w-5 text-primary" />
                  trade@aurumsurface.in
                </p>
                <p className="flex gap-3">
                  <Clock className="h-5 w-5 text-primary" />
                  Mon-Sat, 10:00 AM to 8:00 PM
                </p>
              </div>
              <Button className="mt-6" variant="whatsapp" asChild>
                <a href={buildWhatsAppUrl("Hello, I want to contact Aurum Surface Studio.")} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp CTA
                </a>
              </Button>
            </div>
            <div className="grid min-h-80 place-items-center rounded-lg border bg-[linear-gradient(135deg,#e8e1d4,#faf8f2)] p-6 text-center shadow-sm">
              <div>
                <MapPin className="mx-auto h-10 w-10 text-primary" />
                <h3 className="mt-4 font-display text-2xl">Google Maps Placeholder</h3>
                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                  Replace this block with an embedded Google Maps iframe when the final showroom location is confirmed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
