import React from "react";
import { getMenuCatalog, getPlainCategories } from "@/db/query/menu";
import MenuSearch from "@/components/menu/search";
import MenuTableWrapper from "@/components/menu/shell";
import Toast from "@/components/shared/toast";

interface PageProps {
  searchParams: Promise<{ search?: string }>;
}

export const revalidate = 0;

export default async function MenuPage({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  const menuCatalog = await getMenuCatalog(resolvedParams.search);
  const plainCategories = await getPlainCategories();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200/60 pb-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 block">
            Catalog Management
          </span>
          <h1 className="text-xl font-black uppercase tracking-[0.15em] text-slate-900 mt-1">
            Menu Items
          </h1>
        </div>
      </div>

      {/* FIXED: Ensure this component node is MenuTableWrapper, NOT MenuTable */}
      <MenuTableWrapper 
        catalog={menuCatalog} 
        categories={plainCategories} 
        searchComponent={<MenuSearch />} 
      />

      <Toast />
    </div>
  );
}