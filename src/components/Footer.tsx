"use client";

import Link from "next/link";
import { Car, Phone, Mail, MapPin } from "lucide-react";

const quickLinks = [
  { href: "/inventory", label: "Browse Cars" },
  { href: "/custom-order", label: "Custom Order" },
  { href: "/track-order", label: "Track Order" },
  { href: "/contact", label: "Contact Us" },
];

const brands = ["Jetour", "Changan", "Toyota", "Honda", "Mercedes-Benz", "BMW"];

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 gold-gradient rounded-lg flex items-center justify-center">
                <Car className="w-6 h-6 text-background" />
              </div>
              <div>
                <span className="text-xl font-bold gold-text">HAMZA</span>
                <span className="text-xl font-bold text-foreground ml-1">AUTO</span>
              </div>
            </Link>
            <p className="text-muted text-sm leading-relaxed">
              Your trusted global car import partner. We bring the world&apos;s finest
              vehicles to your doorstep in Ghana.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Brands</h4>
            <ul className="space-y-2">
              {brands.map((brand) => (
                <li key={brand}>
                  <Link
                    href={`/inventory?brand=${brand}`}
                    className="text-sm text-muted hover:text-gold transition-colors"
                  >
                    {brand}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted">
                <Phone className="w-4 h-4 text-gold" />
                +233 XX XXX XXXX
              </li>
              <li className="flex items-center gap-2 text-sm text-muted">
                <Mail className="w-4 h-4 text-gold" />
                info@hamzaauto.com
              </li>
              <li className="flex items-start gap-2 text-sm text-muted">
                <MapPin className="w-4 h-4 text-gold mt-0.5" />
                Tema, Greater Accra, Ghana
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted">
            &copy; {new Date().getFullYear()} Hamza Auto. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-sm text-muted hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-sm text-muted hover:text-gold transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
