"use client";

import React, { useState } from "react";
import { logoutAdmin } from "@/db/action/auth";

interface LogoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LogoutModal({ isOpen, onClose }: LogoutModalProps) {
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  async function handleLogout() {
    setLoading(true);
    try {
      await logoutAdmin();
      window.location.href = "/login";
    } catch (err) {
      console.error("Logout transaction failed", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 w-full max-w-xs rounded-xl p-6 shadow-xl space-y-4">
        <div className="text-center space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-800">
            Confirm Logout
          </h3>
          <p className="text-slate-400 text-[11px] font-medium leading-relaxed">
            Are you sure you want to log out of the admin panel?
          </p>
        </div>

        <div className="flex gap-2 w-full pt-1">
          <button
            onClick={onClose}
            disabled={loading}
            className="flex-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-50 border border-slate-200 py-2.5 rounded-lg hover:bg-slate-100 cursor-pointer disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleLogout}
            disabled={loading}
            className="flex-1 text-[10px] font-bold uppercase tracking-wider text-white bg-red-600 border border-red-700 py-2.5 rounded-lg hover:bg-red-700 disabled:opacity-50 cursor-pointer"
          >
            {loading ? "Logging out..." : "Log Out"}
          </button>
        </div>
      </div>
    </div>
  );
}