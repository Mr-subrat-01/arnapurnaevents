import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  breadcrumb: string;
  rightSlot?: React.ReactNode;
}

export default function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  breadcrumb,
  rightSlot,
}: PageHeroProps) {
  return (
    <section className="relative bg-linear-to-br from-blue-950 via-blue-900 to-slate-900 text-white py-12 md:py-16 border-b border-amber-500/30 overflow-hidden">
      {/* Subtle architectural grid & ambient glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.8) 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"
      />

      <div className="container mx-auto px-4 relative z-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-blue-200/80 mb-5"
        >
          <Link href="/" className="hover:text-amber-400 transition">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-blue-300/60" />
          <span className="text-amber-400 font-medium">{breadcrumb}</span>
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400 mb-2.5">
              {eyebrow}
            </p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 leading-tight tracking-tight">
              {title} <span className="text-amber-400">{highlight}</span>
            </h1>
            <p className="text-base md:text-lg text-blue-100/90 leading-relaxed">
              {description}
            </p>
          </div>

          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </div>
      </div>
    </section>
  );
}
