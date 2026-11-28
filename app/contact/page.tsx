import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { config } from "@/lib/config";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Arnapurna Events & Cater in Bhubaneswar for wedding planning, corporate events, catering, and celebrations.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const contactMethods = [
    {
      icon: <Phone className="w-7 h-7" />,
      title: "Call Us",
      description: "Speak directly with our event planners",
      details: [config.contact.phone.primary, config.contact.phone.secondary].filter(Boolean),
      type: "tel" as const,
      color: "from-blue-900 to-blue-700",
    },
    {
      icon: <Mail className="w-7 h-7" />,
      title: "Email Us",
      description: "Get a response within 24 hours",
      details: [config.contact.email.primary, config.contact.email.secondary].filter(Boolean),
      type: "mailto" as const,
      color: "from-amber-500 to-amber-600",
    },
    {
      icon: <MapPin className="w-7 h-7" />,
      title: "Visit Us",
      description: "Come to our office for consultation",
      details: [config.contact.address.line1, config.contact.address.line2],
      type: "text" as const,
      color: "from-blue-900 to-blue-700",
    },
    {
      icon: <Clock className="w-7 h-7" />,
      title: "Working Hours",
      description: "We're available most of the week",
      details: [config.businessHours.weekdays, config.businessHours.saturday],
      type: "text" as const,
      color: "from-amber-500 to-amber-600",
    },
  ];

  const faqs = [
    {
      question: "How far in advance should I book?",
      answer:
        "We recommend booking 3-6 months in advance for weddings and 1-3 months for other events.",
    },
    {
      question: "Do you provide customized packages?",
      answer:
        "Yes! Every event is unique, and we customize our services to match your specific requirements.",
    },
    {
      question: "What areas do you serve?",
      answer:
        "We primarily serve Bhubaneswar, Cuttack, Puri, and surrounding areas across Odisha. Contact us for destination or outstation events.",
    },
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-sky-50">
      <PageHero
        eyebrow="Get In Touch"
        title="Let's Plan Your"
        highlight="Perfect Event"
        description="Have questions or ready to book? Reach out to our Bhubaneswar team for weddings, corporate events, and bespoke catering."
        breadcrumb="Contact"
        rightSlot={
          <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 px-6 py-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-blue-200 mb-0.5">Call Us</div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3">
                <a
                  href={`tel:${config.contact.phone.primary.replace(/\s/g, "")}`}
                  className="text-sm sm:text-base font-bold text-white hover:text-amber-400 transition"
                >
                  {config.contact.phone.primary}
                </a>
                {config.contact.phone.secondary && (
                  <>
                    <span className="hidden sm:inline text-white/30">|</span>
                    <a
                      href={`tel:${config.contact.phone.secondary.replace(/\s/g, "")}`}
                      className="text-sm sm:text-base font-bold text-white hover:text-amber-400 transition"
                    >
                      {config.contact.phone.secondary}
                    </a>
                  </>
                )}
              </div>
            </div>
          </div>
        }
      />

      {/* Contact Methods Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {contactMethods.map((method, index) => (
              <Reveal key={index} delay={index * 70}>
                <Card className="h-full border border-blue-100 hover:border-amber-400 hover:shadow-lg transition-all duration-300 bg-white py-0">
                  <CardContent className="p-6 text-center">
                    <div
                      className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-linear-to-br ${method.color} text-white mb-4`}
                    >
                      {method.icon}
                    </div>
                    <h2 className="text-lg font-bold mb-1 text-gray-900">
                      {method.title}
                    </h2>
                    <p className="text-gray-600 text-sm mb-3">
                      {method.description}
                    </p>
                    <div className="space-y-1">
                      {method.details.map((detail, idx) =>
                        method.type === "tel" ? (
                          <a
                            key={idx}
                            href={`tel:${detail.replace(/\s/g, "")}`}
                            className="block text-blue-900 hover:text-amber-600 font-medium text-sm transition"
                          >
                            {detail}
                          </a>
                        ) : method.type === "mailto" ? (
                          <a
                            key={idx}
                            href={`mailto:${detail}`}
                            className="block text-blue-900 hover:text-amber-600 font-medium text-sm transition"
                          >
                            {detail}
                          </a>
                        ) : (
                          <p
                            key={idx}
                            className="text-blue-900 font-medium text-sm"
                          >
                            {detail}
                          </p>
                        )
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>

          {/* Main Contact Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Left Side - Contact Form */}
            <div>
              <div className="mb-6">
                <h2 className="text-3xl font-bold mb-2 bg-linear-to-r from-blue-900 to-blue-700 bg-clip-text text-transparent">
                  Send Us a Message
                </h2>
                <p className="text-gray-600">
                  Fill out the form below and we&apos;ll get back to you as soon as
                  possible.
                </p>
              </div>

              <Card className="border border-blue-100 shadow-lg py-0">
                <CardContent className="p-6 sm:p-8">
                  <ContactForm />
                </CardContent>
              </Card>

              {/* Quick Tips */}
              <Card className="mt-6 bg-amber-50 border border-amber-200 py-0">
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="bg-amber-500 p-2 rounded-lg shrink-0">
                      <MessageCircle className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-amber-900 mb-1">
                        Quick Response Tip
                      </h3>
                      <p className="text-amber-800 text-sm">
                        For faster responses, mention your preferred event date,
                        location, and approximate guest count in your message.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Side - Map & FAQs */}
            <div className="space-y-6">
              {/* Google Map */}
              <Card className="border border-blue-100 overflow-hidden shadow-lg py-0 gap-0">
                <div className="bg-linear-to-r from-blue-900 to-blue-700 text-white px-6 py-5">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-amber-400" />
                    Find Us Here
                  </h3>
                  <p className="text-blue-100 text-sm mt-1">
                    Visit our office for in-person consultation
                  </p>
                </div>
                <div className="h-[340px] w-full">
                  <iframe
                    src={config.maps.embedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0, display: "block" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`${config.company.name} Location`}
                  ></iframe>
                </div>
              </Card>

              {/* FAQs */}
              <Card className="border border-blue-100 shadow-lg py-0">
                <CardContent className="p-6 sm:p-8">
                  <h3 className="text-2xl font-bold mb-6 bg-linear-to-r from-blue-900 to-blue-700 bg-clip-text text-transparent">
                    Frequently Asked Questions
                  </h3>
                  <div className="space-y-6">
                    {faqs.map((faq, index) => (
                      <div
                        key={index}
                        className="border-l-4 border-amber-400 pl-4"
                      >
                        <h4 className="font-bold text-gray-900 mb-2">
                          {faq.question}
                        </h4>
                        <p className="text-gray-600 text-sm">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
