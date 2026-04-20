"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Car, DollarSign } from "lucide-react";
import { useAppStore } from "@/lib/store";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/inventory", label: "Inventory" },
  { href: "/custom-order", label: "Custom Order" },
  { href: "/track-order", label: "Track Order" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { currency, toggleCurrency, mobileMenuOpen, setMobileMenuOpen } =
    useAppStore();
  const [scrolled, setScrolled] = useState(false);

  if (typeof window !== "undefined") {
    window.addEventListener("scroll", () => {
      setScrolled(window.scrollY > 50);
    });
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "glass-strong shadow-2xl" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 gold-gradient rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Car className="w-6 h-6 text-background" />
              </div>
              <div>
                <span className="text-xl font-bold gold-text">HAMZA</span>
                <span className="text-xl font-bold text-foreground ml-1">AUTO</span>
              </div>
            </Link>

            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-muted hover:text-gold transition-colors rounded-lg hover:bg-surface-light"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={toggleCurrency}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border text-sm text-muted hover:text-gold hover:border-gold transition-colors"
              >
                <DollarSign className="w-3.5 h-3.5" />
                {currency}
              </button>
              <Link
                href="/custom-order"
                className="px-5 py-2.5 gold-gradient text-background font-semibold text-sm rounded-lg hover:opacity-90 transition-opacity"
              >
                Order a Car
              </Link>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-foreground"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 glass-strong pt-24 px-6 lg:hidden"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 text-lg font-medium text-foreground hover:text-gold transition-colors rounded-lg hover:bg-surface-light"
                >
                  {link.label}
                </Link>
              ))}
              <hr className="border-border my-2" />
              <button
                onClick={toggleCurrency}
                className="flex items-center gap-2 px-4 py-3 text-lg text-muted hover:text-gold transition-colors"
              >
                <DollarSign className="w-5 h-5" />
                Switch to {currency === "USD" ? "GHS" : "USD"}
              </button>
              <Link
                href="/custom-order"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-4 px-5 py-3 gold-gradient text-background font-semibold text-center rounded-lg"
              >
                Order a Car
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
