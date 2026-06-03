import type { Metadata } from "next";
import Image from "next/image";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "About Us",
  description: "Company story, vision, infrastructure, showroom gallery and team presentation."
};

const gallery = [
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1000&q=80"
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-noir-panel pt-32 text-white">
        <div className="container grid gap-10 py-20 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <SectionHeading
            eyebrow="About Aurum"
            title="A luxury-first surface studio for premium Indian interiors."
            description="Aurum Surface Studio brings together architectural finishes, bathware and modular kitchen systems under a polished retail and B2B supply experience."
          />
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-glow">
            <Image
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80"
              alt="Premium showroom"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <AnimatedSection>
        <div className="container grid gap-8 lg:grid-cols-3">
          {[
            ["Story", "Founded as a premium material destination, Aurum focuses on curated collections that help clients see complete interiors rather than isolated products."],
            ["Vision", "To become the preferred surface and kitchen partner for retailers, designers and architects building high-end residential and hospitality spaces."],
            ["Infrastructure", "A showroom-led display model backed by warehouse planning, sampling, brand support and bulk-order coordination."]
          ].map(([title, text]) => (
            <div className="rounded-lg border bg-card p-6 shadow-sm" key={title}>
              <h2 className="font-display text-3xl">{title}</h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>

      <section className="section-pad bg-marble-soft">
        <div className="container">
          <SectionHeading eyebrow="Showroom Gallery" title="Spaces designed for confident specification." align="center" />
          <div className="mt-12 grid gap-4 md:grid-cols-4">
            {gallery.map((image, index) => (
              <div className="relative aspect-[3/4] overflow-hidden rounded-lg shadow-sm md:first:col-span-2 md:first:aspect-[4/3]" key={image}>
                <Image src={image} alt={`Showroom gallery ${index + 1}`} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <AnimatedSection>
        <div className="container grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <SectionHeading eyebrow="Timeline" title="A steady path from display to distribution." />
          <div className="grid gap-5">
            {[
              ["2018", "Premium tile and sanitaryware showroom launch."],
              ["2020", "Expanded into modular kitchen systems and accessories."],
              ["2023", "B2B retailer supply network strengthened across North India."],
              ["2026", "Digital-first WhatsApp enquiry and dealer ordering experience."]
            ].map(([year, text]) => (
              <div className="grid gap-4 rounded-lg border bg-card p-5 shadow-sm md:grid-cols-[120px_1fr]" key={year}>
                <div className="font-display text-3xl text-primary">{year}</div>
                <p className="text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <section className="section-pad bg-graphite text-white">
        <div className="container">
          <SectionHeading eyebrow="Team" title="Specialists for materials, design and dealer support." align="center" />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              ["Anika Sharma", "Design Director"],
              ["Vikram Sethi", "B2B Sales Lead"],
              ["Meera Kapoor", "Kitchen Systems Consultant"]
            ].map(([name, role]) => (
              <div className="rounded-lg border border-white/10 bg-white/5 p-6 text-center" key={name}>
                <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-stonegold/20 font-display text-3xl text-stonegold">
                  {name.charAt(0)}
                </div>
                <h3 className="mt-5 font-display text-2xl">{name}</h3>
                <p className="mt-2 text-sm text-white/64">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
