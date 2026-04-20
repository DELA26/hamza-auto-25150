"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, Car, Globe, DollarSign, Calendar } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

export default function CustomOrderPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    brand: "",
    model: "",
    year: "",
    condition: "",
    country: "",
    budget: "",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  if (submitted) {
    return (
      <div className="pt-32 pb-16 min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md mx-auto px-4"
        >
          <div className="w-20 h-20 gold-gradient rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-background" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-3">Request Submitted!</h2>
          <p className="text-muted mb-8">
            Thank you for your custom order request. Our team will review it and
            send you a quotation within 24 hours.
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 gold-gradient text-background font-semibold rounded-xl"
          >
            Back to Home
          </a>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Custom Order"
          title="Request Any Car"
          subtitle="Can't find what you're looking for? Tell us exactly what you want and we'll source it from anywhere in the world."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          {[
            { icon: Car, title: "Any Brand", desc: "We source from all major brands worldwide" },
            { icon: Globe, title: "Any Country", desc: "China, Dubai, USA, Canada and more" },
            { icon: DollarSign, title: "Any Budget", desc: "We'll find the best match for your range" },
          ].map((item, i) => (
            <div
              key={item.title}
              className="flex items-start gap-3 p-5 bg-surface rounded-2xl border border-border"
            >
              <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center shrink-0">
                <item.icon className="w-5 h-5 text-background" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">{item.title}</h4>
                <p className="text-sm text-muted">{item.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onSubmit={handleSubmit}
          className="p-8 bg-surface rounded-2xl border border-border space-y-6"
        >
          <h3 className="text-xl font-bold text-foreground mb-2">Your Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-muted mb-1.5">Full Name *</label>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-surface-light border border-border rounded-xl text-foreground"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-muted mb-1.5">Phone *</label>
              <input
                type="tel"
                name="phone"
                required
                value={form.phone}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-surface-light border border-border rounded-xl text-foreground"
                placeholder="+233 XX XXX XXXX"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-muted mb-1.5">Email *</label>
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-surface-light border border-border rounded-xl text-foreground"
                placeholder="your@email.com"
              />
            </div>
          </div>

          <hr className="border-border" />
          <h3 className="text-xl font-bold text-foreground mb-2">Car Preferences</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-muted mb-1.5">Brand *</label>
              <input
                type="text"
                name="brand"
                required
                value={form.brand}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-surface-light border border-border rounded-xl text-foreground"
                placeholder="e.g., Toyota, BMW, Jetour"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-muted mb-1.5">Model</label>
              <input
                type="text"
                name="model"
                value={form.model}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-surface-light border border-border rounded-xl text-foreground"
                placeholder="e.g., Camry, X5, Dashing"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-muted mb-1.5">Year Preference</label>
              <select
                name="year"
                value={form.year}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-surface-light border border-border rounded-xl text-foreground"
              >
                <option value="">Any Year</option>
                <option value="2025">2025</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>
                <option value="2021">2021 or older</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-muted mb-1.5">Condition</label>
              <select
                name="condition"
                value={form.condition}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-surface-light border border-border rounded-xl text-foreground"
              >
                <option value="">No Preference</option>
                <option value="New">Brand New</option>
                <option value="Used">Used</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-muted mb-1.5">Country Preference</label>
              <select
                name="country"
                value={form.country}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-surface-light border border-border rounded-xl text-foreground"
              >
                <option value="">Any Country</option>
                <option value="China">China</option>
                <option value="Dubai">Dubai (UAE)</option>
                <option value="USA">USA</option>
                <option value="Canada">Canada</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-muted mb-1.5">Budget (USD) *</label>
              <input
                type="text"
                name="budget"
                required
                value={form.budget}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-surface-light border border-border rounded-xl text-foreground"
                placeholder="e.g., $20,000 - $35,000"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-muted mb-1.5">
              Additional Notes
            </label>
            <textarea
              name="notes"
              rows={4}
              value={form.notes}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-surface-light border border-border rounded-xl text-foreground resize-none"
              placeholder="Any specific features, color preferences, or other requirements..."
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 gold-gradient text-background font-bold rounded-xl hover:opacity-90 transition-opacity text-lg"
          >
            <Send className="w-5 h-5" /> Submit Request
          </button>
        </motion.form>
      </div>
    </div>
  );
}
