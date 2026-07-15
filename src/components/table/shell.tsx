"use client";

import React, { useState } from "react";
import TableControlList from "./table";
import TableOrderHistory from "./detail";
import TableFormModal from "./modal";
import TableQRModal from "./showqr";
import TableConfirmModal from "./confirmation";
import TableSearch from "./search";

interface WrapperProps {
  tables: any[];
}

export default function TableTableWrapper({ tables }: WrapperProps) {
  const [activeView, setActiveView] = useState<"LIST" | "HISTORY">("LIST");
  const [selectedTable, setSelectedTable] = useState<any | null>(null);

  const [formOpen, setFormOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  function handleTriggerQR(table: any) {
    setSelectedTable(table);
    setQrOpen(true);
  }

  function handleTriggerConfirm(table: any) {
    setSelectedTable(table);
    setConfirmOpen(true);
  }

  function handleTriggerHistory(table: any) {
    setSelectedTable(table);
    setActiveView("HISTORY");
  }

  if (activeView === "HISTORY" && selectedTable) {
    return (
      <TableOrderHistory 
        table={selectedTable} 
        onBack={() => {
          setActiveView("LIST");
          setSelectedTable(null);
        }} 
      />
    );
  }

  return (
    <div className="space-y-4">
      {/* Safe Client-to-Client callback assignment bypasses next.js boundary restrictions */}
      <TableSearch onAddTrigger={() => setFormOpen(true)} />

      <TableControlList 
        tables={tables} 
        onViewQR={handleTriggerQR} 
        onViewHistory={handleTriggerHistory} 
        onToggleActive={handleTriggerConfirm} 
      />

      <TableFormModal isOpen={formOpen} onClose={() => setFormOpen(false)} />
      <TableQRModal isOpen={qrOpen} table={selectedTable} onClose={() => setQrOpen(false)} />
      <TableConfirmModal isOpen={confirmOpen} table={selectedTable} onClose={() => setConfirmOpen(false)} />
    </div>
  );
}