"use client";

import { motion } from "framer-motion";
import { Phone, Shield, Clock, Award } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative flex h-screen flex-col items-center justify-center px-6 text-center">
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/hero-bg.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-slate-900/85 to-slate-900/95" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-serif text-4xl font-bold leading-tight text-white md:text-6xl lg:text-7xl"
        >
          They Took Your Foreskin.
          <br />
          We&apos;ll Take Their Money.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg"
        >
          Your foreskin was stolen before you could speak. 20,000+ nerve
          endings—gone forever. No anesthesia. No consent. Just a scalpel and a
          screaming baby.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-4 max-w-2xl text-lg font-semibold text-white md:text-xl"
        >
          It&apos;s time someone paid for what they took.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center"
        >
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link
              href="/intake"
              className="block w-full rounded-full bg-accent px-8 py-4 text-lg font-bold text-white transition-colors hover:bg-accent-hover sm:w-auto"
            >
              Start Your Free Case Review
            </Link>
          </motion.div>
          <motion.a
            href="tel:+16039197909"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-white/30 px-8 py-4 text-lg font-bold text-white transition-colors hover:border-white hover:bg-white/10 sm:w-auto"
          >
            <Phone className="h-5 w-5" />
            (603) 919-7909
          </motion.a>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-6 text-white/70"
        >
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-accent" />
            <span className="text-sm font-medium">No Win, No Fee</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-accent" />
            <span className="text-sm font-medium">$50M+ Recovered</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-accent" />
            <span className="text-sm font-medium">24/7 Available</span>
          </div>
        </motion.div>
      </div>

      {/* Stats bar at bottom */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="absolute bottom-0 left-0 right-0 hidden border-t border-white/10 bg-slate-900/80 backdrop-blur-sm md:block"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-8 px-6 py-6 md:justify-between">
          <div className="text-center">
            <div className="text-3xl font-bold text-white">$50M+</div>
            <div className="text-sm text-white/60">Recovered for Clients</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">500+</div>
            <div className="text-sm text-white/60">Cases Won</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">98%</div>
            <div className="text-sm text-white/60">Success Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">15+</div>
            <div className="text-sm text-white/60">Years Experience</div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
