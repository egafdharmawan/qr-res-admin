"use client";

import { create } from "zustand";

interface ToastStore {
  message: string | null;
  type: "success" | "error" | null;
  showToast: (message: string, type: "success" | "error") => void;
}

export const useToast = create<ToastStore>((set) => ({
  message: null,
  type: null,
  showToast: (message, type) => {
    set({ message, type });
    setTimeout(() => set({ message: null, type: null }), 3000);
  },
}));