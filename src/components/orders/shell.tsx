"use client";

import React, { useState } from "react";
import OrderTable from "./table";
import OrderDetailModal from "./modal";

interface OrderWrapperProps {
  orders: any[];
  searchPanelComponent: React.ReactNode;
}

export default function OrderTableWrapper({ orders, searchPanelComponent }: OrderWrapperProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);

  function handleOpenDetailModal(order: any) {
    setSelectedOrder(order);
    setModalOpen(true);
  }

  function handleCloseModal() {
    setModalOpen(false);
    setSelectedOrder(null);
  }

  return (
    <div className="space-y-4">
      {searchPanelComponent}

      <OrderTable orders={orders} onSelectOrder={handleOpenDetailModal} />

      <OrderDetailModal 
        isOpen={modalOpen} 
        order={selectedOrder} 
        onClose={handleCloseModal} 
      />
    </div>
  );
}