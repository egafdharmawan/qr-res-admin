"use client";

import React, { useState } from "react";
import MenuTable from "./table";
import MenuFormModal from "./modal";
import MenuDeleteModal from "./delete";

// Explicit typings structural match from your drizzle schema query definitions
interface MenuItemWithCategory {
  id: number;
  categoryId: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string | null;
  isActive: boolean;
  createdAt: string;
  category: {
    id: number;
    name: string;
    displayOrder: number;
  };
}

interface CategoryWithItems {
  id: number;
  name: string;
  displayOrder: number;
  menuItems: MenuItemWithCategory[];
}

interface WrapperProps {
  catalog: CategoryWithItems[];
  categories: { id: number; name: string; displayOrder: number }[];
  searchComponent: React.ReactNode;
}

export default function MenuTableWrapper({ catalog, categories, searchComponent }: WrapperProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  
  const [selectedItem, setSelectedItem] = useState<MenuItemWithCategory | null>(null);
  const [selectedDeleteId, setSelectedDeleteId] = useState<number | null>(null);

  function handleTriggerNewItem() {
    setSelectedItem(null);
    setFormOpen(true);
  }

  function handleTriggerEditItem(item: MenuItemWithCategory) {
    setSelectedItem(item);
    setFormOpen(true);
  }

  function handleTriggerDeleteItem(id: number) {
    setSelectedDeleteId(id);
    setDeleteOpen(true);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
        {searchComponent}
        <button
          onClick={handleTriggerNewItem}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg border border-indigo-700 transition-colors cursor-pointer text-center"
        >
          Add Menu Item +
        </button>
      </div>

      <MenuTable 
        categoriesData={catalog} 
        onEdit={handleTriggerEditItem} 
        onDeleteRequest={handleTriggerDeleteItem} 
      />

      <MenuFormModal 
        isOpen={formOpen} 
        onClose={() => setFormOpen(false)} 
        categories={categories} 
        editingItem={selectedItem} 
      />

      <MenuDeleteModal 
        isOpen={deleteOpen} 
        itemId={selectedDeleteId} 
        onClose={() => setDeleteOpen(false)} 
      />
    </div>
  );
}