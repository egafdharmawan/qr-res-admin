import React from "react";
import { getDashboardAnalyticsMetrics } from "@/db/query/dashboard";
import Dashboard from "@/components/home/shell";

export const revalidate = 0;

export default async function DashboardRootPage() {
  const analyticsData = await getDashboardAnalyticsMetrics();

  return (
    <div className="space-y-6">
      {/* Cleaned Title Headers without unnecessary status badge modules */}
      <div className="border-b border-stone-200 pb-4">
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400 block">
          Operational Overview
        </span>
        <h1 className="text-xl font-black uppercase tracking-[0.1em] text-stone-900 mt-1">
          Analytics Terminal
        </h1>
      </div>

      <Dashboard data={analyticsData} />
    </div>
  );
}