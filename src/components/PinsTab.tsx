"use client";

import React from "react";
import { ArrowLeft, Pin } from "lucide-react";
import { savedOutfits } from "@/lib/data";

interface PinsTabProps {
  onReturn: () => void;
}

export default function PinsTab({ onReturn }: PinsTabProps) {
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
          <Pin size={22} strokeWidth={1.8} className="text-charcoal" />
        </div>
      </div>

      {/* Saved Outfits */}
      <div className="px-5 mt-2 space-y-5">
        {savedOutfits.map((outfit) => (
          <div key={outfit.id} className="card-hover">
            <h3 className="text-base font-semibold text-charcoal mb-2.5">
              {outfit.name}
            </h3>
            <div className="bg-white rounded-2xl shadow-sm border border-card-border/50 p-6">
              <div className="flex flex-col items-center gap-4">
                {/* Top - shirt */}
                {outfit.items
                  .filter((i) => i.category === "tops")
                  .map((item) => (
                    <div key={item.id} className="w-32 h-32">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-contain drop-shadow-sm"
                      />
                    </div>
                  ))}
                {/* Middle - bottoms */}
                {outfit.items
                  .filter((i) => i.category === "bottoms")
                  .map((item) => (
                    <div key={item.id} className="w-28 h-28 -mt-2">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-contain drop-shadow-sm"
                      />
                    </div>
                  ))}
                {/* Bottom - shoes */}
                {outfit.items
                  .filter((i) => i.category === "shoes")
                  .map((item) => (
                    <div key={item.id} className="w-24 h-24 -mt-2">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-contain drop-shadow-sm"
                      />
                    </div>
                  ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
