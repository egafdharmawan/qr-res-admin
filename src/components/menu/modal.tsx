"use client";

import React, { useEffect, useState } from "react";
import { createMenuItem, updateMenuItem } from "@/db/action/menu";
import { useToast } from "@/lib/toast";


interface MenuFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: any[];
  editingItem: any | null;
}

export default function MenuFormModal({ isOpen, onClose, categories, editingItem }: MenuFormModalProps) {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    if (editingItem) {
      setName(editingItem.name);
      setDescription(editingItem.description);
      setPrice(editingItem.price.toString());
      setCategoryId(editingItem.categoryId.toString());
      setImageUrl(editingItem.imageUrl || "");
    } else {
      setName("");
      setDescription("");
      setPrice("");
      setCategoryId(categories[0]?.id?.toString() || "");
      setImageUrl("");
    }
  }, [editingItem, isOpen, categories]);

  if (!isOpen) return null;

  // Handles client-side validation and secure direct unsigned upload to Cloudinary
  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    // 1. File Format Type Constraints Validation
    const allowedTypes = ["image/png", "image/jpeg", "image/jpg", "image/svg+xml"];
    if (!allowedTypes.includes(file.type)) {
      showToast("Only PNG, JPEG, JPG, and SVG file types are allowed.", "error");
      e.target.value = ""; // clear input
      return;
    }

    // 2. Strict 2MB Size Ceiling Limit Guardrail
    const maxSizeBytes = 2 * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      showToast("File size bounds exceeded. Maximum limit is 2MB.", "error");
      e.target.value = ""; // clear input
      return;
    }

    setUploadingImage(true);

    try {
      const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "ws5jqxi7";
      const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_PRESET || "qrres_unsigned_preset";

      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", uploadPreset);

      const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Cloudinary upload request rejected");
      }

      const data = await response.json();
      setImageUrl(data.secure_url);
      showToast("Image asset optimized and uploaded successfully", "success");
    } catch (err) {
      showToast("Failed to upload image asset to cloud storage", "error");
    } finally {
      setUploadingImage(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (uploadingImage) return;
    setLoading(true);

    const payload = {
      name,
      description,
      price: parseFloat(price),
      categoryId: parseInt(categoryId),
      imageUrl: imageUrl || undefined,
    };

    try {
      if (editingItem) {
        await updateMenuItem(editingItem.id, payload);
        showToast("Item updated successfully", "success");
      } else {
        await createMenuItem(payload);
        showToast("Item created successfully", "success");
      }
      onClose();
    } catch (err) {
      showToast("Action failed to execute", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 w-full max-w-md rounded-xl p-6 shadow-xl space-y-6">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-800">
            {editingItem ? "Modify Catalog Item" : "Create Catalog Item"}
          </h3>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Item Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg text-xs px-3 py-2 outline-none focus:border-indigo-600 font-medium"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Category Mapping</label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg text-xs px-3 py-2 outline-none focus:border-indigo-600 font-medium"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Price (IDR)</label>
            <input
              type="number"
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg text-xs px-3 py-2 outline-none focus:border-indigo-600 font-mono font-bold"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Description</label>
            <textarea
              required
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg text-xs px-3 py-2 outline-none focus:border-indigo-600 font-medium"
            />
          </div>

          {/* Image Upload Block Integration */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Item Image Asset</label>
            <div className="flex items-center gap-4">
              <input
                type="file"
                accept=".png,.jpeg,.jpg,.svg"
                onChange={handleImageUpload}
                className="text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-[10px] file:font-bold file:uppercase file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer"
              />
              {uploadingImage && (
                <span className="text-[10px] font-mono font-bold text-indigo-600 animate-pulse">UPLOADING...</span>
              )}
            </div>

            {/* Display current image state asset container window if present */}
            {imageUrl && (
              <div className="relative w-20 h-20 rounded-lg border border-slate-200 overflow-hidden bg-slate-50 mt-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imageUrl} alt="Asset Preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => setImageUrl("")}
                  className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-4 h-4 text-[9px] flex items-center justify-center font-bold shadow cursor-pointer"
                >
                  ✕
                </button>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-50 border border-slate-200 px-4 py-2 rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || uploadingImage}
              className="text-[10px] font-bold uppercase tracking-wider text-white bg-indigo-600 border border-indigo-700 px-4 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 cursor-pointer"
            >
              {loading ? "Processing..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}