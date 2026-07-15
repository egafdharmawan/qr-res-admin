"use client";

import React, { useState } from "react";
import { createRestaurantTable } from "@/db/action/table";
import { useToast } from "@/lib/toast";

interface FormProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TableFormModal({ isOpen, onClose }: FormProps) {
  const { showToast } = useToast();
  const [tableNumber, setTableNumber] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await createRestaurantTable(tableNumber);
      showToast(`${tableNumber} registered into floor system structure`, "success");
      setTableNumber("");
      onClose();
    } catch (err: any) {
      showToast(err?.message || "Failed to commit table assignment entry", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 w-full max-w-sm rounded-xl p-6 shadow-xl space-y-6">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-800">Add Table Infrastructure</h3>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Table Identifier Label</label>
            <input
              type="text"
              required
              placeholder="e.g., Table 11 or VIP 01"
              value={tableNumber}
              onChange={(e) => setTableNumber(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg text-xs px-3 py-2 outline-none focus:border-indigo-600 font-medium"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-50 border border-slate-200 px-4 py-2 rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="text-[10px] font-bold uppercase tracking-wider text-white bg-indigo-600 border border-indigo-700 px-4 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 cursor-pointer"
            >
              {loading ? "Provisioning..." : "Add to Registry"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}