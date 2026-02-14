"use client";

import React from "react";
import { ArrowLeft, Heart, ExternalLink } from "lucide-react";
import { wishlistFolders, wishlistItems } from "@/lib/data";

interface WishlistTabProps {
  onReturn: () => void;
}

export default function WishlistTab({ onReturn }: WishlistTabProps) {
  return (
    <div className="min-h-screen bg-cream pb-10">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-cream/90 backdrop-blur-md">
        <div className="flex items-center justify-between px-5 pt-14 pb-2">
          <button
            onClick={onReturn}
            className="flex items-center gap-1 text-charcoal hover:text-sage transition-colors"
          >
            <ArrowLeft size={20} strokeWidth={2} />
            <span className="text-sm font-medium">Return</span>
          </button>
          <Heart size={22} strokeWidth={1.8} className="text-charcoal" />
        </div>
      </div>

      {/* Folders Section */}
      <div className="px-5 mt-3">
        <h2 className="text-base font-bold text-charcoal mb-3">Folders</h2>
        <div className="grid grid-cols-2 gap-4">
          {wishlistFolders.map((folder) => (
            <button key={folder.id} className="card-hover text-left">
              <div className="bg-gray-200 rounded-2xl aspect-[4/3] overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/10" />
                <div className="grid grid-cols-2 gap-0.5 h-full p-0.5">
                  {folder.coverImages.map((img, idx) => (
                    <div
                      key={idx}
                      className="relative overflow-hidden rounded-lg bg-gray-300"
                    >
                      <img
                        src={img}
                        alt={`${folder.name} cover ${idx + 1}`}
                        className="w-full h-full object-cover opacity-60"
                      />
                    </div>
                  ))}
                </div>
              </div>
              <p className="mt-2 text-sm font-semibold text-charcoal">
                {folder.name}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Items Section */}
      <div className="px-5 mt-8">
        <h2 className="text-base font-bold text-charcoal mb-3">Items</h2>
        <div className="grid grid-cols-2 gap-4">
          {wishlistItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-card-border/50 card-hover"
            >
              {/* Sustainability Badge */}
              <div className="relative">
                <div className="absolute top-2.5 left-2.5 z-10">
                  <span
                    className={`text-[11px] font-bold px-2.5 py-1 rounded-full text-white badge-pulse ${
                      item.sustainabilityScore >= 70
                        ? "bg-sustainable-green"
                        : "bg-sustainable-red"
                    }`}
                  >
                    {item.sustainabilityScore}% Sustainable
                  </span>
                </div>
                <div className="aspect-[3/4] relative bg-cream/50">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Item details */}
              <div className="p-3">
                <p className="text-sm font-bold text-charcoal">{item.brand}</p>
                <p className="text-xs text-charcoal-light mt-0.5">
                  {item.description}
                </p>
                <p className="text-xs text-charcoal-light mt-0.5">
                  Sizes: {item.sizes}
                </p>
                <button className="flex items-center gap-1 mt-2 text-sage text-xs font-semibold hover:text-sage-dark transition-colors">
                  <ExternalLink size={12} />
                  Go to website
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
