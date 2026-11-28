"use client";

import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { getImageUrl } from "@/lib/images";

const companyLogos = [
  {
    name: "Reserve Bank of India",
    logo: getImageUrl("/images/Clients/Client-1.webp"),
  },
  {
    name: "District Court Bhubaneswar",
    logo: getImageUrl("/images/Clients/Client-2.webp"),
  },
  {
    name: "Odisha Human Rights Commission",
    logo: getImageUrl("/images/Clients/Client-3.webp"),
  },
  {
    name: "OSPHWC",
    logo: getImageUrl("/images/Clients/Client-4.webp"),
  },
  {
    name: "Mayfair Bhubaneswar",
    logo: getImageUrl("/images/Clients/Client-5.webp"),
  },
  {
    name: "Lemon Tree Hotels",
    logo: getImageUrl("/images/Clients/Client-6.webp"),
  },
  {
    name: "GIFT College",
    logo: getImageUrl("/images/Clients/GIFT College.webp"),
  },
  {
    name: "BJB College Bhubaneswar",
    logo: getImageUrl("/images/Clients/BJB College, BBSR.webp"),
  },
  {
    name: "The Crown Bhubaneswar",
    logo: getImageUrl("/images/Clients/The Crown BBSR.webp"),
  },
  {
    name: "Welcomhotel by ITC Hotels",
    logo: getImageUrl("/images/Clients/Welcome ITC Hotels.webp"),
  },
];

export default function ClientsCarousel() {
  const plugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: false })
  );

  return (
    <section className="py-20 bg-white border-y border-gray-200">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-linear-to-r from-blue-900 to-blue-700 bg-clip-text text-transparent">
            Trusted By Leading Organizations
          </h2>
          <p className="text-gray-600 text-lg">
            We've had the privilege of working with amazing companies
          </p>
        </div>

        <div className="[mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
          <Carousel
            plugins={[plugin.current]}
            className="w-full"
            opts={{
              align: "start",
              loop: true,
              dragFree: true,
            }}
          >
            <CarouselContent className="-ml-8 md:-ml-12 items-center">
              {companyLogos.map((company) => (
                <CarouselItem
                  key={company.name}
                  className="pl-8 md:pl-12 basis-auto"
                >
                  <div className="flex items-center justify-center h-24">
                    <img
                      src={company.logo}
                      alt={`${company.name} logo`}
                      loading="lazy"
                      decoding="async"
                      className="h-14 sm:h-16 md:h-20 w-auto max-w-[280px] object-contain mix-blend-multiply"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
