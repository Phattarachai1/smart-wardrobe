"use client";

import React, { useState, useRef } from "react";
import { ChevronLeft, Plus, X, Camera, ImageIcon } from "lucide-react";
import { wardrobeItems as initialWardrobeItems } from "@/lib/data";
import { ClothingItem } from "@/lib/types";

// Closet/Wardrobe icon
function ClosetIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="2" width="18" height="20" rx="2" />
      <line x1="12" y1="2" x2="12" y2="22" />
      <line x1="9" y1="10" x2="9" y2="14" />
      <line x1="15" y1="10" x2="15" y2="14" />
    </svg>
  );
}

interface WardrobeTabProps {
  onReturn: () => void;
}

export default function WardrobeTab({ onReturn }: WardrobeTabProps) {
  const [items, setItems] = useState<ClothingItem[]>(initialWardrobeItems);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newItemName, setNewItemName] = useState("");
  const [newItemBrand, setNewItemBrand] = useState("");
  const [newItemCategory, setNewItemCategory] = useState<string>("tops");
  const [newItemColor, setNewItemColor] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleAddItem = () => {
    if (newItemName.trim()) {
      const newItem: ClothingItem = {
        id: `w-${Date.now()}`,
        name: newItemName.trim(),
        category: newItemCategory as ClothingItem["category"],
        brand: newItemBrand.trim() || "Unknown",
        color: newItemColor.trim() || "other",
        imageUrl:
          previewUrl ||
          "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=300&h=300&fit=crop",
      };
      setItems([...items, newItem]);
      resetForm();
    }
  };

  const resetForm = () => {
    setShowAddModal(false);
    setNewItemName("");
    setNewItemBrand("");
    setNewItemCategory("tops");
    setNewItemColor("");
    setPreviewUrl(null);
  };

  return (
    <div className="min-h-screen bg-cream pb-10">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-cream/90 backdrop-blur-md">
        <div className="flex items-center justify-between px-5 pt-14 pb-3">
          <button
            onClick={onReturn}
            className="flex items-center gap-1 text-charcoal hover:text-sage transition-colors"
          >
            <ChevronLeft size={20} strokeWidth={2} />
            <span className="text-sm font-medium">Return</span>
          </button>
          <div className="text-charcoal">
            <ClosetIcon />
          </div>
        </div>
        <h1 className="text-center text-lg font-semibold text-charcoal pb-3">
          My clothes
        </h1>
      </div>

      {/* Grid */}
      <div className="px-4 grid grid-cols-4 gap-2.5">
        {items.map((item) => (
          <button
            key={item.id}
            className="aspect-square rounded-xl overflow-hidden bg-white shadow-sm card-hover border border-card-border/50"
          >
            <img
              src={item.imageUrl}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          </button>
        ))}

        {/* Add New Item Button */}
        <button
          onClick={() => setShowAddModal(true)}
          className="aspect-square rounded-xl bg-white border-2 border-dashed border-card-border flex flex-col items-center justify-center hover:border-sage transition-colors card-hover"
        >
          <Plus size={24} strokeWidth={2} className="text-charcoal-light" />
          <span className="text-[10px] text-charcoal-light mt-1 font-medium">
            Add
          </span>
        </button>
      </div>

      {/* Add New Item Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={resetForm}
          />
          <div className="relative bg-white rounded-3xl w-full max-w-sm p-6 shadow-xl max-h-[85vh] overflow-y-auto">
            <button
              onClick={resetForm}
              className="absolute top-4 right-4 text-charcoal-light hover:text-charcoal transition-colors"
            >
              <X size={20} />
            </button>

            <h3 className="text-lg font-bold text-charcoal mb-1">
              Add New Clothing
            </h3>
            <p className="text-xs text-charcoal-light mb-5">
              Add a new item to your wardrobe
            </p>

            {/* Photo Upload */}
            <div className="mb-4">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageSelect}
                className="hidden"
              />
              {previewUrl ? (
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-cream border border-card-border">
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => setPreviewUrl(null)}
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/50 flex items-center justify-center text-white"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full aspect-[3/2] rounded-2xl border-2 border-dashed border-card-border bg-cream/50 flex flex-col items-center justify-center hover:border-sage transition-colors"
                >
                  <div className="w-12 h-12 rounded-full bg-sage/10 flex items-center justify-center mb-2">
                    <Camera size={24} strokeWidth={1.5} className="text-sage" />
                  </div>
                  <p className="text-xs font-semibold text-charcoal">
                    Add Photo
                  </p>
                  <p className="text-[10px] text-charcoal-light mt-0.5">
                    Tap to upload
                  </p>
                </button>
              )}
            </div>

            {/* Item Name */}
            <label className="block text-xs font-semibold text-charcoal mb-1.5">
              Item Name *
            </label>
            <input
              type="text"
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              placeholder="e.g. White T-Shirt"
              className="w-full px-4 py-3 rounded-xl border border-card-border bg-cream text-sm text-charcoal placeholder:text-charcoal-light/50 focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 transition-all mb-3"
              autoFocus
            />

            {/* Brand */}
            <label className="block text-xs font-semibold text-charcoal mb-1.5">
              Brand
            </label>
            <input
              type="text"
              value={newItemBrand}
              onChange={(e) => setNewItemBrand(e.target.value)}
              placeholder="e.g. Zara, Uniqlo, H&M"
              className="w-full px-4 py-3 rounded-xl border border-card-border bg-cream text-sm text-charcoal placeholder:text-charcoal-light/50 focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 transition-all mb-3"
            />

            {/* Category */}
            <label className="block text-xs font-semibold text-charcoal mb-1.5">
              Category
            </label>
            <div className="flex flex-wrap gap-2 mb-3">
              {["tops", "bottoms", "dresses", "outerwear", "shoes"].map(
                (cat) => (
                  <button
                    key={cat}
                    onClick={() => setNewItemCategory(cat)}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors ${
                      newItemCategory === cat
                        ? "bg-sage text-white"
                        : "bg-cream border border-card-border text-charcoal-light hover:border-sage"
                    }`}
                  >
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </button>
                ),
              )}
            </div>

            {/* Color */}
            <label className="block text-xs font-semibold text-charcoal mb-1.5">
              Color
            </label>
            <input
              type="text"
              value={newItemColor}
              onChange={(e) => setNewItemColor(e.target.value)}
              placeholder="e.g. White, Blue, Black"
              className="w-full px-4 py-3 rounded-xl border border-card-border bg-cream text-sm text-charcoal placeholder:text-charcoal-light/50 focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 transition-all mb-5"
            />

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={resetForm}
                className="flex-1 py-3 rounded-xl text-sm font-semibold text-charcoal-light border border-card-border hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddItem}
                disabled={!newItemName.trim()}
                className={`flex-1 py-3 rounded-xl text-sm font-semibold text-white transition-colors ${
                  newItemName.trim()
                    ? "bg-sage hover:bg-sage-dark"
                    : "bg-charcoal-light/30 cursor-not-allowed"
                }`}
              >
                Add Item
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
