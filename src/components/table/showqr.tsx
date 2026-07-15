"use client";

import React from "react";

interface QRProps {
  isOpen: boolean;
  table: any | null;
  onClose: () => void;
}

export default function TableQRModal({ isOpen, table, onClose }: QRProps) {
  if (!isOpen || !table) return null;

  // Dynamically points out order portal URL targeting specific table primary keys
  const targetScanUrl = typeof window !== "undefined" 
    ? `${window.location.origin}/order-portal?tableId=${table.id}`
    : `/order-portal?tableId=${table.id}`;

  // Uses unauthenticated micro-service API blocks to quickly build scannable matrices safely
  const qrImageSource = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(targetScanUrl)}&margin=10`;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 w-full max-w-xs rounded-xl p-6 shadow-xl space-y-4 text-center">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-800">{table.tableNumber} Live Router Key</h3>
          <p className="text-[10px] font-mono text-slate-400 mt-0.5 truncate">{targetScanUrl}</p>
        </div>

        <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={qrImageSource} 
            alt={`QR Entry Routing Matrix Code for ${table.tableNumber}`}
            className="w-44 h-44 object-contain shadow-xs rounded bg-white p-1" 
          />
        </div>

        <button
          onClick={onClose}
          className="w-full text-[10px] font-bold uppercase tracking-wider text-slate-600 bg-slate-50 border border-slate-200 py-2.5 rounded-lg hover:bg-slate-100 cursor-pointer"
        >
          Dismiss Window
        </button>
      </div>
    </div>
  );
}