"use client";

import { motion } from "framer-motion";
import { Shield, Gavel, DollarSign, Clock } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Aggressive Representation",
    description: "We fight relentlessly against hospitals, doctors, and institutions that violated your rights.",
    stat: "500+",
    statLabel: "Cases Won",
  },
  {
    icon: DollarSign,
    title: "Maximum Compensation",
    description: "Our team has recovered over $50 million for victims of non-consensual circumcision.",
    stat: "$50M+",
    statLabel: "Recovered",
  },
  {
    icon: Gavel,
    title: "No Win, No Fee",
    description: "You pay nothing unless we win your case. We take all the financial risk.",
    stat: "0%",
    statLabel: "Upfront Cost",
  },
  {
    icon: Clock,
    title: "Fast Results",
    description: "We move quickly to build your case and pursue the compensation you deserve.",
    stat: "24hr",
    statLabel: "Response Time",
  },
];

export function WhyUs() {
  return (
    <section className="bg-slate-900 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="font-serif text-3xl font-bold text-white md:text-5xl">
            Why Victims Choose Us
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/60">
            When your rights were violated, you need attorneys who will fight as hard as you do.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group rounded-2xl border border-white/10 bg-white/5 p-8 transition-all hover:border-accent/50 hover:bg-white/10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/20">
                <feature.icon className="h-6 w-6 text-accent" />
              </div>
              <div className="mt-6">
                <div className="text-3xl font-bold text-accent">{feature.stat}</div>
                <div className="text-sm text-white/50">{feature.statLabel}</div>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-white/60">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
