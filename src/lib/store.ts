"use client";

import { create } from "zustand";

interface AppState {
  currency: "USD" | "GHS";
  toggleCurrency: () => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  findMyCarOpen: boolean;
  setFindMyCarOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currency: "USD",
  toggleCurrency: () =>
    set((state) => ({ currency: state.currency === "USD" ? "GHS" : "USD" })),
  mobileMenuOpen: false,
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
  findMyCarOpen: false,
  setFindMyCarOpen: (open) => set({ findMyCarOpen: open }),
}));
