"use client";

import React from "react";

interface OrderDetailModalProps {
  isOpen: boolean;
  order: any | null;
  onClose: () => void;
}

export default function OrderDetailModal({ isOpen, order, onClose }: OrderDetailModalProps) {
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white border border-slate-200 w-full max-w-md rounded-xl p-6 shadow-xl space-y-6">
        
        {/* Header Summary Metadata info */}
        <div className="flex justify-between items-start border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-900 font-mono">
              Manifest #{order.externalId}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="bg-indigo-50 text-indigo-700 border border-indigo-100 font-bold px-1.5 py-0.5 rounded text-[9px] uppercase font-mono">
                {order.table?.tableNumber || `Table ${order.tableId}`}
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                {new Date(order.createdAt).toLocaleString("id-ID")}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-xs font-bold cursor-pointer transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Itemized Cart Breakdown */}
        <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
          <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Line Items Ordered</label>
          <div className="divide-y divide-slate-100">
            {order.orderItems?.map((item: any) => (
              <div key={item.id} className="py-2.5 flex justify-between items-start gap-4 text-xs">
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-100/50 text-[10px]">
                      {item.quantity}x
                    </span>
                    <span className="font-semibold text-slate-800 truncate">{item.menuItem?.name}</span>
                  </div>
                  {item.notes && (
                    <p className="text-[10px] font-medium text-slate-400 bg-slate-50 border border-slate-100 p-1.5 rounded-md mt-1 italic">
                      Note: "{item.notes}"
                    </p>
                  )}
                </div>
                <span className="font-mono font-bold text-slate-900 text-right whitespace-nowrap">
                  IDR {(item.priceAtOrder * item.quantity).toLocaleString("id-ID")}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Financial & Pipeline Totals Window Summary */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-4 space-y-2.5 text-xs">
          <div className="flex justify-between items-center text-slate-500 font-medium">
            <span>Payment Method</span>
            <span className="font-mono font-bold text-slate-800 uppercase text-[10px]">
              {order.paymentMethod ? order.paymentMethod.replace("_VA", " VA") : "Not Specified"}
            </span>
          </div>

          <div className="flex justify-between items-center border-t border-slate-200/60 pt-2.5 text-slate-900 font-bold">
            <span className="uppercase text-[10px] tracking-wider text-slate-400">Total Ticket Bill</span>
            <span className="font-mono text-sm text-indigo-600 font-black">
              IDR {order.totalAmount.toLocaleString("id-ID")}
            </span>
          </div>
        </div>

        {/* Footer Dismiss Buttons */}
        <div className="flex justify-end pt-1">
          <button
            onClick={onClose}
            className="w-full text-[10px] font-bold uppercase tracking-wider text-slate-600 bg-slate-50 border border-slate-200 py-2.5 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
}