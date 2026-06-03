import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { brands, categories, navItems } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="border-t bg-graphite text-white">
      <div className="container grid gap-10 py-14 lg:grid-cols-[1.3fr_.8fr_.8fr_1fr]">
        <div>
          <div className="font-display text-3xl">Aurum Surface Studio</div>
          <p className="mt-4 max-w-sm text-sm leading-7 text-white/68">
            Premium architectural surfaces, sanitaryware, fittings and modular kitchen systems for luxury homes and B2B retail supply.
          </p>
          <Button className="mt-6" variant="whatsapp" asChild>
            <a href={buildWhatsAppUrl("Hello, please share your latest premium catalog and dealer terms.")} target="_blank" rel="noreferrer">
              <MessageCircle className="h-4 w-4" />
              WhatsApp Catalog
            </a>
          </Button>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-stonegold">Pages</h3>
          <div className="mt-4 grid gap-3">
            {navItems.map((item) => (
              <Link key={item.href} className="text-sm text-white/70 transition hover:text-white" href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-stonegold">Collections</h3>
          <div className="mt-4 grid gap-3">
            {categories.slice(0, 5).map((item) => (
              <Link key={item.title} className="text-sm text-white/70 transition hover:text-white" href={item.href}>
                {item.title}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-stonegold">Showroom</h3>
          <div className="mt-4 grid gap-4 text-sm text-white/70">
            <p className="flex gap-3">
              <MapPin className="mt-1 h-4 w-4 text-stonegold" />
              18, Design District, MG Road, New Delhi 110030
            </p>
            <p className="flex gap-3">
              <Phone className="h-4 w-4 text-stonegold" />
              +91 98765 43210
            </p>
            <p className="flex gap-3">
              <Mail className="h-4 w-4 text-stonegold" />
              trade@aurumsurface.in
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="container flex flex-col gap-3 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <span>© 2026 Aurum Surface Studio. Frontend demo for Vercel deployment.</span>
          <span>{brands.length}+ curated premium brand partnerships</span>
        </div>
      </div>
    </footer>
  );
}
