"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  CreditCard,
  Smartphone,
  Building2,
  CheckCircle,
  Lock,
  ArrowLeft,
  FileText,
} from "lucide-react";
import Link from "next/link";
import { sampleCars, formatPrice } from "@/lib/data";
import { useAppStore } from "@/lib/store";

function PaymentContent() {
  const searchParams = useSearchParams();
  const { currency } = useAppStore();
  const carId = searchParams.get("car");
  const paymentType = searchParams.get("type") || "full";

  const car = sampleCars.find((c) => c.id === carId);
  const [method, setMethod] = useState<"momo" | "card" | "bank">("momo");
  const [confirmed, setConfirmed] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const amount = car
    ? paymentType === "deposit"
      ? Math.round(car.price * 0.3)
      : car.price
    : 0;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
  };

  if (confirmed) {
    const trackingId = `TRK-HA-${Date.now().toString(36).toUpperCase()}`;
    return (
      <div className="pt-32 pb-16 min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full mx-auto px-4"
        >
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Payment Confirmed!</h2>
            <p className="text-muted">Your order has been placed successfully.</p>
          </div>

          <div className="p-6 bg-surface rounded-2xl border border-border space-y-4">
            <div className="flex items-center gap-3 p-4 bg-surface-light rounded-xl">
              <FileText className="w-5 h-5 text-gold" />
              <div>
                <p className="text-xs text-muted">Order Reference</p>
                <p className="font-bold text-foreground">{trackingId}</p>
              </div>
            </div>

            {car && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Vehicle</span>
                  <span className="text-foreground">{car.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Payment Type</span>
                  <span className="text-foreground capitalize">{paymentType}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Amount Paid</span>
                  <span className="font-bold gold-text">{formatPrice(amount, currency)}</span>
                </div>
                {paymentType === "deposit" && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Remaining Balance</span>
                    <span className="text-foreground">
                      {formatPrice(car.price - amount, currency)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Method</span>
                  <span className="text-foreground capitalize">{method === "momo" ? "Mobile Money" : method === "card" ? "Card" : "Bank Transfer"}</span>
                </div>
              </div>
            )}

            <hr className="border-border" />
            <p className="text-xs text-muted text-center">
              A confirmation email has been sent to {form.email || "your email"}.
              You can track your order using the reference above.
            </p>
          </div>

          <div className="flex gap-3 mt-6">
            <Link
              href={`/track-order?id=${trackingId}`}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 gold-gradient text-background font-semibold rounded-xl"
            >
              Track Order
            </Link>
            <Link
              href="/"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 border border-border text-foreground rounded-xl hover:border-gold transition-colors"
            >
              Back Home
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href={car ? `/inventory/${car.id}` : "/inventory"}
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-gold transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Payment Form */}
          <div className="lg:col-span-3">
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div className="p-6 bg-surface rounded-2xl border border-border space-y-4">
                <h2 className="text-xl font-bold text-foreground">Your Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-muted mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-surface-light border border-border rounded-xl text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted mb-1.5">Email *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-surface-light border border-border rounded-xl text-foreground"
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
                    />
                  </div>
                </div>
              </div>

              <div className="p-6 bg-surface rounded-2xl border border-border space-y-4">
                <h2 className="text-xl font-bold text-foreground">Payment Method</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { id: "momo" as const, icon: Smartphone, label: "Mobile Money", desc: "MTN, Vodafone, AirtelTigo" },
                    { id: "card" as const, icon: CreditCard, label: "Card", desc: "Visa / Mastercard" },
                    { id: "bank" as const, icon: Building2, label: "Bank Transfer", desc: "Direct transfer" },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMethod(m.id)}
                      className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                        method === m.id
                          ? "border-gold bg-gold/10"
                          : "border-border hover:border-gold/30"
                      }`}
                    >
                      <m.icon className={`w-6 h-6 ${method === m.id ? "text-gold" : "text-muted"}`} />
                      <span className={`text-sm font-semibold ${method === m.id ? "text-gold" : "text-foreground"}`}>
                        {m.label}
                      </span>
                      <span className="text-xs text-muted">{m.desc}</span>
                    </button>
                  ))}
                </div>

                {method === "momo" && (
                  <div className="p-4 bg-surface-light rounded-xl space-y-3">
                    <label className="block text-sm font-medium text-muted mb-1.5">
                      Mobile Money Number
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-foreground"
                      placeholder="024 XXX XXXX"
                    />
                    <div className="flex gap-2">
                      {["MTN", "Vodafone", "AirtelTigo"].map((p) => (
                        <span key={p} className="px-3 py-1 bg-surface rounded-full text-xs text-muted border border-border">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {method === "card" && (
                  <div className="p-4 bg-surface-light rounded-xl space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-muted mb-1.5">Card Number</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-foreground"
                        placeholder="1234 5678 9012 3456"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-muted mb-1.5">Expiry</label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-foreground"
                          placeholder="MM/YY"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-muted mb-1.5">CVV</label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 bg-surface border border-border rounded-xl text-foreground"
                          placeholder="123"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {method === "bank" && (
                  <div className="p-4 bg-surface-light rounded-xl space-y-2">
                    <h4 className="font-semibold text-foreground text-sm">Bank Transfer Details</h4>
                    <div className="space-y-1.5 text-sm">
                      <p className="text-muted">Bank: <span className="text-foreground">Ghana Commercial Bank</span></p>
                      <p className="text-muted">Account Name: <span className="text-foreground">Hamza Auto Ltd</span></p>
                      <p className="text-muted">Account Number: <span className="text-foreground">XXXX-XXXX-XXXX</span></p>
                      <p className="text-muted">Branch: <span className="text-foreground">Tema Branch</span></p>
                    </div>
                    <p className="text-xs text-gold mt-2">
                      Send proof of payment to info@hamzaauto.com
                    </p>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 gold-gradient text-background font-bold rounded-xl hover:opacity-90 transition-opacity text-lg"
              >
                <Lock className="w-5 h-5" /> Pay {formatPrice(amount, currency)}
              </button>

              <p className="text-xs text-muted text-center flex items-center justify-center gap-1">
                <Lock className="w-3 h-3" /> Secured with SSL encryption. Your payment is protected.
              </p>
            </motion.form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="sticky top-28 p-6 bg-surface rounded-2xl border border-border space-y-4"
            >
              <h3 className="font-bold text-foreground">Order Summary</h3>
              {car && (
                <>
                  <div className="p-4 bg-surface-light rounded-xl">
                    <p className="font-semibold text-foreground">{car.name}</p>
                    <p className="text-sm text-muted">{car.year} · {car.condition} · {car.country}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted">Vehicle Price</span>
                      <span className="text-foreground">{formatPrice(car.price, currency)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted">Payment Type</span>
                      <span className="text-foreground capitalize">
                        {paymentType === "deposit" ? "30% Deposit" : "Full Payment"}
                      </span>
                    </div>
                    <hr className="border-border" />
                    <div className="flex justify-between font-bold">
                      <span className="text-foreground">Amount Due</span>
                      <span className="gold-text">{formatPrice(amount, currency)}</span>
                    </div>
                    {paymentType === "deposit" && (
                      <p className="text-xs text-muted">
                        Remaining balance of {formatPrice(car.price - amount, currency)} due before shipping.
                      </p>
                    )}
                  </div>
                </>
              )}
              {!car && (
                <p className="text-muted text-sm">No vehicle selected. Please select a car from inventory first.</p>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-32 pb-16 text-center text-muted">Loading payment...</div>
      }
    >
      <PaymentContent />
    </Suspense>
  );
}
