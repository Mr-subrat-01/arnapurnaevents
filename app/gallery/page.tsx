import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import GalleryGrid from "@/components/GalleryGrid";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse our event portfolio of weddings, birthday parties, corporate events, DJ nights, and house warming ceremonies in Bhubaneswar.",
  alternates: {
    canonical: "/gallery",
  },
};

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-sky-50">
      <PageHero
        eyebrow="Our Portfolio"
        title="Gallery of"
        highlight="Memorable Moments"
        description="Explore our portfolio of beautifully executed weddings, corporate events, and celebrations crafted across Odisha."
        breadcrumb="Gallery"
        rightSlot={
          <Link href="/contact">
            <Button
              size="lg"
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold px-6"
            >
              Book Your Event <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        }
      />

      <GalleryGrid />
    </div>
  );
}
