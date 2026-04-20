"use client";

import { motion } from "framer-motion";
import { DollarSign, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { sampleOrders, formatPrice } from "@/lib/data";

const payments = [
  {
    id: "PAY-001",
    orderId: "ORD-001",
    customer: "Kofi Mensah",
    car: "Jetour Dashing 2025",
    amount: 35000,
    type: "Full Payment",
    method: "Mobile Money (MTN)",
    status: "Completed",
    date: "2025-03-15",
  },
  {
    id: "PAY-002",
    orderId: "ORD-002",
    customer: "Ama Asante",
    car: "Toyota Land Cruiser 300",
    amount: 25500,
    type: "30% Deposit",
    method: "Bank Transfer",
    status: "Completed",
    date: "2025-04-01",
  },
  {
    id: "PAY-003",
    orderId: "ORD-002",
    customer: "Ama Asante",
    car: "Toyota Land Cruiser 300",
    amount: 59500,
    type: "Remaining Balance",
    method: "Pending",
    status: "Pending",
    date: "-",
  },
];

const totalReceived = payments
  .filter((p) => p.status === "Completed")
  .reduce((sum, p) => sum + p.amount, 0);
const totalPending = payments
  .filter((p) => p.status === "Pending")
  .reduce((sum, p) => sum + p.amount, 0);

export default function AdminPaymentsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Payments</h1>
        <p className="text-muted">Track all payment transactions</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="p-5 bg-surface rounded-2xl border border-border">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-400/10 flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4 text-emerald-400" />
            </div>
            <span className="text-sm text-muted">Received</span>
          </div>
          <p className="text-2xl font-bold text-emerald-400">{formatPrice(totalReceived)}</p>
        </div>
        <div className="p-5 bg-surface rounded-2xl border border-border">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-yellow-400/10 flex items-center justify-center">
              <DollarSign className="w-4 h-4 text-yellow-400" />
            </div>
            <span className="text-sm text-muted">Pending</span>
          </div>
          <p className="text-2xl font-bold text-yellow-400">{formatPrice(totalPending)}</p>
        </div>
        <div className="p-5 bg-surface rounded-2xl border border-border">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center">
              <DollarSign className="w-4 h-4 text-gold" />
            </div>
            <span className="text-sm text-muted">Total Value</span>
          </div>
          <p className="text-2xl font-bold gold-text">
            {formatPrice(totalReceived + totalPending)}
          </p>
        </div>
      </div>

      <div className="bg-surface rounded-2xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-surface-light">
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted uppercase">Transaction</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted uppercase hidden sm:table-cell">Customer</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted uppercase hidden md:table-cell">Type</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted uppercase hidden lg:table-cell">Method</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted uppercase">Amount</th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted uppercase">Status</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <motion.tr
                  key={payment.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="border-b border-border/50 hover:bg-surface-light transition-colors"
                >
                  <td className="py-3 px-4">
                    <p className="font-semibold text-foreground text-sm">{payment.id}</p>
                    <p className="text-xs text-muted">{payment.car}</p>
                  </td>
                  <td className="py-3 px-4 hidden sm:table-cell">
                    <p className="text-sm text-foreground">{payment.customer}</p>
                    <p className="text-xs text-muted">{payment.date}</p>
                  </td>
                  <td className="py-3 px-4 hidden md:table-cell">
                    <span className="text-sm text-muted">{payment.type}</span>
                  </td>
                  <td className="py-3 px-4 hidden lg:table-cell">
                    <span className="text-sm text-muted">{payment.method}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-bold gold-text text-sm">{formatPrice(payment.amount)}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`text-xs px-2 py-1 rounded-full font-medium ${
                        payment.status === "Completed"
                          ? "bg-emerald-400/10 text-emerald-400"
                          : "bg-yellow-400/10 text-yellow-400"
                      }`}
                    >
                      {payment.status}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
