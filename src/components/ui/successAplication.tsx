"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowLeft, Clock, ShieldCheck, Home } from "lucide-react";

export default function ApplicationSuccessPage() {
  return (
    <div className="min-h-screen bg-muted flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-card rounded-2xl shadow-xl border border-border/70 max-w-lg w-full p-8 sm:p-10 text-center"
      >
        {/* Success Icon */}
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-teal-100 text-teal-700"
        >
          <CheckCircle2 size={40} strokeWidth={2.5} />
        </motion.div>

        {/* Heading & Description */}
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
          Application Submitted Successfully!
        </h1>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Thank you for applying to become a seller on Bechedaw.com. Your application has been securely stored and is now awaiting admin review.
        </p>

        {/* What Happens Next Section */}
        <div className="mt-8 rounded-xl bg-muted border border-border/70 p-6 text-left space-y-4">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <Clock size={18} className="text-teal-700" />
            What happens next?
          </h3>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-700 mt-0.5">1</span>
              Our admin team will review your business details and documents.
            </li>
            <li className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-700 mt-0.5">2</span>
              You will receive a notification via email and dashboard once approved.
            </li>
            <li className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-bold text-teal-700 mt-0.5">3</span>
              Once approved, you can start creating listings immediately.
            </li>
          </ul>
        </div>

        {/* Trust Badge */}
        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck size={14} />
          <span>Your information is encrypted and kept confidential.</span>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Link 
            href="/dashboard/user"
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-input bg-card text-foreground/80 font-medium hover:bg-muted transition-colors"
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </Link>
          
          <Link 
            href="/"
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-teal-700 text-white font-medium hover:bg-teal-800 transition-colors shadow-md"
          >
            <Home size={18} />
            Go to Homepage
          </Link>
        </div>
      </motion.div>
    </div>
  );
}