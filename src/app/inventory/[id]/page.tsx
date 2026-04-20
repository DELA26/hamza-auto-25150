"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  MapPin,
  Fuel,
  Gauge,
  Calendar,
  Palette,
  Settings,
  Check,
  Share2,
  Heart,
  MessageCircle,
} from "lucide-react";
import { sampleCars, formatPrice } from "@/lib/data";
import { useAppStore } from "@/lib/store";

export default function CarDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { currency } = useAppStore();
  const [selectedImage, setSelectedImage] = useState(0);
  const car = sampleCars.find((c) => c.id === id);

  if (!car) {
    return (
      <div className="pt-32 pb-16 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">Car not found</h1>
        <Link href="/inventory" className="text-gold hover:underline">
          Back to inventory
        </Link>
      </div>
    );
  }

  const deposit = Math.round(car.price * 0.3);

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/inventory"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-gold transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Inventory
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4">
              <Image
                src={car.images[selectedImage]}
                alt={car.name}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute top-4 left-4 flex gap-2">
                {car.condition === "New" && (
                  <span className="px-3 py-1.5 bg-emerald-500/90 text-white text-sm font-semibold rounded-full">
                    New
                  </span>
                )}
                <span className="px-3 py-1.5 glass text-foreground text-sm font-semibold rounded-full">
                  {car.country}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {car.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-colors ${
                    selectedImage === i ? "border-gold" : "border-transparent"
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <p className="text-sm text-gold font-semibold mb-1">{car.brand}</p>
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
                {car.name}
              </h1>
              <p className="text-muted">{car.description}</p>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold gold-text">
                {formatPrice(car.price, currency)}
              </span>
              {car.condition === "Used" && (
                <span className="text-sm text-muted">
                  {car.mileage.toLocaleString()} km
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { icon: Calendar, label: "Year", value: car.year },
                { icon: Fuel, label: "Fuel", value: car.fuelType },
                { icon: Gauge, label: "Transmission", value: car.transmission },
                { icon: Settings, label: "Engine", value: car.engine },
                { icon: Palette, label: "Color", value: car.color },
                { icon: MapPin, label: "Origin", value: car.country },
              ].map((spec) => (
                <div
                  key={spec.label}
                  className="p-3 bg-surface rounded-xl border border-border"
                >
                  <div className="flex items-center gap-1.5 text-xs text-muted mb-1">
                    <spec.icon className="w-3.5 h-3.5" />
                    {spec.label}
                  </div>
                  <p className="font-semibold text-foreground text-sm">{spec.value}</p>
                </div>
              ))}
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-3">Key Features</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {car.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2 text-sm text-muted">
                    <Check className="w-4 h-4 text-gold shrink-0" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 bg-surface rounded-2xl border border-gold/20 space-y-3">
              <h3 className="font-bold text-foreground">Payment Options</h3>
              <div className="flex items-center justify-between p-3 bg-surface-light rounded-xl">
                <span className="text-sm text-muted">Full Payment</span>
                <span className="font-bold gold-text">{formatPrice(car.price, currency)}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-surface-light rounded-xl">
                <span className="text-sm text-muted">30% Deposit</span>
                <span className="font-bold text-foreground">{formatPrice(deposit, currency)}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href={`/payment?car=${car.id}&type=full`}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 gold-gradient text-background font-bold rounded-xl hover:opacity-90 transition-opacity"
              >
                Order Now
              </Link>
              <Link
                href={`/payment?car=${car.id}&type=deposit`}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 border-2 border-gold/40 text-gold font-bold rounded-xl hover:bg-gold/10 transition-colors"
              >
                Pay Deposit ({formatPrice(deposit, currency)})
              </Link>
            </div>

            <div className="flex gap-3">
              <a
                href={`https://wa.me/233201322740?text=Hi! I'm interested in the ${car.name} (${formatPrice(car.price, currency)})`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm text-muted hover:text-[#25D366] hover:border-[#25D366] transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
              <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm text-muted hover:text-gold hover:border-gold transition-colors">
                <Heart className="w-4 h-4" /> Save
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm text-muted hover:text-gold hover:border-gold transition-colors">
                <Share2 className="w-4 h-4" /> Share
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
