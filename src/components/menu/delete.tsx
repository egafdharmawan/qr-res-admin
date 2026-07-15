"use client";

import React, { useState } from "react";
import { deleteMenuItem } from "@/db/action/menu";
import { useToast } from "@/lib/toast";

interface MenuDeleteModalProps {
  isOpen: boolean;
  itemId: number | null;
  onClose: () => void;
}

export default function MenuDeleteModal({ isOpen, itemId, onClose }: MenuDeleteModalProps) {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);

  if (!isOpen || !itemId) return null;

  async function handleDelete() {
    if (!itemId) return;
    setLoading(true);

    try {
      await deleteMenuItem(itemId);
      showToast("Item deleted permanent from catalog", "success");
      onClose();
    } catch (err) {
      showToast("Failed to remove requested catalog product", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 w-full max-w-xs rounded-xl p-6 shadow-xl space-y-4">
        <div className="text-center space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-800">Confirm Deletion</h3>
          <p className="text-slate-400 text-[11px] font-medium leading-relaxed">
            Are you absolutely sure you want to remove this item? This action is permanent and cannot be undone.
          </p>
        </div>

        <div className="flex gap-2 w-full pt-1">
          <button
            onClick={onClose}
            className="flex-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-50 border border-slate-200 py-2.5 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={loading}
            className="flex-1 text-[10px] font-bold uppercase tracking-wider text-white bg-red-600 border border-red-700 py-2.5 rounded-lg hover:bg-red-700 disabled:opacity-50 cursor-pointer"
          >
            {loading ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}