"use client";

import { motion } from "framer-motion";
import { CheckCircle, Phone } from "lucide-react";

interface ConfirmationScreenProps {
  caseId: string;
  onClose: () => void;
}

export function ConfirmationScreen({ caseId, onClose }: ConfirmationScreenProps) {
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

      <h2 className="mt-6 font-serif text-3xl font-bold text-white">
        You&apos;re In Good Hands
      </h2>

      <p className="mt-2 text-white/60">
        Case ID: <span className="font-mono text-white">#{caseId}</span>
      </p>

      {/* Attorney card */}
      <div className="mt-8 w-full max-w-sm rounded-2xl bg-white/5 p-6">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 overflow-hidden rounded-full bg-white/20">
            {/* Placeholder for attorney photo */}
            <div className="flex h-full w-full items-center justify-center text-2xl text-white/50">
              MR
            </div>
          </div>
          <div className="text-left">
            <p className="text-lg font-semibold text-white">Marcus J. Reid, Esq.</p>
            <p className="text-sm text-white/60">
              Senior Partner • Bodily Autonomy Division
            </p>
            <p className="text-sm text-white/60">15+ Years Experience</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-white/70">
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
        <button
          onClick={onClose}
          className="flex h-14 items-center justify-center rounded-full border border-white/20 font-medium text-white transition-colors hover:bg-white/10"
        >
          Close
        </button>
      </div>
    </motion.div>
  );
}
