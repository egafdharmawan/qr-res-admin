"use client";

import React, { useState } from "react";
import { toggleTableAvailability } from "@/db/action/table";
import { useToast } from "@/lib/toast";

interface ConfirmProps {
  isOpen: boolean;
  table: any | null;
  onClose: () => void;
}

export default function TableConfirmModal({ isOpen, table, onClose }: ConfirmProps) {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);

  if (!isOpen || !table) return null;

  async function handleConfirmToggle() {
    if (!table) return;
    setLoading(true);
    try {
      await toggleTableAvailability(table.id, table.isActive);
      showToast(`${table.tableNumber} operational availability successfully modified`, "success");
      onClose();
    } catch (err) {
      showToast("Failed to modify target platform state parameters", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 w-full max-w-xs rounded-xl p-6 shadow-xl space-y-4">
        <div className="text-center space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-800">
            {table.isActive ? "Deactivate Station Node" : "Activate Station Node"}
          </h3>
          <p className="text-slate-400 text-[11px] font-medium leading-relaxed">
            Are you sure you want to adjust {table.tableNumber} status? Deactivated nodes remain in logs but won't accept live routing links.
          </p>
        </div>

        <div className="flex gap-2 w-full pt-1">
          <button
            onClick={onClose}
            className="flex-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-50 border border-slate-200 py-2.5 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            Go back
          </button>
          <button
            onClick={handleConfirmToggle}
            disabled={loading}
            className={`flex-1 text-[10px] font-bold uppercase tracking-wider text-white py-2.5 rounded-lg disabled:opacity-50 cursor-pointer border ${
              table.isActive 
                ? "bg-red-600 border-red-700 hover:bg-red-700" 
                : "bg-indigo-600 border-indigo-700 hover:bg-indigo-700"
            }`}
          >
            {loading ? "Syncing..." : table.isActive ? "Deactivate" : "Activate"}
          </button>
        </div>
      </div>
    </div>
  );
}