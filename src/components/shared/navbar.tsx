"use client";

import React, { useState } from "react";
import { logoutAdmin } from "@/db/action/auth"; // Point to your split actions file
import LogoutModal from "@/components/shared/logout";

export default function AdminNavbar() {
  const [logoutOpen, setLogoutOpen] = useState(false);

  return (
    <>
      <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-6 md:px-8 sticky top-0 z-30">
        <div />

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setLogoutOpen(true)}
            className="text-[10px] font-bold uppercase tracking-[0.2em] text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 px-4 py-2.5 rounded-lg transition-colors font-mono outline-none cursor-pointer"
          >
            Logout
          </button>
        </div>
      </header>

      <LogoutModal isOpen={logoutOpen} onClose={() => setLogoutOpen(false)} />
    </>
  );
}