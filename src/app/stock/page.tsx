import React from "react";
import { getStockCatalog } from "@/db/query/stock";
import StockSearch from "@/components/stock/search";
import StockTableWrapper from "@/components/stock/shell";
import Toast from "@/components/shared/toast";

interface StockPageProps {
  searchParams: Promise<{ search?: string }>;
}

export const revalidate = 0;

export default async function PriceStockPage({ searchParams }: StockPageProps) {
  const resolvedParams = await searchParams;
  const stockCatalog = await getStockCatalog(resolvedParams.search);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200/60 pb-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 block">
            Inventory Management
          </span>
          <h1 className="text-xl font-black uppercase tracking-[0.15em] text-slate-900 mt-1">
            Price & Stock Control
          </h1>
        </div>
      </div>

      <StockTableWrapper 
        catalog={stockCatalog} 
        searchComponent={<StockSearch />} 
      />

      <Toast />
    </div>
  );
}