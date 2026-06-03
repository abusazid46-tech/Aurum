"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";

export function HomeHero() {
  const stats = [
    ["8K+", "SKU depth"],
    ["48hr", "Fast quotes"],
    ["120+", "Dealer partners"]
  ];

  return (
    <section className="noise relative min-h-[92vh] overflow-hidden bg-graphite pt-20 text-white">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(18,16,14,.88), rgba(18,16,14,.48), rgba(18,16,14,.22)), url('https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=82')"
        }}
      />
      <div className="container relative z-10 flex min-h-[calc(92vh-5rem)] items-center py-16">
        <div className="max-w-4xl">
          <motion.p
            className="text-xs font-semibold uppercase tracking-[0.34em] text-stonegold"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Premium tiles, sanitaryware and modular kitchens
          </motion.p>
          <motion.h1
            className="heading-balance mt-5 font-display text-5xl leading-[0.98] md:text-7xl lg:text-8xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
          >
            Aurum Surface Studio
          </motion.h1>
          <motion.p
            className="mt-6 max-w-2xl text-lg leading-8 text-white/76 md:text-xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2 }}
          >
            Architectural surfaces, bathware and kitchen systems curated for premium homes, designers and retailer bulk supply.
          </motion.p>
          <motion.div
            className="mt-9 flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3 }}
          >
            <Button size="lg" asChild>
              <Link href="/products">
                Explore Collections <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="whatsapp" asChild>
              <a href={buildWhatsAppUrl("Hello, I want to place a retailer enquiry for premium collections.")} target="_blank" rel="noreferrer">
                <MessageCircle className="h-4 w-4" />
                Retailer Ordering
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
      <motion.div
        className="container relative z-10 -mt-28 hidden justify-end pb-10 lg:flex"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.45 }}
      >
        <div className="grid w-full max-w-xl grid-cols-3 gap-4">
          {stats.map(([value, label]) => (
            <div className="glass-panel rounded-lg p-5 text-center" key={label}>
              <div className="font-display text-3xl text-white">{value}</div>
              <div className="mt-1 text-xs uppercase tracking-[0.18em] text-white/62">{label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
