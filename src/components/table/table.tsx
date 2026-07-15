"use client";

import React from "react";

interface TableControlListProps {
  tables: any[];
  onViewQR: (table: any) => void;
  onToggleActive: (table: any) => void;
  onViewHistory: (table: any) => void;
}

export default function TableControlList({ tables, onViewQR, onToggleActive, onViewHistory }: TableControlListProps) {
  if (tables.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-xs text-slate-400 font-medium">
        No active floor plan configurations matched your parameters.
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <table className="w-full border-collapse text-left text-xs">
        <thead>
          <tr className="bg-slate-50/70 border-b border-slate-200 text-slate-400 font-bold uppercase tracking-widest text-[10px]">
            <th className="px-6 py-4">Table Node Identification</th>
            <th className="px-6 py-4">Live Occupancy State</th>
            <th className="px-6 py-4">Allocation Status</th>
            <th className="px-6 py-4 text-right">Operational Toolkit Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {tables.map((table) => (
            <tr key={table.id} className="hover:bg-slate-50/40 transition-colors">
              <td className="px-6 py-4 font-bold text-slate-900">{table.tableNumber}</td>
              <td className="px-6 py-4">
                <span className={`px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded-md border ${
                  table.status === "occupied"
                    ? "bg-amber-50 text-amber-700 border-amber-200"
                    : "bg-slate-50 text-slate-500 border-slate-200"
                }`}>
                  {table.status}
                </span>
              </td>
              <td className="px-6 py-4">
                <span className={`px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded-md border ${
                  table.isActive
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : "bg-red-50 text-red-600 border-red-100"
                }`}>
                  {table.isActive ? "Operational" : "Deactivated"}
                </span>
              </td>
              <td className="px-6 py-4 text-right space-x-3">
                <button
                  onClick={() => onViewQR(table)}
                  className="text-slate-600 hover:text-slate-900 font-bold uppercase tracking-wider text-[10px] cursor-pointer"
                >
                  QR Portal
                </button>
                <button
                  onClick={() => onViewHistory(table)}
                  className="text-indigo-600 hover:text-indigo-900 font-bold uppercase tracking-wider text-[10px] cursor-pointer"
                >
                  Logs
                </button>
                <button
                  onClick={() => onToggleActive(table)}
                  className={`${
                    table.isActive ? "text-red-500 hover:text-red-800" : "text-emerald-600 hover:text-emerald-900"
                  } font-bold uppercase tracking-wider text-[10px] cursor-pointer`}
                >
                  {table.isActive ? "Deactivate" : "Activate"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}