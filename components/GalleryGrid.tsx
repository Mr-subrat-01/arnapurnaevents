"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Camera, Filter, X } from "lucide-react";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import { getImageUrl } from "@/lib/images";

interface GalleryImage {
  src: string;
  category: string;
  title: string;
}

const categories = [
  "All",
  "Weddings",
  "Birthdays",
  "Corporate",
  "DJ Nights",
  "House Warming",
  "Others",
];

const galleryImages: GalleryImage[] = [
  { src: getImageUrl("/images/image-1.webp"), category: "Weddings", title: "Elegant Wedding" },
  { src: getImageUrl("/images/image-2.webp"), category: "Weddings", title: "Wedding Decoration" },
  { src: getImageUrl("/images/image-3.webp"), category: "Birthdays", title: "Birthday Celebration" },
  { src: getImageUrl("/images/image-4.webp"), category: "Birthdays", title: "Kids Party" },
  { src: getImageUrl("/images/image-5.webp"), category: "Corporate", title: "Corporate Event" },
  { src: getImageUrl("/images/image-6.webp"), category: "Corporate", title: "Conference Setup" },
  { src: getImageUrl("/images/image-7.webp"), category: "DJ Nights", title: "DJ Night Party" },
  { src: getImageUrl("/images/image-8.webp"), category: "DJ Nights", title: "Music Event" },
  { src: getImageUrl("/images/image-9.webp"), category: "House Warming", title: "House Warming Ceremony" },
  { src: getImageUrl("/images/image-10.webp"), category: "Others", title: "Anniversary Party" },
  { src: getImageUrl("/images/image-11.webp"), category: "Weddings", title: "Wedding Reception" },
  { src: getImageUrl("/images/image-12.webp"), category: "Birthdays", title: "Theme Party" },
];

export default function GalleryGrid() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  useEffect(() => {
    if (!selectedImage) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedImage]);

  const filteredImages =
    activeFilter === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeFilter);

  return (
    <>
      {/* Filter Section */}
      <section className="py-3 sticky top-20 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <Filter className="w-5 h-5 text-gray-600" aria-hidden="true" />
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setActiveFilter(category)}
                variant={activeFilter === category ? "default" : "outline"}
                className={
                  activeFilter === category
                    ? "bg-linear-to-r from-blue-900 to-blue-700 text-white"
                    : "hover:border-amber-400"
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {filteredImages.length === 0 ? (
            <div className="text-center py-20">
              <Camera className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600 text-lg">
                No images found in this category
              </p>
            </div>
          ) : (
            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
              {filteredImages.map((image) => (
                <Card
                  key={image.src}
                  onClick={() => setSelectedImage(image)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedImage(image);
                    }
                  }}
                  aria-label={`View ${image.title} (${image.category})`}
                  className="break-inside-avoid group overflow-hidden border-2 border-gray-100 hover:border-amber-400 hover:shadow-2xl transition-all duration-300 cursor-pointer py-0"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={image.src}
                      alt={`${image.title} - ${image.category} by Arnapurna Events & Cater`}
                      width={1200}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <Badge className="mb-2 bg-amber-500 text-white">
                          {image.category}
                        </Badge>
                        <h3 className="text-white font-bold text-lg">
                          {image.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
            <Reveal delay={0}>
              <Card className="p-6 text-center border border-slate-200 hover:border-amber-400 transition">
                <div className="text-4xl font-bold bg-linear-to-r from-blue-900 to-blue-700 bg-clip-text text-transparent mb-2">
                  <CountUp value="500+" />
                </div>
                <p className="text-gray-600">Events Captured</p>
              </Card>
            </Reveal>
            <Reveal delay={70}>
              <Card className="p-6 text-center border border-slate-200 hover:border-amber-400 transition">
                <div className="text-4xl font-bold bg-linear-to-r from-blue-900 to-blue-700 bg-clip-text text-transparent mb-2">
                  <CountUp value="10K+" />
                </div>
                <p className="text-gray-600">Photos Taken</p>
              </Card>
            </Reveal>
            <Reveal delay={140}>
              <Card className="p-6 text-center border border-slate-200 hover:border-amber-400 transition">
                <div className="text-4xl font-bold bg-linear-to-r from-blue-900 to-blue-700 bg-clip-text text-transparent mb-2">
                  <CountUp value="450+" />
                </div>
                <p className="text-gray-600">Happy Clients</p>
              </Card>
            </Reveal>
            <Reveal delay={210}>
              <Card className="p-6 text-center border border-slate-200 hover:border-amber-400 transition">
                <div className="text-4xl font-bold bg-linear-to-r from-blue-900 to-blue-700 bg-clip-text text-transparent mb-2">
                  <CountUp value="5+" />
                </div>
                <p className="text-gray-600">Years Experience</p>
              </Card>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
        >
          <div
            className="relative max-w-4xl w-full bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/60 hover:bg-amber-500 text-white transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              className="w-full max-h-[80vh] object-contain bg-black"
            />
            <div className="p-4 flex items-center justify-between bg-slate-900 text-white">
              <div>
                <h3 className="font-bold text-lg">{selectedImage.title}</h3>
              </div>
              <Badge className="bg-amber-500 text-white">
                {selectedImage.category}
              </Badge>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
