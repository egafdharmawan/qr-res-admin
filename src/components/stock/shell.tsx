"use client";

import React, { useState } from "react";
import StockTable from "./table";
import StockEditModal from "./modal";
import StockConfirmModal from "./confirmation";

interface StockWrapperProps {
  catalog: any[];
  searchComponent: React.ReactNode;
}

export default function StockTableWrapper({ catalog, searchComponent }: StockWrapperProps) {
  const [editOpen, setEditOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  
  const [activeItem, setActiveItem] = useState<any | null>(null);
  const [pendingPayload, setPendingPayload] = useState<any | null>(null);

  function handleOpenEdit(item: any) {
    setActiveItem(item);
    setEditOpen(true);
  }

  function handleProcessConfirmation(payload: any) {
    setPendingPayload(payload);
    setEditOpen(false);
    setConfirmOpen(true);
  }

  function handleResolutionComplete() {
    setConfirmOpen(false);
    setPendingPayload(null);
    setActiveItem(null);
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        {searchComponent}
      </div>

      <StockTable categoriesData={catalog} onEditTrigger={handleOpenEdit} />

      <StockEditModal 
        isOpen={editOpen} 
        item={activeItem} 
        onClose={() => setEditOpen(false)} 
        onConfirmRequest={handleProcessConfirmation} 
      />

      <StockConfirmModal 
        isOpen={confirmOpen} 
        data={pendingPayload} 
        onClose={() => setConfirmOpen(false)} 
        onSuccess={handleResolutionComplete} 
      />
    </div>
  );
}