"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Eye, Edit2, Truck } from "lucide-react";
import { sampleOrders, formatPrice } from "@/lib/data";
import type { Order } from "@/lib/data";

const statusOptions: Order["status"][] = [
  "Processing",
  "Shipped",
  "Arrived in Ghana",
  "Ready for Pickup",
  "Delivered",
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState(sampleOrders);
  const [search, setSearch] = useState("");
  const [editingOrder, setEditingOrder] = useState<string | null>(null);

  const filtered = orders.filter(
    (o) =>
      o.carName.toLowerCase().includes(search.toLowerCase()) ||
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.trackingId.toLowerCase().includes(search.toLowerCase())
  );

  const updateStatus = (orderId: string, newStatus: Order["status"]) => {
    setOrders(
      orders.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    setEditingOrder(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Manage Orders</h1>
          <p className="text-muted">{orders.length} total orders</p>
        </div>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by car, customer, or tracking ID..."
          className="w-full pl-11 pr-4 py-3 bg-surface border border-border rounded-xl text-foreground"
        />
      </div>

      <div className="space-y-4">
        {filtered.map((order) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-5 bg-surface rounded-2xl border border-border"
          >
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-foreground">{order.carName}</h3>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      order.status === "Shipped"
                        ? "bg-blue-400/10 text-blue-400"
                        : order.status === "Processing"
                        ? "bg-yellow-400/10 text-yellow-400"
                        : order.status === "Arrived in Ghana"
                        ? "bg-purple-400/10 text-purple-400"
                        : order.status === "Ready for Pickup"
                        ? "bg-emerald-400/10 text-emerald-400"
                        : "bg-gold/10 text-gold"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
                <p className="text-sm text-muted">
                  {order.customerName} · {order.customerEmail}
                </p>
                <p className="text-xs text-muted">
                  Tracking: <span className="text-gold">{order.trackingId}</span> · Ordered: {order.createdAt}
                </p>
              </div>

              <div className="text-right space-y-1">
                <p className="text-lg font-bold gold-text">{formatPrice(order.totalPrice)}</p>
                <p className="text-xs text-muted">
                  Paid: {formatPrice(order.amountPaid)} ·{" "}
                  <span
                    className={
                      order.paymentStatus === "Fully Paid"
                        ? "text-emerald-400"
                        : "text-yellow-400"
                    }
                  >
                    {order.paymentStatus}
                  </span>
                </p>
              </div>
            </div>

            {editingOrder === order.id && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mt-4 pt-4 border-t border-border"
              >
                <p className="text-sm font-medium text-foreground mb-2">Update Status:</p>
                <div className="flex flex-wrap gap-2">
                  {statusOptions.map((status) => (
                    <button
                      key={status}
                      onClick={() => updateStatus(order.id, status)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        order.status === status
                          ? "gold-gradient text-background"
                          : "bg-surface-light border border-border text-muted hover:border-gold/30"
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            <div className="flex gap-2 mt-4 pt-4 border-t border-border/50">
              <button
                onClick={() =>
                  setEditingOrder(editingOrder === order.id ? null : order.id)
                }
                className="flex items-center gap-1 px-3 py-1.5 text-xs text-muted hover:text-gold transition-colors border border-border rounded-lg"
              >
                <Truck className="w-3 h-3" /> Update Status
              </button>
              <button className="flex items-center gap-1 px-3 py-1.5 text-xs text-muted hover:text-gold transition-colors border border-border rounded-lg">
                <Eye className="w-3 h-3" /> View Details
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
