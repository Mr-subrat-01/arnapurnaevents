"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";

interface LazyMapProps {
  src: string;
  title: string;
}

export default function LazyMap({ src, title }: LazyMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (!("IntersectionObserver" in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="rounded-2xl overflow-hidden shadow-2xl border-4 border-amber-500/30 h-[400px] bg-slate-800/60"
    >
      {shouldLoad ? (
        <iframe
          src={src}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={title}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center text-gray-300 gap-2">
          <MapPin className="w-8 h-8 text-amber-400" />
          <span className="text-sm">Loading map...</span>
        </div>
      )}
    </div>
  );
}
