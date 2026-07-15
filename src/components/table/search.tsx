"use client";

import React, { useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";

// FIXED: Added "?" to make onAddTrigger safely optional for type-instantiation
interface TableSearchProps {
  onAddTrigger?: () => void;
}

export default function TableSearch({ onAddTrigger }: TableSearchProps) {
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
      router.replace(`/table?${params.toString()}`);
    });
  }

  return (
    <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 w-full">
      <div className="relative max-w-sm w-full">
        <input
          type="text"
          defaultValue={searchParams.get("search") || ""}
          onChange={handleSearch}
          placeholder="Search tables..."
          className="w-full bg-white border border-slate-200 rounded-lg text-xs px-4 py-2.5 outline-none focus:border-indigo-600 transition-colors font-medium text-slate-800 shadow-sm"
        />
        {isPending && (
          <span className="absolute right-3 top-3 text-[9px] font-mono text-indigo-600 animate-pulse font-bold">
            SYNCING
          </span>
        )}
      </div>

      <button
        onClick={onAddTrigger}
        className="bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg border border-indigo-700 transition-colors cursor-pointer text-center whitespace-nowrap"
      >
        Provision New Table +
      </button>
    </div>
  );
}