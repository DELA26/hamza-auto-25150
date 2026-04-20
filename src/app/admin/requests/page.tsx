"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Mail, Phone, MessageCircle } from "lucide-react";
import type { CustomRequest } from "@/lib/data";

const sampleRequests: CustomRequest[] = [
  {
    id: "REQ-001",
    brand: "Toyota",
    model: "RAV4",
    budget: 30000,
    country: "USA",
    year: 2024,
    condition: "New",
    customerName: "Kwame Amoah",
    customerEmail: "kwame@example.com",
    customerPhone: "+233 24 555 1234",
    notes: "Prefer white or silver color. Need it within 6 weeks.",
    status: "New",
    createdAt: "2025-04-02",
  },
  {
    id: "REQ-002",
    brand: "Jetour",
    model: "T2",
    budget: 40000,
    country: "China",
    year: 2025,
    condition: "New",
    customerName: "Adwoa Mensah",
    customerEmail: "adwoa@example.com",
    customerPhone: "+233 20 777 5678",
    notes: "Want the full adventure package with roof tent.",
    status: "Quoted",
    createdAt: "2025-03-28",
  },
  {
    id: "REQ-003",
    brand: "Mercedes-Benz",
    model: "C300",
    budget: 55000,
    country: "Canada",
    year: 2023,
    condition: "Used",
    customerName: "Yaw Osei",
    customerEmail: "yaw@example.com",
    customerPhone: "+233 27 999 8765",
    notes: "Low mileage preferred, under 30,000km. AMG package if possible.",
    status: "New",
    createdAt: "2025-04-03",
  },
];

const statusColors: Record<string, string> = {
  New: "bg-blue-400/10 text-blue-400",
  Quoted: "bg-yellow-400/10 text-yellow-400",
  Accepted: "bg-emerald-400/10 text-emerald-400",
  Rejected: "bg-red-400/10 text-red-400",
};

export default function AdminRequestsPage() {
  const [requests, setRequests] = useState(sampleRequests);
  const [search, setSearch] = useState("");

  const filtered = requests.filter(
    (r) =>
      r.customerName.toLowerCase().includes(search.toLowerCase()) ||
      r.brand.toLowerCase().includes(search.toLowerCase()) ||
      r.model.toLowerCase().includes(search.toLowerCase())
  );

  const updateStatus = (id: string, status: CustomRequest["status"]) => {
    setRequests(requests.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">Custom Requests</h1>
        <p className="text-muted">{requests.length} customer requests</p>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by customer, brand, or model..."
          className="w-full pl-11 pr-4 py-3 bg-surface border border-border rounded-xl text-foreground"
        />
      </div>

      <div className="space-y-4">
        {filtered.map((request) => (
          <motion.div
            key={request.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-5 bg-surface rounded-2xl border border-border"
          >
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-foreground">
                    {request.brand} {request.model}
                  </h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[request.status]}`}>
                    {request.status}
                  </span>
                </div>
                <p className="text-sm text-muted">
                  {request.year} · {request.condition} · {request.country}
                </p>
                <p className="text-sm text-gold font-semibold mt-1">
                  Budget: ${request.budget.toLocaleString()}
                </p>
              </div>

              <div className="text-right text-sm space-y-1">
                <p className="font-semibold text-foreground">{request.customerName}</p>
                <p className="text-muted flex items-center gap-1 justify-end">
                  <Mail className="w-3 h-3" /> {request.customerEmail}
                </p>
                <p className="text-muted flex items-center gap-1 justify-end">
                  <Phone className="w-3 h-3" /> {request.customerPhone}
                </p>
              </div>
            </div>

            {request.notes && (
              <div className="mt-3 p-3 bg-surface-light rounded-xl">
                <p className="text-sm text-muted">
                  <span className="text-foreground font-medium">Notes:</span> {request.notes}
                </p>
              </div>
            )}

            <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/50">
              <div className="flex gap-2">
                {(["New", "Quoted", "Accepted", "Rejected"] as CustomRequest["status"][]).map(
                  (status) => (
                    <button
                      key={status}
                      onClick={() => updateStatus(request.id, status)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        request.status === status
                          ? "gold-gradient text-background"
                          : "bg-surface-light border border-border text-muted hover:border-gold/30"
                      }`}
                    >
                      {status}
                    </button>
                  )
                )}
              </div>
              <a
                href={`https://wa.me/${request.customerPhone.replace(/\s+/g, "").replace("+", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 px-3 py-1.5 text-xs text-[#25D366] border border-[#25D366]/30 rounded-lg hover:bg-[#25D366]/10 transition-colors"
              >
                <MessageCircle className="w-3 h-3" /> WhatsApp
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
