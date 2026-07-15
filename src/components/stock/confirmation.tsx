"use client";

import React, { useState } from "react";
import { updatePriceAndStock } from "@/db/action/stock";
import { useToast } from "@/lib/toast";

interface StockConfirmModalProps {
  isOpen: boolean;
  data: { id: number; price: number; stock: number; name: string } | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function StockConfirmModal({ isOpen, data, onClose, onSuccess }: StockConfirmModalProps) {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);

  if (!isOpen || !data) return null;

  async function handleCommit() {
    // FIXED: Strict local guard statement to prove to TS that data is definitely not null here
    if (!data) return;
    
    setLoading(true);
    try {
      await updatePriceAndStock(data.id, {
        price: data.price,
        stock: data.stock
      });
      showToast(`Inventory parameters applied to ${data.name}`, "success");
      onSuccess();
    } catch (err) {
      showToast("Inventory system modification error", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 w-full max-w-xs rounded-xl p-6 shadow-xl space-y-4">
        <div className="text-center space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-800">Confirm Ledger Update</h3>
          <p className="text-slate-400 text-[11px] font-medium leading-relaxed">
            Commit changes to <span className="font-bold text-slate-700">{data.name}</span> setting price to <span className="font-mono text-slate-900 font-bold">IDR {data.price.toLocaleString()}</span> and stock count to <span className="font-mono text-slate-900 font-bold">{data.stock} units</span>?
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
            onClick={handleCommit}
            disabled={loading}
            className="flex-1 text-[10px] font-bold uppercase tracking-wider text-white bg-indigo-600 border border-indigo-700 py-2.5 rounded-lg hover:bg-indigo-700 disabled:opacity-50 cursor-pointer"
          >
            {loading ? "Saving..." : "Apply"}
          </button>
        </div>
      </div>
    </div>
  );
}