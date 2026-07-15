"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminSidebar() {
  const pathname = usePathname();

  const routes = [
    { label: "Dashboard", path: "/" },
    { label: "Menu", path: "/menu" },
    { label: "Price & Stock", path: "/stock" },
    { label: "Order Management", path: "/orders" },
    { label: "Table Management", path: "/table" },
  ];

  return (
    <aside className="w-64 bg-white text-slate-700 flex-shrink-0 hidden md:flex flex-col justify-between border-r border-slate-200 selection:bg-indigo-600 selection:text-white">
      <div className="space-y-6">
        
        {/* Karsa Kitchen Brand Block */}
        <div className="h-20 flex items-center px-6 border-b border-slate-200 bg-slate-50/50">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-6 h-6 rounded-md bg-indigo-600 text-white font-black flex items-center justify-center text-xs tracking-tighter shadow-sm">
              K
            </div>
            <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-900">
              Karsa<span className="text-indigo-600 font-light">Kitchen</span>
            </span>
          </Link>
        </div>

        {/* Navigation Layer */}
        <nav className="px-3 space-y-1">
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.25em] px-3 block mb-2">Workspace Nodes</span>
          {routes.map((route, idx) => {
            const isActive = pathname === route.path;
            return (
              <Link
                key={idx}
                href={route.path}
                className={`flex items-center text-xs font-bold uppercase tracking-widest px-3 py-3 rounded-lg transition-all ${
                  isActive
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                {route.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-slate-200 bg-slate-50/50">
        <span className="text-[9px] font-mono text-slate-400 block">System Active</span>
      </div>
    </aside>
  );
}