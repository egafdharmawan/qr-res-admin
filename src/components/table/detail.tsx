"use client";

import React, { useEffect, useState } from "react";
import { fetchTableOrderHistory } from "@/db/action/table";

interface HistoryProps {
  table: any;
  onBack: () => void;
}

export default function TableOrderHistory({ table, onBack }: HistoryProps) {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadLogs() {
      try {
        const result = await fetchTableOrderHistory(table.id);
        setLogs(result);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadLogs();
  }, [table.id]);

  return (
    <div className="space-y-4">
      <nav className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-slate-400">
        <button onClick={onBack} className="hover:text-indigo-600 transition-colors cursor-pointer">
          Tables
        </button>
        <span>/</span>
        <span className="text-slate-800">{table.tableNumber} Order History</span>
      </nav>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-800">Order History</h3>
          <button 
            onClick={onBack}
            className="text-[10px] font-bold uppercase tracking-wider text-slate-500 hover:text-slate-800 cursor-pointer bg-slate-100 border border-slate-200 px-3 py-1 rounded-md"
          >
            ← Back to Tables
          </button>
        </div>

        {loading ? (
          <div className="p-12 text-center text-xs text-indigo-600 font-mono font-bold animate-pulse">Loading orders...</div>
        ) : logs.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-400 font-medium">No orders found for this table.</div>
        ) : (
          <div className="divide-y divide-slate-100">
            {logs.map((order) => (
              <div key={order.id} className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:bg-slate-50/30 transition-colors text-xs">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-slate-900">#{order.externalId}</span>
                    <span className="text-slate-400">|</span>
                    <span className="text-[11px] font-mono text-slate-500">
                      {new Date(order.createdAt).toLocaleDateString()} {new Date(order.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </span>
                  </div>
                  <div className="space-y-1 pl-1">
                    {order.orderItems?.map((item: any) => (
                      <div key={item.id} className="text-slate-700 font-medium">
                        <span className="text-indigo-600 font-mono font-bold mr-2">{item.quantity}x</span>
                        {item.menuItem?.name}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 ml-auto md:ml-0">
                  <span className="font-mono font-black text-slate-900">IDR {order.totalAmount.toLocaleString()}</span>
                  <span className={`px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded border ${
                    order.paymentStatus === 'paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                  }`}>{order.paymentStatus}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}