"use client";

import { motion } from "framer-motion";
import { Shield, Users, Scale } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Proven Track Record",
    description: "Over $50M recovered for victims of non-consensual procedures.",
  },
  {
    icon: Users,
    title: "Compassionate Team",
    description: "We understand the emotional weight. You're not just a case number.",
  },
  {
    icon: Scale,
    title: "No Fee Unless We Win",
    description: "Zero upfront costs. We only get paid when you get justice.",
  },
];

export function WhyUs() {
  return (
    <section className="bg-primary px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-serif text-3xl font-bold text-white md:text-4xl"
        >
          Why Families Trust Us
        </motion.h2>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="rounded-2xl bg-white/5 p-8 text-center"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent/20">
                <feature.icon className="h-7 w-7 text-accent" />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-white">
                {feature.title}
              </h3>
              <p className="mt-3 text-white/60">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
