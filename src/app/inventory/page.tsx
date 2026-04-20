"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { sampleCars, brands, countries } from "@/lib/data";
import CarCard from "@/components/CarCard";
import SectionHeading from "@/components/SectionHeading";

export default function InventoryPage() {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedCondition, setSelectedCondition] = useState("");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200000]);
  const [sortBy, setSortBy] = useState("featured");

  const filteredCars = useMemo(() => {
    let cars = [...sampleCars];

    if (selectedBrand) cars = cars.filter((c) => c.brand === selectedBrand);
    if (selectedCountry) cars = cars.filter((c) => c.country === selectedCountry);
    if (selectedCondition) cars = cars.filter((c) => c.condition === selectedCondition);
    cars = cars.filter((c) => c.price >= priceRange[0] && c.price <= priceRange[1]);

    if (sortBy === "price-low") cars.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-high") cars.sort((a, b) => b.price - a.price);
    else if (sortBy === "newest") cars.sort((a, b) => b.year - a.year);
    else cars.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

    return cars;
  }, [selectedBrand, selectedCountry, selectedCondition, priceRange, sortBy]);

  const clearFilters = () => {
    setSelectedBrand("");
    setSelectedCountry("");
    setSelectedCondition("");
    setPriceRange([0, 200000]);
  };

  const hasFilters = selectedBrand || selectedCountry || selectedCondition || priceRange[0] > 0 || priceRange[1] < 200000;

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Our Inventory"
          title="Browse All Vehicles"
          subtitle="Find your perfect car from our curated collection of premium imports."
        />

        {/* Filter Bar */}
        <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="flex items-center gap-2 px-4 py-2.5 bg-surface border border-border rounded-xl text-sm text-foreground hover:border-gold/40 transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {hasFilters && (
                <span className="w-2 h-2 rounded-full bg-gold" />
              )}
            </button>

            {hasFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 px-3 py-2 text-sm text-muted hover:text-gold transition-colors"
              >
                <X className="w-3.5 h-3.5" /> Clear all
              </button>
            )}

            {selectedBrand && (
              <span className="flex items-center gap-1 px-3 py-1.5 bg-gold/10 border border-gold/30 rounded-full text-xs text-gold">
                {selectedBrand}
                <button onClick={() => setSelectedBrand("")}><X className="w-3 h-3" /></button>
              </span>
            )}
            {selectedCountry && (
              <span className="flex items-center gap-1 px-3 py-1.5 bg-gold/10 border border-gold/30 rounded-full text-xs text-gold">
                {selectedCountry}
                <button onClick={() => setSelectedCountry("")}><X className="w-3 h-3" /></button>
              </span>
            )}
            {selectedCondition && (
              <span className="flex items-center gap-1 px-3 py-1.5 bg-gold/10 border border-gold/30 rounded-full text-xs text-gold">
                {selectedCondition}
                <button onClick={() => setSelectedCondition("")}><X className="w-3 h-3" /></button>
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-muted">{filteredCars.length} vehicles</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 bg-surface border border-border rounded-xl text-sm text-foreground"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest First</option>
            </select>
          </div>
        </div>

        {/* Filter Panel */}
        {filtersOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-8 p-6 bg-surface rounded-2xl border border-border"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Brand</label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full px-3 py-2.5 bg-surface-light border border-border rounded-xl text-sm text-foreground"
                >
                  <option value="">All Brands</option>
                  {brands.map((b) => (
                    <option key={b.name} value={b.name}>{b.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Country</label>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="w-full px-3 py-2.5 bg-surface-light border border-border rounded-xl text-sm text-foreground"
                >
                  <option value="">All Countries</option>
                  {countries.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Condition</label>
                <select
                  value={selectedCondition}
                  onChange={(e) => setSelectedCondition(e.target.value)}
                  className="w-full px-3 py-2.5 bg-surface-light border border-border rounded-xl text-sm text-foreground"
                >
                  <option value="">All Conditions</option>
                  <option value="New">New</option>
                  <option value="Used">Used</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Max Price: ${priceRange[1].toLocaleString()}
                </label>
                <input
                  type="range"
                  min={0}
                  max={200000}
                  step={5000}
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="w-full accent-[#d4a853]"
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* Cars Grid */}
        {filteredCars.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCars.map((car, i) => (
              <CarCard key={car.id} car={car} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl text-muted mb-4">No vehicles match your filters.</p>
            <button
              onClick={clearFilters}
              className="px-6 py-3 gold-gradient text-background font-semibold rounded-xl"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
