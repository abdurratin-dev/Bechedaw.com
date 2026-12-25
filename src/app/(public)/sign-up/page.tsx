"use client";

import { authClient } from "@/lib/auth-client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type AccountType = "buy" | "sell";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accountType, setAccountType] = useState<AccountType>("buy");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleGoogleSignUp = async()=>{
    const data = await authClient.signIn.social({
      provider : "google"
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // role is set server-side by Better Auth based on account type selection.
      // Client never sends privileged values like "admin" or "approved".
      const role = accountType === "sell" ? "seller" : "user";
      const sellerStatus = accountType === "sell" ? "pending" : undefined;

      const response = await (authClient.signUp as any).email({
        email,
        password,
        name,
        role,
        sellerStatus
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
    <div className="min-h-screen flex items-center justify-center bg-muted">
      <div className="w-full max-w-md space-y-6 p-6 bg-card rounded-lg shadow-sm">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground">Create account</h1>
          <p className="text-sm text-muted-foreground">Join Bechedaw marketplace</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-foreground/80"
            >
              Full name
            </label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 block w-full rounded-md border border-input px-3 py-2 text-foreground placeholder:text-muted-foreground/60 focus:ring-2 focus:ring-[#117A66] focus:border-[#117A66] outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-foreground/80"
            >
              Email address
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full rounded-md border border-input px-3 py-2 text-foreground placeholder:text-muted-foreground/60 focus:ring-2 focus:ring-[#117A66] focus:border-[#117A66] outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-foreground/80"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="new-password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full rounded-md border border-input px-3 py-2 text-foreground placeholder:text-muted-foreground/60 focus:ring-2 focus:ring-[#117A66] focus:border-[#117A66] outline-none"
            />
            <p className="mt-1 text-xs text-muted-foreground">
              Minimum 6 characters, with at least one uppercase and one
              lowercase letter
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground/80 mb-2">
              I want to
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setAccountType("buy")}
                className={`rounded-lg border px-4 py-3 text-sm font-medium transition-all ${
                  accountType === "buy"
                    ? "border-[#117A66] bg-[#117A66]/10 text-[#117A66]"
                    : "border-border bg-card text-foreground/80 hover:border-[#117A66]/50"
                }`}
              >
                Buy
              </button>
              <button
                type="button"
                onClick={() => setAccountType("sell")}
                className={`rounded-lg border px-4 py-3 text-sm font-medium transition-all ${
                  accountType === "sell"
                    ? "border-[#117A66] bg-[#117A66]/10 text-[#117A66]"
                    : "border-border bg-card text-foreground/80 hover:border-[#117A66]/50"
                }`}
              >
                Sell
              </button>
            </div>
            {accountType === "sell" && (
              <p className="mt-2 text-xs text-muted-foreground">
                Your account will be created as a pending seller. An admin must
                approve your application before you can create listings.
              </p>
            )}
          </div>

          {error && (
            <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-md">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#117A66] hover:bg-[#0E5B4C] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? "Creating account..." : "Create account"}
          </button>
        </form>
        <button onClick={handleGoogleSignUp}>
          Google Sign Up
        </button>

        <p className="text-sm text-center text-muted-foreground">
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-medium text-[#117A66] hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
