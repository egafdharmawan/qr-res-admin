import React from "react";
import { getOrderCatalog } from "@/db/query/order";
import OrderSearch from "@/components/orders/search";
import OrderTableWrapper from "@/components/orders/shell";

interface OrderPageProps {
  searchParams: Promise<{
    search?: string;
    orderStatus?: string;
    paymentStatus?: string;
  }>;
}

export const revalidate = 0;

export default async function OrderManagementPage({ searchParams }: OrderPageProps) {
  const resolvedParams = await searchParams;
  const filteredOrders = await getOrderCatalog({
    search: resolvedParams.search,
    orderStatus: resolvedParams.orderStatus,
    paymentStatus: resolvedParams.paymentStatus,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200/60 pb-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 block">
            Fulfillment Center
          </span>
          <h1 className="text-xl font-black uppercase tracking-[0.15em] text-slate-900 mt-1">
            Order Management
          </h1>
        </div>
      </div>

      <OrderTableWrapper 
        orders={filteredOrders} 
        searchPanelComponent={<OrderSearch />} 
      />
    </div>
  );
}