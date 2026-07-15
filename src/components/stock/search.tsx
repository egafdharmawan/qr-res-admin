"use client";

import React, { useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function StockSearch() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  function handleSearch(e: React.ChangeEvent<HTMLInputElement>) {
    const params = new URLSearchParams(searchParams.toString());
    if (e.target.value) {
      params.set("search", e.target.value);
    } else {
      params.delete("search");
    }

    startTransition(() => {
      router.replace(`/stock?${params.toString()}`);
    });
  }

  return (
    <div className="relative max-w-sm w-full">
      <input
        type="text"
        defaultValue={searchParams.get("search") || ""}
        onChange={handleSearch}
        placeholder="Search by inventory name..."
        className="w-full bg-white border border-slate-200 rounded-lg text-xs px-4 py-2.5 outline-none focus:border-indigo-600 transition-colors font-medium text-slate-800"
      />
      {isPending && (
        <span className="absolute right-3 top-3 text-[9px] font-mono text-indigo-600 animate-pulse font-bold">
          SYNCING
        </span>
      )}
    </div>
  );
}