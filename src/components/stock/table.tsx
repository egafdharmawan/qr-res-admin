"use client";

import React from "react";

interface StockTableProps {
  categoriesData: any[];
  onEditTrigger: (item: any) => void;
}

export default function StockTable({ categoriesData, onEditTrigger }: StockTableProps) {
  const allItems = categoriesData.flatMap((c) => c.menuItems || []);

  if (allItems.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-xs text-slate-400 font-medium">
        No inventory catalog parameters found matching active matrix inputs.
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <table className="w-full border-collapse text-left text-xs">
        <thead>
          <tr className="bg-slate-50/70 border-b border-slate-200 text-slate-400 font-bold uppercase tracking-widest text-[10px]">
            <th className="px-6 py-4">Inventory Node</th>
            <th className="px-6 py-4">Category</th>
            <th className="px-6 py-4">Active Pricing</th>
            <th className="px-6 py-4">Current Stock Level</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {allItems.map((item) => (
            <tr key={item.id} className="hover:bg-slate-50/40 transition-colors">
              <td className="px-6 py-4 font-semibold text-slate-900">{item.name}</td>
              <td className="px-6 py-4 text-slate-500 font-medium">{item.category?.name}</td>
              <td className="px-6 py-4 font-mono font-bold text-slate-900">
                IDR {item.price.toLocaleString("id-ID")}
              </td>
              <td className="px-6 py-4 font-mono font-bold">
                <span className={item.stock === 0 ? "text-red-600 font-black" : "text-slate-700"}>
                  {item.stock} units
                </span>
              </td>
              <td className="px-6 py-4">
                <span className={`px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider rounded-md border ${
                  item.isActive 
                    ? "bg-indigo-50 text-indigo-700 border-indigo-200" 
                    : "bg-red-50 text-red-700 border-red-100"
                }`}>
                  {item.isActive ? "Available" : "Sold Out"}
                </span>
              </td>
              <td className="px-6 py-4 text-right">
                <button
                  onClick={() => onEditTrigger(item)}
                  className="text-indigo-600 hover:text-indigo-900 font-bold uppercase tracking-wider text-[10px] cursor-pointer"
                >
                  Adjust
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}