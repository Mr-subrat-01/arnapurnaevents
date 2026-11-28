import Link from "next/link";
import {
  Facebook,
  Instagram,
  Mail,
  Phone,
  Youtube,
  Linkedin,
  ArrowRight,
} from "lucide-react";
import { config } from "@/lib/config";
import { getImageUrl } from "@/lib/images";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-linear-to-br from-slate-900 via-blue-950 to-slate-900 text-white">
      {/* Integrated Footer CTA */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-4 py-12 md:py-14">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-400 mb-2">
                Plan With Us
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Ready to Plan Your Next Celebration?
              </h2>
              <p className="text-gray-300 text-sm md:text-base">
                Speak with our Bhubaneswar team for tailored event planning, decor, and full-service catering.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold px-6"
                >
                  Book Consultation <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <a href={`tel:${config.contact.phone.primary.replace(/\s/g, "")}`}>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/25 bg-white/5 hover:bg-white/15 text-white px-5"
                >
                  <Phone className="mr-2 w-4 h-4 text-amber-400" />
                  {config.contact.phone.primary}
                </Button>
              </a>
              {config.contact.phone.secondary && (
                <a href={`tel:${config.contact.phone.secondary.replace(/\s/g, "")}`}>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/25 bg-white/5 hover:bg-white/15 text-white px-5"
                  >
                    <Phone className="mr-2 w-4 h-4 text-amber-400" />
                    {config.contact.phone.secondary}
                  </Button>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1 rounded-full bg-white/0 backdrop-blur-sm drop-shadow-md">
                <img
                  src={getImageUrl("/logo.png")}
                  alt="Arnapurna Events & Cater Logo"
                  width={52}
                  height={52}
                  loading="lazy"
                  decoding="async"
                  className="object-contain"
                />
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              {config.company.description}
            </p>
            <div className="flex space-x-4">
              <a
                href={config.social.facebook}
                aria-label="Follow us on Facebook"
                className="w-10 h-10 bg-white/10 hover:bg-amber-500 rounded-full flex items-center justify-center transition"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Facebook size={20} />
              </a>
              <a
                href={config.social.instagram}
                aria-label="Follow us on Instagram"
                className="w-10 h-10 bg-white/10 hover:bg-amber-500 rounded-full flex items-center justify-center transition"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={20} />
              </a>
              <a
                href={config.social.youtube}
                aria-label="Subscribe on YouTube"
                className="w-10 h-10 bg-white/10 hover:bg-amber-500 rounded-full flex items-center justify-center transition"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Youtube size={20} />
              </a>
              <a
                href={config.social.linkedin}
                aria-label="Connect on LinkedIn"
                className="w-10 h-10 bg-white/10 hover:bg-amber-500 rounded-full flex items-center justify-center transition"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-amber-400">
              Quick Links
            </h3>
            <div className="space-y-3">
              <Link
                href="/"
                className="block text-gray-300 hover:text-amber-400 transition"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="block text-gray-300 hover:text-amber-400 transition"
              >
                About Us
              </Link>
              <Link
                href="/services"
                className="block text-gray-300 hover:text-amber-400 transition"
              >
                Services
              </Link>
              <Link
                href="/gallery"
                className="block text-gray-300 hover:text-amber-400 transition"
              >
                Gallery
              </Link>
              <Link
                href="/contact"
                className="block text-gray-300 hover:text-amber-400 transition"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Business Hours */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-amber-400">
              Business Hours
            </h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex justify-between">
                <span>Mon - Fri:</span>
                <span className="text-amber-400 whitespace-nowrap">9AM - 8PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday:</span>
                <span className="text-amber-400 whitespace-nowrap">10AM - 6PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday:</span>
                <span className="text-amber-400 whitespace-nowrap">By Appointment</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {config.copyright.year} {config.copyright.company}. All rights
              reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link
                href="/privacy-policy"
                className="text-gray-400 hover:text-amber-400 transition"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-conditions"
                className="text-gray-400 hover:text-amber-400 transition"
              >
                Terms & Conditions
              </Link>
              <Link
                href="/refund-policy"
                className="text-gray-400 hover:text-amber-400 transition"
              >
                Refund Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
