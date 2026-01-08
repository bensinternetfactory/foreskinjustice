"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { Phone } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isLightPage = pathname?.startsWith("/intake");
  const useDarkStyle = scrolled || isLightPage;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        useDarkStyle
          ? "bg-white shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex flex-col">
          <span
            className={`font-serif text-xl font-bold transition-colors ${
              useDarkStyle ? "text-slate-900" : "text-white"
            }`}
          >
            Foreskin Justice
          </span>
          <span
            className={`text-xs transition-colors ${
              useDarkStyle ? "text-slate-500" : "text-white/60"
            }`}
          >
            The Law Offices of Jordan Cuttig
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <a
            href="tel:+16039197909"
            className={`hidden items-center gap-2 font-semibold transition-colors sm:flex ${
              useDarkStyle ? "text-slate-700 hover:text-accent" : "text-white/90 hover:text-white"
            }`}
          >
            <Phone className="h-4 w-4" />
            (603) 919-7909
          </a>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link
              href="/intake"
              className="block rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-accent-hover"
            >
              Free Consultation
            </Link>
          </motion.div>
        </div>
      </div>
    </nav>
  );
}
