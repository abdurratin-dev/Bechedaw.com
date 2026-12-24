import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown, Info, Mail, MessageSquare, Phone, Store } from "lucide-react";
import { ContactForm } from "@/components/Contact/contact-form";
import Footer from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Contact Us — Bechedaw",
  description:
    "Get in touch with Bechedaw. Send us a message, browse quick answers to common questions about buying, selling, and support.",
  openGraph: {
    title: "Contact Us — Bechedaw",
    description:
      "Get in touch with Bechedaw. Send us a message, browse quick answers to common questions about buying, selling, and support.",
    type: "website",
    siteName: "Bechedaw.com",
  },
};

const faqs = [
  {
    question: "How can I buy a product?",
    answer:
      "Browse the listings, open the item you want, and select “Order now”. You'll be asked to sign in first, then you can complete your order — it appears in your dashboard where you can track it.",
  },
  {
    question: "How can I sell a product?",
    answer:
      "Sign up (or sign in), open “Become a Seller” from the homepage, and submit your seller application. Once our team approves it, you can create listings — each listing is reviewed before it goes live.",
  },
  {
    question: "How can I contact a seller?",
    answer:
      "Bechedaw doesn't offer direct buyer–seller chat yet. When you place an order, the seller receives it through their dashboard so they can proceed with your purchase.",
  },
  {
    question: "How can I get support?",
    answer:
      "Start with the answers above. If you still need help, use the contact form on this page — it validates your message and shows you exactly what will be sent. Direct message delivery isn't connected yet, so the form will tell you when it is.",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      {/* A. Contact hero */}
      <section aria-labelledby="contact-heading" className="border-b border-gray-100 bg-gray-50/60 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-[#1A7A6D]">
            We&apos;re here to help
          </span>
          <h1 id="contact-heading" className="mt-5 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Contact us
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">
            Questions about buying, selling, or how Bechedaw works? Send us a message or find a
            quick answer below.
          </p>
          <div className="mt-6 flex justify-center gap-3" aria-hidden="true">
            <span className="rounded-2xl border border-gray-100 bg-white p-4 text-[#1A7A6D] shadow-sm">
              <Mail className="h-6 w-6" />
            </span>
            <span className="rounded-2xl border border-gray-100 bg-white p-4 text-[#1A7A6D] shadow-sm">
              <MessageSquare className="h-6 w-6" />
            </span>
            <span className="rounded-2xl border border-gray-100 bg-white p-4 text-[#1A7A6D] shadow-sm">
              <Store className="h-6 w-6" />
            </span>
          </div>
        </div>
      </section>

      {/* B. Contact information */}
      <section aria-labelledby="contact-info-heading" className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 id="contact-info-heading" className="text-2xl font-bold text-gray-900">
            Contact information
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            We only publish contact details that are verified in the project — nothing below is
            invented.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50/60 p-6">
              <span className="inline-flex rounded-full bg-gray-200/70 p-3 text-gray-500">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="mt-4 flex items-center gap-2">
                <h3 className="text-base font-semibold text-gray-900">Email support</h3>
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700">
                  Placeholder
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                No verified support address exists in the project yet. It will be listed here as
                soon as one is configured.
              </p>
            </div>

            <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50/60 p-6">
              <span className="inline-flex rounded-full bg-gray-200/70 p-3 text-gray-500">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="mt-4 flex items-center gap-2">
                <h3 className="text-base font-semibold text-gray-900">Phone</h3>
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700">
                  Not available
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                Bechedaw operates entirely online — no phone number or office address is published.
              </p>
            </div>

            <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
              <span className="inline-flex rounded-full bg-[#1A7A6D]/10 p-3 text-[#1A7A6D]">
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-gray-900">Message form</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                The intended channel for reaching us — compose your message in the form below.
                Delivery connects to a support inbox in a later release.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C. Contact form + D. FAQ */}
      <section aria-labelledby="contact-form-heading" className="border-t border-gray-100 bg-gray-50/60 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
            <h2 id="contact-form-heading" className="text-xl font-bold text-gray-900">
              Send us a message
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              All fields are required. We&apos;ll validate your message before anything is sent.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>

          <div>
            <h2 id="faq-heading" className="text-xl font-bold text-gray-900">
              Frequently asked questions
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Quick answers about how Bechedaw works.
            </p>

            <div className="mt-6 space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold text-gray-900 transition-colors hover:text-[#1A7A6D] [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-gray-400 transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="border-t border-gray-50 px-5 py-4 text-sm leading-relaxed text-gray-500">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>

            <p className="mt-6 flex items-start gap-2 rounded-lg border border-gray-100 bg-white px-4 py-3 text-xs leading-relaxed text-gray-500">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-400" aria-hidden="true" />
              Looking for the marketplace itself?{" "}
              <Link href="/browse" className="font-semibold text-[#1A7A6D] hover:underline">
                Browse all listings
              </Link>
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
