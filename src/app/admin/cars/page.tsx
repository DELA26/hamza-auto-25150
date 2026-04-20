"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Edit2, Trash2, Search, Eye } from "lucide-react";
import Link from "next/link";
import { sampleCars, formatPrice } from "@/lib/data";

export default function AdminCarsPage() {
  const [cars, setCars] = useState(sampleCars);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const filtered = cars.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.brand.toLowerCase().includes(search.toLowerCase())
  );

  const deleteCar = (id: string) => {
    if (confirm("Are you sure you want to delete this car?")) {
      setCars(cars.filter((c) => c.id !== id));
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Manage Cars</h1>
          <p className="text-muted">{cars.length} vehicles in inventory</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-2 px-5 py-2.5 gold-gradient text-background font-semibold rounded-xl"
        >
          <Plus className="w-4 h-4" /> Add Car
        </button>
      </div>

      {showForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mb-8 p-6 bg-surface rounded-2xl border border-border"
        >
          <h3 className="font-bold text-foreground mb-4">Add New Vehicle</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { label: "Name", placeholder: "e.g., Toyota Camry XSE" },
              { label: "Brand", placeholder: "e.g., Toyota" },
              { label: "Model", placeholder: "e.g., Camry XSE" },
              { label: "Year", placeholder: "2025", type: "number" },
              { label: "Price (USD)", placeholder: "35000", type: "number" },
              { label: "Country", placeholder: "China / Dubai / USA / Canada" },
              { label: "Condition", placeholder: "New / Used" },
              { label: "Fuel Type", placeholder: "Petrol / Diesel / Hybrid" },
              { label: "Engine", placeholder: "2.5L Hybrid" },
            ].map((field) => (
              <div key={field.label}>
                <label className="block text-sm font-medium text-muted mb-1">{field.label}</label>
                <input
                  type={field.type || "text"}
                  placeholder={field.placeholder}
                  className="w-full px-3 py-2.5 bg-surface-light border border-border rounded-xl text-foreground text-sm"
                />
              </div>
            ))}
          </div>
          <div className="flex gap-3 mt-6">
            <button className="px-5 py-2.5 gold-gradient text-background font-semibold rounded-xl text-sm">
              Save Vehicle
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="px-5 py-2.5 border border-border text-muted rounded-xl text-sm hover:text-foreground transition-colors"
            >
              Cancel
            </button>
          </div>
        </motion.div>
      )}

      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or brand..."
          className="w-full pl-11 pr-4 py-3 bg-surface border border-border rounded-xl text-foreground"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 text-xs font-semibold text-muted uppercase">Vehicle</th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-muted uppercase hidden sm:table-cell">Country</th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-muted uppercase hidden md:table-cell">Condition</th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-muted uppercase">Price</th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-muted uppercase hidden lg:table-cell">Featured</th>
              <th className="text-right py-3 px-4 text-xs font-semibold text-muted uppercase">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((car) => (
              <tr key={car.id} className="border-b border-border/50 hover:bg-surface-light transition-colors">
                <td className="py-3 px-4">
                  <div>
                    <p className="font-semibold text-foreground text-sm">{car.name}</p>
                    <p className="text-xs text-muted">{car.brand} · {car.year}</p>
                  </div>
                </td>
                <td className="py-3 px-4 hidden sm:table-cell">
                  <span className="text-sm text-muted">{car.country}</span>
                </td>
                <td className="py-3 px-4 hidden md:table-cell">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${car.condition === "New" ? "bg-emerald-400/10 text-emerald-400" : "bg-blue-400/10 text-blue-400"}`}>
                    {car.condition}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <span className="font-bold gold-text text-sm">{formatPrice(car.price)}</span>
                </td>
                <td className="py-3 px-4 hidden lg:table-cell">
                  <span className={`text-xs ${car.featured ? "text-gold" : "text-muted"}`}>
                    {car.featured ? "Yes" : "No"}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      href={`/inventory/${car.id}`}
                      className="p-2 text-muted hover:text-foreground transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                    <button className="p-2 text-muted hover:text-gold transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteCar(car.id)}
                      className="p-2 text-muted hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
