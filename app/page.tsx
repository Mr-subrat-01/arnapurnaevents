import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Crown,
  Cake,
  Briefcase,
  Music,
  Home as HomeIcon,
  PartyPopper,
  ArrowRight,
} from "lucide-react";
import ClientsCarousel from "@/components/ClientsCarousel";
import HeroCarousel from "@/components/HeroCarousel";
import Reveal from "@/components/Reveal";
import { config } from "@/lib/config";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const services = [
    {
      icon: <Crown className="w-6 h-6" />,
      title: "Weddings",
      description:
        "Complete wedding planning, stage decor, rituals coordination, and curated catering for your special day.",
    },
    {
      icon: <Cake className="w-6 h-6" />,
      title: "Birthday Parties",
      description:
        "Creative themed decorations, custom setups, and engaging entertainment for milestone birthdays.",
    },
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: "Corporate Events",
      description:
        "Seamless management for conferences, seminars, product launches, and annual corporate gatherings.",
    },
    {
      icon: <Music className="w-6 h-6" />,
      title: "DJ Nights",
      description:
        "High-energy celebrations with experienced DJs, concert-grade audio, and dynamic lighting.",
    },
    {
      icon: <HomeIcon className="w-6 h-6" />,
      title: "House Warmings",
      description:
        "Traditional ceremonies managed with cultural precision, floral decor, and authentic hospitality.",
    },
    {
      icon: <PartyPopper className="w-6 h-6" />,
      title: "All Celebrations",
      description:
        "Engagements, anniversaries, baby showers, and private receptions tailored to your style.",
    },
  ];

  return (
    <>
      <HeroCarousel />

      {/* Services Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 mb-2">
                What We Offer
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                Our Services
              </h2>
            </div>
            <p className="text-slate-600 max-w-md">
              Comprehensive event management and catering solutions tailored to your vision and budget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 70}>
                <Card className="group h-full bg-white border border-slate-200 hover:border-amber-400 shadow-xs hover:shadow-md transition-all duration-200">
                  <CardHeader className="p-6">
                    <div className="mb-4 w-12 h-12 rounded-xl bg-blue-950/5 text-blue-900 group-hover:bg-amber-500 group-hover:text-white flex items-center justify-center transition-colors">
                      {service.icon}
                    </div>
                    <CardTitle className="text-xl text-slate-900">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-sm sm:text-base text-slate-600 leading-relaxed pt-1">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Reveal>
            ))}
          </div>

          <div className="mt-10">
            <Link href="/services">
              <Button
                size="lg"
                className="bg-blue-950 hover:bg-blue-900 text-white"
              >
                Explore All Services <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <ClientsCarousel />

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600 mb-2">
              Why Choose Us
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Built on Precision &amp; Hospitality
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: "01",
                title: "Expert Planning",
                description:
                  "Years of hands-on experience managing weddings, institutional events, and corporate summits.",
              },
              {
                num: "02",
                title: "Personalized Service",
                description:
                  "Every celebration is customized around your preferences, theme, and guest experience.",
              },
              {
                num: "03",
                title: "Trusted Vendor Network",
                description:
                  "Vetted partnerships with top decorators, sound engineers, and hospitality teams in Odisha.",
              },
              {
                num: "04",
                title: "Stress-Free Execution",
                description:
                  "Dedicated on-site coordination from setup to wrap-up so you can enjoy every moment.",
              },
            ].map((item, index) => (
              <Reveal key={item.num} delay={index * 80}>
                <Card className="h-full bg-slate-50/70 border border-slate-200 hover:border-amber-400 transition-colors p-6">
                  <span className="text-xs font-bold tracking-widest text-amber-600 mb-3 block">
                    {item.num}
                  </span>
                  <h3 className="text-lg font-bold mb-2 text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
