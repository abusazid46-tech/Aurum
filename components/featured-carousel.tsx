"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import type { Product } from "@/types";
import { Button } from "@/components/ui/button";

export function FeaturedCarousel({ products }: { products: Product[] }) {
  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      autoplay={{ delay: 3200, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      spaceBetween={24}
      breakpoints={{
        0: { slidesPerView: 1.08 },
        768: { slidesPerView: 2 },
        1100: { slidesPerView: 3 }
      }}
      className="!pb-12"
    >
      {products.map((product) => (
        <SwiperSlide key={product.id}>
          <div className="group overflow-hidden rounded-lg border bg-card shadow-sm">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/65">{product.finish}</p>
                <h3 className="mt-2 font-display text-3xl">{product.name}</h3>
                <Button className="mt-5" variant="outline" asChild>
                  <Link href={`/products/${product.slug}`}>
                    View Collection <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
