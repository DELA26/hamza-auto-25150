"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Car,
  LayoutDashboard,
  Package,
  Users,
  CreditCard,
  Settings,
  FileText,
  LogOut,
} from "lucide-react";

const sidebarLinks = [
  { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/cars", icon: Car, label: "Cars" },
  { href: "/admin/orders", icon: Package, label: "Orders" },
  { href: "/admin/requests", icon: FileText, label: "Requests" },
  { href: "/admin/payments", icon: CreditCard, label: "Payments" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen pt-20">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col bg-surface border-r border-border p-4 gap-1 fixed top-20 bottom-0 left-0 overflow-y-auto">
        <div className="mb-4 px-3">
          <h3 className="text-xs font-semibold text-muted uppercase tracking-wider">
            Admin Panel
          </h3>
        </div>

        {sidebarLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive
                  ? "bg-gold/10 text-gold border border-gold/20"
                  : "text-muted hover:text-foreground hover:bg-surface-light"
              }`}
            >
              <link.icon className="w-4 h-4" />
              {link.label}
            </Link>
          );
        })}

        <div className="mt-auto pt-4 border-t border-border">
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-muted hover:text-foreground hover:bg-surface-light transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Exit Admin
          </Link>
        </div>
      </aside>

      {/* Mobile nav for admin */}
      <div className="lg:hidden fixed top-20 left-0 right-0 z-30 bg-surface border-b border-border overflow-x-auto">
        <div className="flex gap-1 p-2">
          {sidebarLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-gold/10 text-gold"
                    : "text-muted hover:text-foreground"
                }`}
              >
                <link.icon className="w-3.5 h-3.5" />
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 lg:ml-64 pt-12 lg:pt-0">
        <div className="p-6 lg:p-8">{children}</div>
      </div>
    </div>
  );
}
