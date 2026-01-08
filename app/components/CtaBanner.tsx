"use client";

import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";
import Link from "next/link";

export function CtaBanner() {
  return (
    <section className="bg-accent px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-4xl text-center"
      >
        <h2 className="font-serif text-3xl font-bold text-white md:text-4xl">
          Don&apos;t Wait. Justice Has a Deadline.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
          Statutes of limitations may affect your case. Contact us today for a free,
          confidential consultation.
        </p>

        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link
              href="/intake"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-bold text-accent transition-colors hover:bg-slate-100 sm:w-auto"
            >
              Start Your Case Now
              <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
          <motion.a
            href="tel:+16039197909"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-white px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
          >
            <Phone className="h-5 w-5" />
            (603) 919-7909
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
