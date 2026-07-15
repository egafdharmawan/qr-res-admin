"use client";

import React from "react";
import { toggleMenuItemStatus } from "@/db/action/menu";
import { useToast } from "@/lib/toast";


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

interface MenuTableProps {
  categoriesData: CategoryWithItems[];
  onEdit: (item: MenuItemWithCategory) => void;
  onDeleteRequest: (id: number) => void;
}

export default function MenuTable({ categoriesData, onEdit, onDeleteRequest }: MenuTableProps) {
  const { showToast } = useToast();

  async function handleToggleStatus(id: number, currentStatus: boolean) {
    try {
      await toggleMenuItemStatus(id, currentStatus);
      showToast("Status updated successfully", "success");
    } catch (err) {
      showToast("Failed to modify availability status", "error");
    }
  }

  const allItems = categoriesData.flatMap((c) => c.menuItems || []);

  if (allItems.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-xs text-slate-400 font-medium">
        No catalog items matched your active parameters.
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <table className="w-full border-collapse text-left text-xs">
        <thead>
          <tr className="bg-slate-50/70 border-b border-slate-200 text-slate-400 font-bold uppercase tracking-widest text-[10px]">
            <th className="px-6 py-4">Item Details</th>
            <th className="px-6 py-4">Category</th>
            <th className="px-6 py-4">Price</th>
            <th className="px-6 py-4">Availability</th>
            <th className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {allItems.map((item) => (
            <tr key={item.id} className="hover:bg-slate-50/40 transition-colors">
              <td className="px-6 py-4">
                <div className="font-semibold text-slate-900">{item.name}</div>
                <div className="text-slate-400 text-[11px] font-normal mt-0.5 max-w-sm truncate">
                  {item.description}
                </div>
              </td>
              <td className="px-6 py-4 text-slate-600 font-medium">
                {item.category?.name}
              </td>
              <td className="px-6 py-4 font-mono font-bold text-slate-900">
                IDR {item.price.toLocaleString("id-ID")}
              </td>
              <td className="px-6 py-4">
                <button
                  onClick={() => handleToggleStatus(item.id, item.isActive)}
                  className={`px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider rounded-md border transition-colors cursor-pointer ${
                    item.isActive
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : "bg-slate-100 text-slate-400 border-slate-200"
                  }`}
                >
                  {item.isActive ? "Active" : "Deactivated"}
                </button>
              </td>
              <td className="px-6 py-4 text-right space-x-2">
                <button
                  onClick={() => onEdit(item)}
                  className="text-indigo-600 hover:text-indigo-900 font-bold uppercase tracking-wider text-[10px] cursor-pointer"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDeleteRequest(item.id)}
                  className="text-red-600 hover:text-red-900 font-bold uppercase tracking-wider text-[10px] cursor-pointer"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}