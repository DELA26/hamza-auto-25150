"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Fuel, Gauge, Calendar } from "lucide-react";
import { Car, formatPrice } from "@/lib/data";
import { useAppStore } from "@/lib/store";

export default function CarCard({ car, index = 0 }: { car: Car; index?: number }) {
  const { currency } = useAppStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link
        href={`/inventory/${car.id}`}
        className="group block bg-surface rounded-2xl overflow-hidden border border-border hover:border-gold/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,168,83,0.1)]"
      >
        <div className="relative h-56 overflow-hidden">
          <Image
            src={car.images[0]}
            alt={car.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            {car.condition === "New" && (
              <span className="px-2.5 py-1 bg-emerald-500/90 text-white text-xs font-semibold rounded-full">
                New
              </span>
            )}
            <span className="px-2.5 py-1 bg-surface/80 backdrop-blur text-foreground text-xs font-semibold rounded-full border border-border">
              {car.country}
            </span>
          </div>
          {car.featured && (
            <div className="absolute top-3 right-3 px-2.5 py-1 gold-gradient text-background text-xs font-bold rounded-full">
              Featured
            </div>
          )}
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-bold text-foreground group-hover:text-gold transition-colors">
                {car.name}
              </h3>
              <p className="text-sm text-muted">{car.brand}</p>
            </div>
            <p className="text-lg font-bold gold-text">{formatPrice(car.price, currency)}</p>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-4">
            <div className="flex items-center gap-1.5 text-xs text-muted">
              <Calendar className="w-3.5 h-3.5" />
              {car.year}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted">
              <Fuel className="w-3.5 h-3.5" />
              {car.fuelType}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted">
              <Gauge className="w-3.5 h-3.5" />
              {car.transmission}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted">
              <MapPin className="w-3.5 h-3.5" />
              {car.country}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
