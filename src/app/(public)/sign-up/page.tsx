
"use client";

import { authClient } from "@/lib/auth-client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ShoppingBag,
  Store,
  ArrowRight,
  Loader2,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

type AccountType = "buy" | "sell";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accountType, setAccountType] = useState<AccountType>("buy");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();

  const handleGoogleSignUp = async () => {
    try {
      setError("");
      setGoogleLoading(true);

      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });
    } catch {
      setError("Google sign up failed. Please try again.");
      setGoogleLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      // Account role is selected according to account type.
      const role = accountType === "sell" ? "seller" : "user";
      const sellerStatus =
        accountType === "sell" ? "pending" : undefined;

      const response = await (authClient.signUp as any).email({
        email,
        password,
        name,
        role,
        sellerStatus,
      });

      if (response.error) {
        setError(response.error.message || "Registration failed");
        return;
      }

      if (accountType === "sell") {
        router.push("/become-seller");
      } else {
        router.push("/");
      }

      router.refresh();
    } catch {
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-10 text-foreground">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 size-96 rounded-full bg-[#117A66]/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 size-96 rounded-full bg-[#117A66]/10 blur-3xl" />

        <div
          className="absolute inset-0 opacity-[0.035] dark:opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(currentColor 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-lg">

        {/* Brand */}
        <div className="mb-7 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5"
          >
            <div className="flex size-11 items-center justify-center rounded-xl bg-[#117A66] text-white shadow-lg shadow-[#117A66]/20">
              <ShoppingBag className="size-6" />
            </div>

            <span className="text-2xl font-extrabold tracking-tight">
              Bechedaw.com
            </span>
          </Link>

          <p className="mt-3 text-sm text-muted-foreground">
            Join our marketplace and discover new opportunities.
          </p>
        </div>

        {/* Register Card */}
        <div className="rounded-3xl border border-border bg-card p-6 shadow-xl shadow-black/[0.03] sm:p-8">

          {/* Heading */}
          <div className="mb-7">
            <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-[#117A66]/10 text-[#117A66]">
              <User className="size-6" />
            </div>

            <h1 className="text-2xl font-bold tracking-tight">
              Create your account
            </h1>

            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Get started with Bechedaw. Join as a buyer or seller.
            </p>
          </div>

          {/* Google Sign Up */}
          <button
            type="button"
            onClick={handleGoogleSignUp}
            disabled={googleLoading || loading}
            className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-border bg-background text-sm font-semibold transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-60"
          >
            {googleLoading ? (
              <Loader2 className="size-5 animate-spin" />
            ) : (
              <svg viewBox="0 0 48 48" className="size-5">
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.01 13.22l7.98 6.19C11.88 13.72 17.47 9.5 24 9.5Z"
                />
                <path
                  fill="#4285F4"
                  d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.7 7.18l7.58 5.89c4.42-4.08 7.16-10.09 7.16-17.54Z"
                />
                <path
                  fill="#FBBC05"
                  d="M9.99 28.59A14.4 14.4 0 0 1 9.2 24c0-1.59.27-3.13.75-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.88.93 7.55 2.57 10.78l7.42-6.19Z"
                />
                <path
                  fill="#34A853"
                  d="M24 48c6.48 0 11.93-2.13 15.82-5.91l-7.58-5.89c-2.1 1.41-4.78 2.25-8.24 2.25-6.53 0-12.12-4.22-14.01-9.91l-7.42 6.19C6.51 42.62 14.62 48 24 48Z"
                />
              </svg>
            )}

            {googleLoading
              ? "Connecting to Google..."
              : "Continue with Google"}
          </button>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-border" />
            <span className="text-xs font-medium text-muted-foreground">
              OR REGISTER WITH EMAIL
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold"
              >
                Full Name
              </label>

              <div className="relative">
                <User className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-12 w-full rounded-xl border border-input bg-background pl-11 pr-4 text-sm outline-none transition placeholder:text-muted-foreground/60 focus:border-[#117A66] focus:ring-2 focus:ring-[#117A66]/15"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold"
              >
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 w-full rounded-xl border border-input bg-background pl-11 pr-4 text-sm outline-none transition placeholder:text-muted-foreground/60 focus:border-[#117A66] focus:ring-2 focus:ring-[#117A66]/15"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold"
              >
                Password
              </label>

              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Create a password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 w-full rounded-xl border border-input bg-background pl-11 pr-12 text-sm outline-none transition placeholder:text-muted-foreground/60 focus:border-[#117A66] focus:ring-2 focus:ring-[#117A66]/15"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>

              <p className="mt-2 text-xs leading-5 text-muted-foreground">
                Minimum 6 characters, including uppercase and lowercase letters.
              </p>
            </div>

            {/* Account Type */}
            <div>
              <label className="mb-3 block text-sm font-semibold">
                Choose your account type
              </label>

              <div className="grid grid-cols-2 gap-3">

                {/* Buyer */}
                <button
                  type="button"
                  onClick={() => setAccountType("buy")}
                  aria-pressed={accountType === "buy"}
                  className={`relative rounded-2xl border p-4 text-left transition-all ${
                    accountType === "buy"
                      ? "border-[#117A66] bg-[#117A66]/5 ring-2 ring-[#117A66]/15"
                      : "border-border bg-background hover:border-[#117A66]/50"
                  }`}
                >
                  {accountType === "buy" && (
                    <CheckCircle2 className="absolute right-3 top-3 size-4 text-[#117A66]" />
                  )}

                  <div className={`mb-3 flex size-10 items-center justify-center rounded-xl ${
                    accountType === "buy"
                      ? "bg-[#117A66] text-white"
                      : "bg-muted text-muted-foreground"
                  }`}>
                    <ShoppingBag className="size-5" />
                  </div>

                  <p className="text-sm font-bold">Buyer</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Discover and purchase products.
                  </p>
                </button>

                {/* Seller */}
                <button
                  type="button"
                  onClick={() => setAccountType("sell")}
                  aria-pressed={accountType === "sell"}
                  className={`relative rounded-2xl border p-4 text-left transition-all ${
                    accountType === "sell"
                      ? "border-[#117A66] bg-[#117A66]/5 ring-2 ring-[#117A66]/15"
                      : "border-border bg-background hover:border-[#117A66]/50"
                  }`}
                >
                  {accountType === "sell" && (
                    <CheckCircle2 className="absolute right-3 top-3 size-4 text-[#117A66]" />
                  )}

                  <div className={`mb-3 flex size-10 items-center justify-center rounded-xl ${
                    accountType === "sell"
                      ? "bg-[#117A66] text-white"
                      : "bg-muted text-muted-foreground"
                  }`}>
                    <Store className="size-5" />
                  </div>

                  <p className="text-sm font-bold">Seller</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Start selling your products.
                  </p>
                </button>
              </div>

              {/* Seller Notice */}
              {accountType === "sell" && (
                <div className="mt-3 flex gap-3 rounded-xl border border-[#117A66]/20 bg-[#117A66]/5 p-3">
                  <ShieldCheck className="mt-0.5 size-5 shrink-0 text-[#117A66]" />

                  <p className="text-xs leading-5 text-muted-foreground">
                    Your seller account will initially remain pending.
                    An admin must approve your application before you
                    can create listings.
                  </p>
                </div>
              )}
            </div>

            {/* Error */}
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-destructive/20 bg-destructive/10 px-4 py-3 text-sm text-destructive"
              >
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || googleLoading}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#117A66] px-4 text-sm font-bold text-white shadow-lg shadow-[#117A66]/20 transition-all hover:bg-[#0E5B4C] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Creating account...
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight className="size-4" />
                </>
              )}
            </button>
          </form>

          {/* Sign In */}
          <p className="mt-7 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href="/sign-in"
              className="font-bold text-[#117A66] hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="size-4 text-[#117A66]" />
          Secure registration powered by Bechedaw
        </div>
      </div>
    </main>
  );
}
