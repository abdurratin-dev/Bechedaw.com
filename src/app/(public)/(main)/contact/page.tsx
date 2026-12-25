import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown, Info, Mail, MessageSquare, Phone, Store } from "lucide-react";
import { ContactForm } from "@/components/Contact/contact-form";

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
    <div className="min-h-screen bg-card font-sans text-foreground">
      {/* A. Contact hero */}
      <section aria-labelledby="contact-heading" className="border-b border-border/70 bg-muted/60 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-[#117A66]">
            We&apos;re here to help
          </span>
          <h1 id="contact-heading" className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Contact us
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Questions about buying, selling, or how Bechedaw works? Send us a message or find a
            quick answer below.
          </p>
          <div className="mt-6 flex justify-center gap-3" aria-hidden="true">
            <span className="rounded-2xl border border-border/70 bg-card p-4 text-[#117A66] shadow-sm">
              <Mail className="h-6 w-6" />
            </span>
            <span className="rounded-2xl border border-border/70 bg-card p-4 text-[#117A66] shadow-sm">
              <MessageSquare className="h-6 w-6" />
            </span>
            <span className="rounded-2xl border border-border/70 bg-card p-4 text-[#117A66] shadow-sm">
              <Store className="h-6 w-6" />
            </span>
          </div>
        </div>
      </section>

      {/* B. Contact information */}
      <section aria-labelledby="contact-info-heading" className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 id="contact-info-heading" className="text-2xl font-bold text-foreground">
            Contact information
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            We only publish contact details that are verified in the project — nothing below is
            invented.
          </p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-dashed border-border bg-muted/60 p-6">
              <span className="inline-flex rounded-full bg-muted/70 p-3 text-muted-foreground">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="mt-4 flex items-center gap-2">
                <h3 className="text-base font-semibold text-foreground">Email support</h3>
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700">
                  Placeholder
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                No verified support address exists in the project yet. It will be listed here as
                soon as one is configured.
              </p>
            </div>

            <div className="rounded-xl border border-dashed border-border bg-muted/60 p-6">
              <span className="inline-flex rounded-full bg-muted/70 p-3 text-muted-foreground">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="mt-4 flex items-center gap-2">
                <h3 className="text-base font-semibold text-foreground">Phone</h3>
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700">
                  Not available
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Bechedaw operates entirely online — no phone number or office address is published.
              </p>
            </div>

            <div className="rounded-xl border border-border/70 bg-card p-6 shadow-sm">
              <span className="inline-flex rounded-full bg-[#117A66]/10 p-3 text-[#117A66]">
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-foreground">Message form</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                The intended channel for reaching us — compose your message in the form below.
                Delivery connects to a support inbox in a later release.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* C. Contact form + D. FAQ */}
      <section aria-labelledby="contact-form-heading" className="border-t border-border/70 bg-muted/60 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-8">
            <h2 id="contact-form-heading" className="text-xl font-bold text-foreground">
              Send us a message
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              All fields are required. We&apos;ll validate your message before anything is sent.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>

          <div>
            <h2 id="faq-heading" className="text-xl font-bold text-foreground">
              Frequently asked questions
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Quick answers about how Bechedaw works.
            </p>

            <div className="mt-6 space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group overflow-hidden rounded-xl border border-border/70 bg-card shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold text-foreground transition-colors hover:text-[#117A66] [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <ChevronDown
                      className="h-4 w-4 shrink-0 text-muted-foreground/70 transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="border-t border-gray-50 px-5 py-4 text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>

            <p className="mt-6 flex items-start gap-2 rounded-lg border border-border/70 bg-card px-4 py-3 text-xs leading-relaxed text-muted-foreground">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground/70" aria-hidden="true" />
              Looking for the marketplace itself?{" "}
              <Link href="/browse" className="font-semibold text-[#117A66] hover:underline">
                Browse all listings
              </Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
