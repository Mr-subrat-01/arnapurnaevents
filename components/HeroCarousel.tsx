"use client";

import * as React from "react";
import Link from "next/link";
import Autoplay from "embla-carousel-autoplay";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { config } from "@/lib/config";
import { getImageUrl } from "@/lib/images";
import CountUp from "@/components/CountUp";

const heroSlides = [
  {
    src: getImageUrl("/images/image-1.webp"),
    alt: "Grand wedding stage and floral decor by Arnapurna Events & Cater",
    label: "Weddings & Receptions",
    detail: "Custom mandaps, floral styling, and complete guest hospitality.",
  },
  {
    src: getImageUrl("/images/image-2.webp"),
    alt: "Luxury wedding lighting and reception setup in Bhubaneswar",
    label: "Luxury Decor & Lighting",
    detail: "Bespoke stage design and ambient lighting tailored to your venue.",
  },
  {
    src: getImageUrl("/images/image-5.webp"),
    alt: "Corporate conference and institutional event management in Bhubaneswar",
    label: "Corporate & Institutional",
    detail: "Conferences, summits, and official ceremonies executed on schedule.",
  },
  {
    src: getImageUrl("/images/image-7.webp"),
    alt: "DJ night lighting and stage production",
    label: "DJ Nights & Live Music",
    detail: "Concert-grade sound, dynamic lighting, and curated entertainment.",
  },
  {
    src: getImageUrl("/images/image-9.webp"),
    alt: "Traditional house warming ceremony decor",
    label: "Traditional Ceremonies",
    detail: "House warmings, engagements, and cultural celebrations with care.",
  },
];

export default function HeroCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  const plugin = React.useRef(
    Autoplay({ delay: 4500, stopOnInteraction: false, stopOnMouseEnter: false })
  );

  React.useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  const activeSlide = heroSlides[current] ?? heroSlides[0];

  return (
    <section className="relative min-h-[calc(100dvh-5rem)] flex items-center bg-linear-to-br from-blue-900 via-blue-800 to-slate-900 text-white overflow-hidden">
      {/* Full-bleed Infinite Auto-Swipe Carousel */}
      <div className="absolute inset-0">
        <Carousel
          setApi={setApi}
          plugins={[plugin.current]}
          opts={{ loop: true, duration: 35 }}
          className="w-full h-full [&>div]:h-full"
        >
          <CarouselContent className="h-full ml-0">
            {heroSlides.map((slide, index) => (
              <CarouselItem
                key={slide.src}
                className="pl-0 basis-full h-[calc(100dvh-5rem)] relative overflow-hidden"
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  width={1200}
                  height={800}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className={`w-full h-full object-cover transition-transform duration-[6000ms] ease-out ${
                    current === index ? "scale-105" : "scale-100"
                  }`}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        {/* Brand Navy Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-blue-950/90 via-blue-900/75 to-blue-950/50 pointer-events-none" />
      </div>

      {/* Overlaid Hero Content */}
      <div className="container mx-auto px-4 relative z-10 py-10 pb-16 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left - Main Copy */}
          <div className="lg:col-span-7 space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-amber-400">
              Bhubaneswar &bull; Odisha &bull; Since {config.company.foundedYear}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-white">
              Unforgettable Events &amp;{" "}
              <span className="text-amber-400">Bespoke Catering</span>
            </h1>

            <p className="text-base sm:text-lg text-blue-100 leading-relaxed max-w-xl">
              From grand weddings and corporate conferences to intimate
              celebrations, {config.company.name} delivers thoughtful design,
              authentic cuisine, and seamless on-site execution.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold px-7 h-12 text-base shadow-lg shadow-amber-500/25"
                >
                  Plan Your Event <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link href="/services">
                <Button
                  size="lg"
                  className="border border-white/40 bg-white/10 backdrop-blur-sm hover:bg-white hover:text-blue-950 text-white font-semibold px-7 h-12 text-base transition-colors"
                >
                  Explore Services
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/15 max-w-md">
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-white">
                  <CountUp value={config.stats.eventsCompleted} />
                </div>
                <div className="text-xs sm:text-sm text-blue-200">
                  Events Delivered
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-white">
                  <CountUp value={config.stats.happyClients} />
                </div>
                <div className="text-xs sm:text-sm text-blue-200">
                  Happy Clients
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-amber-400">
                  <CountUp value={config.stats.successRate} />
                </div>
                <div className="text-xs sm:text-sm text-blue-200">
                  Client Satisfaction
                </div>
              </div>
            </div>
          </div>

          {/* Right - Active Showcase Card */}
          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <div className="w-full max-w-md rounded-2xl bg-blue-950/65 backdrop-blur-md border border-white/15 p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                  Featured Showcase
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous slide"
                    onClick={() => api?.scrollPrev()}
                    className="p-1.5 rounded-full bg-white/10 hover:bg-amber-500 hover:text-slate-950 text-white transition cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next slide"
                    onClick={() => api?.scrollNext()}
                    className="p-1.5 rounded-full bg-white/10 hover:bg-amber-500 hover:text-slate-950 text-white transition cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-bold text-white mb-1">
                  {activeSlide.label}
                </h2>
                <p className="text-sm text-blue-100 leading-relaxed">
                  {activeSlide.detail}
                </p>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-sm">
                <span className="text-blue-200">
                  0{current + 1} / 0{heroSlides.length}
                </span>
                <Link
                  href="/gallery"
                  className="text-amber-400 hover:text-amber-300 font-semibold inline-flex items-center gap-1 transition"
                >
                  View Portfolio <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicator Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Go to slide ${index + 1}: ${slide.label}`}
            onClick={() => api?.scrollTo(index)}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              current === index
                ? "w-8 bg-amber-400"
                : "w-2 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
