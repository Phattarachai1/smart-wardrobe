"use client";

import React from "react";
import { Plus } from "lucide-react";
import { moodboards } from "@/lib/data";
import { TabType } from "@/lib/types";
import DressMeNav from "./DressMeNav";

interface MoodboardsTabProps {
  onTabChange: (tab: TabType) => void;
}

export default function MoodboardsTab({ onTabChange }: MoodboardsTabProps) {
  return (
    <div className="min-h-screen bg-cream pb-24">
      {/* Header Tabs */}
      <div className="sticky top-0 z-40 bg-cream/90 backdrop-blur-md pt-14 pb-2">
        <div className="flex justify-center gap-8 px-6">
          <button
            onClick={() => onTabChange("dress-me")}
            className="pb-2 text-base font-semibold text-charcoal-light/50 transition-colors relative"
          >
            Dress Me
          </button>
          <button className="pb-2 text-base font-semibold text-charcoal transition-colors relative">
            Moodboards
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-sage rounded-full" />
          </button>
        </div>
      </div>

      {/* Moodboard Grid */}
      <div className="px-4 mt-4 grid grid-cols-2 gap-4">
        {moodboards.map((board) => (
          <button key={board.id} className="card-hover">
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-card-border/50">
              <div className="grid grid-cols-2 gap-0.5 p-1.5">
                {board.images.map((img, idx) => (
                  <div
                    key={idx}
                    className="aspect-square rounded-lg overflow-hidden"
                  >
                    <img
                      src={img}
                      alt={`${board.name} ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <p className="px-3 py-2.5 text-sm font-semibold text-charcoal text-left">
                {board.name}
              </p>
            </div>
          </button>
        ))}

        {/* Create New Board */}
        <button className="card-hover">
          <div className="bg-white rounded-2xl border-2 border-dashed border-card-border flex flex-col items-center justify-center aspect-[4/5] hover:border-sage transition-colors">
            <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mb-3">
              <Plus size={28} strokeWidth={2} className="text-charcoal-light" />
            </div>
            <p className="text-sm font-semibold text-charcoal">Create New</p>
            <p className="text-xs text-charcoal-light">Board</p>
          </div>
        </button>
      </div>

      <DressMeNav activeTab="moodboards" onTabChange={onTabChange} />
    </div>
  );
}
