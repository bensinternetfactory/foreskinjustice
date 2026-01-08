"use client";

import { motion } from "framer-motion";
import { FileText, Search, Scale, ArrowRight } from "lucide-react";
import Link from "next/link";

const steps = [
  {
    icon: FileText,
    number: "01",
    title: "Free Case Evaluation",
    description: "Share your story with us in complete confidence. We'll review your case and determine if you have grounds for compensation.",
  },
  {
    icon: Search,
    number: "02",
    title: "Investigation & Evidence",
    description: "Our legal team investigates your case, gathering medical records, expert testimony, and building an airtight argument.",
  },
  {
    icon: Scale,
    number: "03",
    title: "Fight for Compensation",
    description: "We aggressively pursue your case through negotiation or litigation, fighting for every dollar you deserve.",
  },
];

export function Process() {
  return (
    <section className="bg-slate-50 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="font-serif text-3xl font-bold text-slate-900 md:text-5xl">
            Your Path to Justice
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            We handle everything so you can focus on healing. Here&apos;s how we&apos;ll fight for you.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative rounded-2xl bg-white p-8 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10">
                  <step.icon className="h-7 w-7 text-accent" />
                </div>
                <span className="text-4xl font-bold text-slate-200">{step.number}</span>
              </div>
              <h3 className="mt-6 text-xl font-bold text-slate-900">{step.title}</h3>
              <p className="mt-3 text-slate-600">{step.description}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-block"
          >
            <Link
              href="/intake"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-10 py-5 text-lg font-bold text-white transition-colors hover:bg-accent-hover"
            >
              Start Step 1 Now - It&apos;s Free
              <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
