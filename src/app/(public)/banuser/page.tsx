
import Link from "next/link";
import {
  ShieldBan,
  AlertTriangle,
  Mail,
  ArrowLeft,
  ShieldCheck,
  Clock,
} from "lucide-react";

export default function BannedUserPage() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-lg">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-7 text-center shadow-sm sm:p-10">

          {/* Background decoration */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-destructive/5 blur-3xl" />

          <div className="relative">
            {/* Icon */}
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10">
                <ShieldBan className="h-9 w-9 text-destructive" />
              </div>
            </div>

            {/* Status */}
            <span className="inline-flex items-center gap-2 rounded-full bg-destructive/10 px-4 py-1.5 text-xs font-semibold text-destructive">
              <span className="h-2 w-2 rounded-full bg-destructive" />
              Account Restricted
            </span>

            <h1 className="mt-5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Your Account Has Been Suspended
            </h1>

            <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-muted-foreground">
              Your account has been suspended due to a violation
              of our community guidelines. You currently cannot
              access your marketplace account.
            </p>

            {/* Warning Box */}
            <div className="mt-8 rounded-2xl border border-destructive/15 bg-destructive/5 p-5 text-left">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />

                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    Important Notice
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-muted-foreground">
                    Your account access and marketplace activities
                    have been restricted. If you believe this action
                    was taken by mistake, please contact our support team.
                  </p>
                </div>
              </div>
            </div>

            {/* Account Information */}
            <div className="mt-5 space-y-4 rounded-2xl border border-border bg-muted/30 p-5 text-left">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Account Status
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Suspended by administration
                  </p>
                </div>
              </div>

              <div className="h-px bg-border" />

              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Access Status
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Restricted until further review
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-col gap-3">
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90 active:scale-[0.98]"
              >
                <Mail size={17} />
                Contact Support
              </Link>

              <Link
                href="/"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-background px-6 py-3.5 text-sm font-semibold text-foreground transition hover:bg-muted"
              >
                <ArrowLeft size={17} />
                Back to Home
              </Link>
            </div>

            <p className="mt-6 text-xs text-muted-foreground">
              Bechedaw.com · Your Trusted Community Marketplace
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
