"use client";

import React, { useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function OrderSearch() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "ALL") {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    startTransition(() => {
      router.replace(`/orders?${params.toString()}`);
    });
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4 w-full shadow-sm">
      <div className="relative flex-1 min-w-[200px]">
        <input
          type="text"
          defaultValue={searchParams.get("search") || ""}
          onChange={(e) => updateFilter("search", e.target.value)}
          placeholder="Search by Order ID (ORD-...)"
          className="w-full bg-slate-50 border border-slate-200 rounded-lg text-xs px-4 py-2.5 outline-none focus:border-indigo-600 transition-colors font-medium text-slate-800"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-col space-y-1">
          <select
            defaultValue={searchParams.get("orderStatus") || "ALL"}
            onChange={(e) => updateFilter("orderStatus", e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-lg text-xs px-3 py-2.5 outline-none focus:border-indigo-600 font-bold text-slate-700 min-w-[140px]"
          >
            <option value="ALL">Fulfillment: All</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        <div className="flex flex-col space-y-1">
          <select
            defaultValue={searchParams.get("paymentStatus") || "ALL"}
            onChange={(e) => updateFilter("paymentStatus", e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-lg text-xs px-3 py-2.5 outline-none focus:border-indigo-600 font-bold text-slate-700 min-w-[140px]"
          >
            <option value="ALL">Payment: All</option>
            <option value="paid">Paid</option>
            <option value="unpaid">Unpaid</option>
            <option value="expired">Expired</option>
          </select>
        </div>
      </div>

      {isPending && (
        <span className="text-[9px] font-mono font-black text-indigo-600 animate-pulse ml-auto self-center tracking-widest">
          REFRESHING
        </span>
      )}
    </div>
  );
}