"use client";

import React from "react";
import { useToast } from "@/lib/toast";

export default function Toast() {
  const { message, type } = useToast();

  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slide-up font-sans">
      <div
        className={`px-4 py-3 rounded-lg shadow-lg text-xs font-bold uppercase tracking-wider border transition-colors ${
          type === "success"
            ? "bg-emerald-50 border-emerald-200 text-emerald-800"
            : "bg-red-50 border-red-200 text-red-800"
        }`}
      >
        {message}
      </div>
    </div>
  );
}