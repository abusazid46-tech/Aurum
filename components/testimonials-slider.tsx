"use client";

import { Quote } from "lucide-react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import type { Testimonial } from "@/types";

export function TestimonialsSlider({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      autoplay={{ delay: 3600, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      spaceBetween={20}
      breakpoints={{ 0: { slidesPerView: 1 }, 900: { slidesPerView: 3 } }}
      className="!pb-12"
    >
      {testimonials.map((testimonial) => (
        <SwiperSlide key={testimonial.name}>
          <article className="h-full rounded-lg border bg-card p-6 shadow-sm">
            <Quote className="h-8 w-8 text-primary" />
            <p className="mt-6 min-h-28 text-base leading-7 text-muted-foreground">“{testimonial.quote}”</p>
            <div className="mt-6 border-t pt-5">
              <h3 className="font-semibold">{testimonial.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{testimonial.role}</p>
            </div>
          </article>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
