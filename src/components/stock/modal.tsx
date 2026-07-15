"use client";

import React, { useState, useEffect } from "react";

interface StockEditModalProps {
  isOpen: boolean;
  item: any | null;
  onClose: () => void;
  onConfirmRequest: (payload: { id: number; price: number; stock: number; name: string }) => void;
}

export default function StockEditModal({ isOpen, item, onClose, onConfirmRequest }: StockEditModalProps) {
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  useEffect(() => {
    if (item) {
      setPrice(item.price.toString());
      setStock((item.stock ?? 0).toString());
    }
  }, [item, isOpen]);

  if (!isOpen || !item) return null;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onConfirmRequest({
      id: item.id,
      price: parseFloat(price),
      stock: parseInt(stock),
      name: item.name,
    });
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 w-full max-w-sm rounded-xl p-6 shadow-xl space-y-6">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-800">
            Adjust Stock parameters
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5 font-medium">Modifying details for: {item.name}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Price (IDR)</label>
            <input
              type="number"
              required
              min="0"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg text-xs px-3 py-2 outline-none focus:border-indigo-600 font-mono font-bold"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Current Stock Units</label>
            <input
              type="number"
              required
              min="0"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg text-xs px-3 py-2 outline-none focus:border-indigo-600 font-mono font-bold"
            />
            <span className="text-[9px] text-slate-400 font-medium block pt-0.5">Setting values to 0 automatically sets product to deactivated.</span>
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
              className="text-[10px] font-bold uppercase tracking-wider text-white bg-indigo-600 border border-indigo-700 px-4 py-2 rounded-lg hover:bg-indigo-700 cursor-pointer"
            >
              Review changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}