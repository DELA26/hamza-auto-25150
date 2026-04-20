"use client";

import { motion } from "framer-motion";
import {
  Car,
  Package,
  DollarSign,
  Users,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";
import { sampleCars, sampleOrders, formatPrice } from "@/lib/data";

const dashboardStats = [
  {
    label: "Total Cars",
    value: sampleCars.length.toString(),
    icon: Car,
    change: "+3 this month",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    label: "Active Orders",
    value: sampleOrders.length.toString(),
    icon: Package,
    change: "+2 this week",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
  },
  {
    label: "Revenue",
    value: formatPrice(120000),
    icon: DollarSign,
    change: "+15% vs last month",
    color: "text-gold",
    bg: "bg-gold/10",
  },
  {
    label: "Customers",
    value: "48",
    icon: Users,
    change: "+8 this month",
    color: "text-purple-400",
    bg: "bg-purple-400/10",
  },
];

export default function AdminDashboard() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted">Overview of your business operations.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {dashboardStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-5 bg-surface rounded-2xl border border-border"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <span className="flex items-center gap-0.5 text-xs text-emerald-400">
                <TrendingUp className="w-3 h-3" />
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-sm text-muted">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 bg-surface rounded-2xl border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-foreground">Recent Orders</h3>
            <Link
              href="/admin/orders"
              className="text-sm text-gold hover:underline flex items-center gap-1"
            >
              View all <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {sampleOrders.map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between p-3 bg-surface-light rounded-xl"
              >
                <div>
                  <p className="font-semibold text-foreground text-sm">{order.carName}</p>
                  <p className="text-xs text-muted">{order.customerName} · {order.createdAt}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold gold-text">{formatPrice(order.totalPrice)}</p>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      order.status === "Shipped"
                        ? "bg-blue-400/10 text-blue-400"
                        : order.status === "Processing"
                        ? "bg-yellow-400/10 text-yellow-400"
                        : "bg-emerald-400/10 text-emerald-400"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 bg-surface rounded-2xl border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-foreground">Inventory by Country</h3>
          </div>
          <div className="space-y-3">
            {["China", "Dubai", "USA", "Canada"].map((country) => {
              const count = sampleCars.filter((c) => c.country === country).length;
              const pct = Math.round((count / sampleCars.length) * 100);
              return (
                <div key={country}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-foreground">{country}</span>
                    <span className="text-muted">{count} cars ({pct}%)</span>
                  </div>
                  <div className="h-2 bg-surface-light rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ delay: 0.5, duration: 0.8 }}
                      className="h-full gold-gradient rounded-full"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
