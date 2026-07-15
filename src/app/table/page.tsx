import React from "react";
import { getTableCatalog } from "@/db/query/table";
import TableSearch from "@/components/table/search";
import TableTableWrapper from "@/components/table/shell";
import Toast from "@/components/shared/toast";

interface TablePageProps {
  searchParams: Promise<{ search?: string }>;
}

export const revalidate = 0;

export default async function TableManagementPage({ searchParams }: TablePageProps) {
  const resolvedParams = await searchParams;
  const tableDataList = await getTableCatalog(resolvedParams.search);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200/60 pb-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 block">
            Floor System Architecture
          </span>
          <h1 className="text-xl font-black uppercase tracking-[0.15em] text-slate-900 mt-1">
            Table Registry
          </h1>
        </div>
      </div>

      {/* Pass only raw data properties across the RSC network boundary serialization */}
      <TableTableWrapper tables={tableDataList} />

      <Toast />
    </div>
  );
}