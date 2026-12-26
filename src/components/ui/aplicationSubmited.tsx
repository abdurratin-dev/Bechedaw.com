import Link from "next/link";
import { CheckCircle2, FileCheck2, ArrowLeft, Clock } from "lucide-react";

export default function AlreadyApplied() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 sm:p-10 text-center shadow-sm">

          {/* Background Decoration */}
          <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-primary/5 blur-3xl" />

          <div className="relative">
            {/* Success Icon */}
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/15">
                <CheckCircle2 className="h-9 w-9 text-primary" />
              </div>
            </div>

            {/* Heading */}
            <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
              <FileCheck2 size={14} />
              Application Submitted
            </span>

            <h1 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              You've Already Applied!
            </h1>

            <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-muted-foreground sm:text-base">
              You have already submitted your application for this position.
              Thank you for your interest! We appreciate your enthusiasm.
            </p>

            {/* Status */}
            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-border bg-muted/40 p-4 text-left">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <Clock className="h-5 w-5 text-primary" />
              </div>

              <div>
                <p className="text-sm font-semibold text-foreground">
                  Application Status
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Your application is already on our records.
                </p>
              </div>

              <span className="ml-auto rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                Submitted
              </span>
            </div>

            {/* Button */}
            <Link
              href="/"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-[0.98]"
            >
              <ArrowLeft size={17} />
              Back to Home
            </Link>

            <p className="mt-5 text-xs text-muted-foreground">
              Thank you for being part of our community.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}