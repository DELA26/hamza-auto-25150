"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Shield,
  Globe,
  Truck,
  BadgeCheck,
  Search,
  FileText,
  CreditCard,
  Package,
  Star,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { sampleCars, sampleTestimonials, brands, formatPrice } from "@/lib/data";
import { useAppStore } from "@/lib/store";
import CarCard from "@/components/CarCard";
import SectionHeading from "@/components/SectionHeading";

const stats = [
  { value: "500+", label: "Cars Delivered" },
  { value: "4", label: "Countries" },
  { value: "98%", label: "Happy Customers" },
  { value: "7+", label: "Years Experience" },
];

const steps = [
  {
    icon: Search,
    title: "Choose Your Car",
    desc: "Browse our inventory or tell us exactly what you want.",
  },
  {
    icon: FileText,
    title: "Get a Quote",
    desc: "Receive a transparent, all-inclusive quotation within 24 hours.",
  },
  {
    icon: CreditCard,
    title: "Make Payment",
    desc: "Pay securely via Mobile Money, bank transfer, or card.",
  },
  {
    icon: Package,
    title: "Delivery to Ghana",
    desc: "Track your shipment and receive your car at your doorstep.",
  },
];

const whyUs = [
  {
    icon: Globe,
    title: "Global Sourcing",
    desc: "Direct partnerships in China, Dubai, USA, and Canada for the best selection and prices.",
  },
  {
    icon: Shield,
    title: "Transparent Pricing",
    desc: "No hidden fees. You see the full cost breakdown before you commit.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    desc: "Efficient logistics network ensuring your car arrives safely and on time.",
  },
  {
    icon: BadgeCheck,
    title: "Quality Assured",
    desc: "Every vehicle is inspected and verified before shipping to Ghana.",
  },
];

export default function HomePage() {
  const { currency, setFindMyCarOpen } = useAppStore();
  const featuredCars = sampleCars.filter((car) => car.featured).slice(0, 6);

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80"
            alt="Luxury car"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/50 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/30 bg-surface/50 backdrop-blur mb-8"
            >
              <BadgeCheck className="w-4 h-4 text-gold" />
              <span className="text-sm text-gold font-medium">
                Official Distributor of Jetour & Changan in Ghana
              </span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight">
              <span className="text-foreground">Drive Your</span>
              <br />
              <span className="gold-text">Dream Car</span>
              <br />
              <span className="text-foreground text-3xl sm:text-4xl md:text-5xl">
                Imported Globally
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-muted max-w-xl">
              From China, Dubai, USA & Canada straight to your doorstep in Ghana.
              Premium vehicles, transparent pricing, stress-free delivery.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <Link
                href="/inventory"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 gold-gradient text-background font-bold rounded-xl hover:opacity-90 transition-opacity text-lg"
              >
                Browse Cars <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/custom-order"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-gold/40 text-gold font-bold rounded-xl hover:bg-gold/10 transition-colors text-lg"
              >
                Order a Car
              </Link>
            </div>

            <button
              onClick={() => setFindMyCarOpen(true)}
              className="inline-flex items-center gap-2 mt-6 text-sm text-muted hover:text-gold transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              Not sure? Try our <span className="underline">Find My Car</span> assistant
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="absolute bottom-0 left-0 right-0 z-10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                  className="glass rounded-xl p-4 text-center"
                >
                  <p className="text-2xl sm:text-3xl font-bold gold-text">{stat.value}</p>
                  <p className="text-xs sm:text-sm text-muted mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* FEATURED CARS */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Our Collection"
            title="Featured Vehicles"
            subtitle="Hand-picked premium vehicles ready for immediate delivery to Ghana."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCars.map((car, i) => (
              <CarCard key={car.id} car={car} index={i} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/inventory"
              className="inline-flex items-center gap-2 px-6 py-3 border border-gold/30 text-gold font-semibold rounded-xl hover:bg-gold/10 transition-colors"
            >
              View All Inventory <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Simple Process"
            title="How It Works"
            subtitle="Getting your dream car has never been easier. Four simple steps to driving your new vehicle."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative p-6 bg-surface-light rounded-2xl border border-border group hover:border-gold/30 transition-colors"
              >
                <div className="absolute -top-3 -left-3 w-8 h-8 gold-gradient rounded-lg flex items-center justify-center text-background font-bold text-sm">
                  {i + 1}
                </div>
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                  <step.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="font-bold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Trusted Brands"
            title="Brands We Carry"
            subtitle="From official partnerships to trusted global brands, we source only the best."
          />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {brands.map((brand, i) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  href={`/inventory?brand=${brand.name}`}
                  className="flex flex-col items-center gap-3 p-6 bg-surface rounded-2xl border border-border hover:border-gold/40 transition-all group"
                >
                  <span className="text-4xl">{brand.logo}</span>
                  <div className="text-center">
                    <p className="font-bold text-foreground group-hover:text-gold transition-colors">
                      {brand.name}
                    </p>
                    <p className="text-xs text-muted mt-0.5">{brand.tagline}</p>
                  </div>
                  {(brand.name === "Jetour" || brand.name === "Changan") && (
                    <span className="px-2 py-0.5 text-[10px] font-bold gold-gradient text-background rounded-full">
                      OFFICIAL
                    </span>
                  )}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Why Hamza Auto"
            title="Why Choose Us"
            subtitle="We make international car importing simple, transparent, and reliable."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {whyUs.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 p-6 bg-surface-light rounded-2xl border border-border hover:border-gold/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6 text-background" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-muted">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Customer Stories"
            title="What Our Customers Say"
            subtitle="Hundreds of satisfied customers across Ghana trust Hamza Auto."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sampleTestimonials.map((testimonial, i) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 bg-surface rounded-2xl border border-border"
              >
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: testimonial.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-foreground mb-4 leading-relaxed">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center text-background font-bold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-muted">
                      {testimonial.location} · {testimonial.carPurchased}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1920&q=80"
            alt="Luxury car"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-background/90" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-5xl font-bold text-foreground mb-4">
              Ready to <span className="gold-text">Import Your Dream Car?</span>
            </h2>
            <p className="text-lg text-muted mb-8 max-w-2xl mx-auto">
              Whether you know exactly what you want or need guidance, our team
              is ready to help you get the perfect vehicle delivered to Ghana.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/custom-order"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 gold-gradient text-background font-bold rounded-xl hover:opacity-90 transition-opacity text-lg"
              >
                Order Your Car Today <ChevronRight className="w-5 h-5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-gold/40 text-gold font-bold rounded-xl hover:bg-gold/10 transition-colors text-lg"
              >
                Talk to Our Team
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
