"use client";

import { motion } from "framer-motion";
import { CheckCircle, Phone } from "lucide-react";
import Link from "next/link";

interface ConfirmationScreenProps {
  caseId: string;
}

export function ConfirmationScreen({ caseId }: ConfirmationScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-1 flex-col items-center justify-center p-6 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", delay: 0.2 }}
      >
        <CheckCircle className="h-20 w-20 text-accent" />
      </motion.div>

      <h2 className="mt-6 font-serif text-3xl font-bold text-slate-900">
        You&apos;re In Good Hands
      </h2>

      <p className="mt-2 text-slate-600">
        Case ID: <span className="font-mono text-slate-900">#{caseId}</span>
      </p>

      {/* Attorney card */}
      <div className="mt-8 w-full max-w-sm rounded-2xl bg-slate-100 p-6">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 overflow-hidden rounded-full bg-slate-200">
            {/* Placeholder for attorney photo */}
            <div className="flex h-full w-full items-center justify-center text-2xl text-slate-400">
              MR
            </div>
          </div>
          <div className="text-left">
            <p className="text-lg font-semibold text-slate-900">Marcus J. Reid, Esq.</p>
            <p className="text-sm text-slate-600">
              Senior Partner • Bodily Autonomy Division
            </p>
            <p className="text-sm text-slate-600">15+ Years Experience</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-slate-600">
          Marcus will personally review your case and contact you within 24 hours.
        </p>
      </div>

      {/* Actions */}
      <div className="mt-8 flex w-full max-w-sm flex-col gap-3">
        <a
          href="tel:+18005550199"
          className="flex h-14 items-center justify-center gap-2 rounded-full bg-accent font-semibold text-white transition-colors hover:bg-accent-hover"
        >
          <Phone className="h-5 w-5" />
          Call Now: (800) 555-0199
        </a>
        <Link
          href="/"
          className="flex h-14 items-center justify-center rounded-full border border-slate-300 font-medium text-slate-700 transition-colors hover:bg-slate-100"
        >
          Back to Home
        </Link>
      </div>
    </motion.div>
  );
}
