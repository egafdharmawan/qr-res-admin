"use client";

import React from "react";

interface OrderTableProps {
  orders: any[];
  onSelectOrder: (order: any) => void;
}

export default function OrderTable({ orders, onSelectOrder }: OrderTableProps) {
  if (orders.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-xs text-slate-400 font-medium">
        No active orders matched your search parameters.
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <table className="w-full border-collapse text-left text-xs">
        <thead>
          <tr className="bg-slate-50/70 border-b border-slate-200 text-slate-400 font-bold uppercase tracking-widest text-[10px]">
            <th className="px-6 py-4">Order ID</th>
            <th className="px-6 py-4">Placement Info</th>
            <th className="px-6 py-4">Total Amount</th>
            <th className="px-6 py-4">Payment</th>
            <th className="px-6 py-4">Fulfillment</th>
            <th className="px-6 py-4 text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {orders.map((order) => (
            <tr key={order.id} className="hover:bg-slate-50/40 transition-colors">
              <td className="px-6 py-4 font-mono font-bold text-slate-900">
                #{order.externalId}
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <span className="bg-slate-100 text-slate-800 font-bold px-2 py-0.5 rounded text-[9px] border border-slate-200 uppercase tracking-wide">
                    {order.table?.tableNumber || `T-${order.tableId}`}
                  </span>
                  <span className="text-slate-400 text-[11px] font-mono">
                    {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </td>
              <td className="px-6 py-4 font-mono font-bold text-slate-900">
                IDR {order.totalAmount.toLocaleString("id-ID")}
              </td>
              <td className="px-6 py-4">
                <span className={`px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded-md border ${
                  order.paymentStatus === "paid"
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : order.paymentStatus === "expired"
                    ? "bg-red-50 text-red-700 border-red-100"
                    : "bg-amber-50 text-amber-700 border-amber-200"
                }`}>
                  {order.paymentStatus}
                </span>
              </td>
              <td className="px-6 py-4">
                <span className={`px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded-md border ${
                  order.orderStatus === "completed"
                    ? "bg-indigo-50 text-indigo-700 border-indigo-200"
                    : order.orderStatus === "cancelled"
                    ? "bg-red-50 text-red-700 border-red-100"
                    : "bg-slate-100 text-slate-600 border-slate-200"
                }`}>
                  {order.orderStatus}
                </span>
              </td>
              <td className="px-6 py-4 text-right">
                <button
                  onClick={() => onSelectOrder(order)}
                  className="text-indigo-600 hover:text-indigo-900 font-bold uppercase tracking-wider text-[10px] cursor-pointer"
                >
                  View Items
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}