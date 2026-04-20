"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  Search,
  Package,
  Ship,
  MapPin,
  CheckCircle,
  Clock,
  Truck,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { sampleOrders } from "@/lib/data";

const statusSteps = [
  { key: "Processing", icon: Clock, label: "Processing" },
  { key: "Shipped", icon: Ship, label: "Shipped" },
  { key: "Arrived in Ghana", icon: MapPin, label: "Arrived in Ghana" },
  { key: "Ready for Pickup", icon: Package, label: "Ready for Pickup" },
  { key: "Delivered", icon: CheckCircle, label: "Delivered" },
];

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const [trackingId, setTrackingId] = useState(searchParams.get("id") || "");
  const [searched, setSearched] = useState(!!searchParams.get("id"));

  const order = searched
    ? sampleOrders.find(
        (o) =>
          o.trackingId.toLowerCase() === trackingId.toLowerCase() ||
          o.id.toLowerCase() === trackingId.toLowerCase()
      )
    : null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
  };

  const currentStepIndex = order
    ? statusSteps.findIndex((s) => s.key === order.status)
    : -1;

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Order Tracking"
          title="Track Your Order"
          subtitle="Enter your tracking ID or order reference to see the status of your vehicle shipment."
        />

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSearch}
          className="flex gap-3 mb-12"
        >
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
            <input
              type="text"
              value={trackingId}
              onChange={(e) => {
                setTrackingId(e.target.value);
                setSearched(false);
              }}
              className="w-full pl-12 pr-4 py-4 bg-surface border border-border rounded-xl text-foreground text-lg"
              placeholder="Enter tracking ID (e.g., TRK-HA-2025-001)"
            />
          </div>
          <button
            type="submit"
            className="px-8 py-4 gold-gradient text-background font-bold rounded-xl hover:opacity-90 transition-opacity"
          >
            Track
          </button>
        </motion.form>

        {searched && order && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Order Info */}
            <div className="p-6 bg-surface rounded-2xl border border-border">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-muted">Order Reference</p>
                  <p className="text-lg font-bold text-foreground">{order.trackingId}</p>
                </div>
                <span className="px-3 py-1.5 gold-gradient text-background text-sm font-bold rounded-full">
                  {order.status}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-muted">Vehicle</p>
                  <p className="text-sm font-semibold text-foreground">{order.carName}</p>
                </div>
                <div>
                  <p className="text-xs text-muted">Customer</p>
                  <p className="text-sm font-semibold text-foreground">{order.customerName}</p>
                </div>
                <div>
                  <p className="text-xs text-muted">Payment</p>
                  <p className="text-sm font-semibold text-foreground">{order.paymentStatus}</p>
                </div>
                <div>
                  <p className="text-xs text-muted">Order Date</p>
                  <p className="text-sm font-semibold text-foreground">{order.createdAt}</p>
                </div>
              </div>
            </div>

            {/* Progress Tracker */}
            <div className="p-6 bg-surface rounded-2xl border border-border">
              <h3 className="font-bold text-foreground mb-8">Shipment Progress</h3>
              <div className="relative">
                {/* Progress Line */}
                <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-border" />
                <div
                  className="absolute left-6 top-6 w-0.5 bg-gold transition-all duration-500"
                  style={{
                    height: `${Math.max(0, (currentStepIndex / (statusSteps.length - 1)) * 100)}%`,
                    maxHeight: "calc(100% - 48px)",
                  }}
                />

                <div className="space-y-8">
                  {statusSteps.map((step, i) => {
                    const isComplete = i <= currentStepIndex;
                    const isCurrent = i === currentStepIndex;
                    return (
                      <div key={step.key} className="relative flex items-start gap-4 pl-12">
                        <div
                          className={`absolute left-3 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                            isComplete
                              ? "gold-gradient"
                              : "bg-surface-light border-2 border-border"
                          } ${isCurrent ? "ring-4 ring-gold/20" : ""}`}
                        >
                          <step.icon
                            className={`w-3.5 h-3.5 ${
                              isComplete ? "text-background" : "text-muted"
                            }`}
                          />
                        </div>
                        <div>
                          <p
                            className={`font-semibold ${
                              isComplete ? "text-foreground" : "text-muted"
                            }`}
                          >
                            {step.label}
                          </p>
                          {isCurrent && (
                            <p className="text-sm text-gold mt-0.5">Current status</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="p-4 bg-surface-light rounded-xl border border-border text-center">
              <p className="text-sm text-muted">
                Need help? Contact us via{" "}
                <a
                  href="https://wa.me/233201322740"
                  className="text-gold hover:underline"
                >
                  WhatsApp
                </a>{" "}
                or email{" "}
                <a href="mailto:info@hamzaauto.com" className="text-gold hover:underline">
                  info@hamzaauto.com
                </a>
              </p>
            </div>
          </motion.div>
        )}

        {searched && !order && trackingId && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <Truck className="w-16 h-16 text-muted mx-auto mb-4" />
            <h3 className="text-xl font-bold text-foreground mb-2">Order Not Found</h3>
            <p className="text-muted mb-6">
              We couldn&apos;t find an order with tracking ID &quot;{trackingId}&quot;.
              <br />
              Please check the ID and try again.
            </p>
            <p className="text-sm text-muted">
              Demo tracking IDs: <span className="text-gold">TRK-HA-2025-001</span> or{" "}
              <span className="text-gold">TRK-HA-2025-002</span>
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-32 pb-16 text-center text-muted">Loading...</div>
      }
    >
      <TrackOrderContent />
    </Suspense>
  );
}
