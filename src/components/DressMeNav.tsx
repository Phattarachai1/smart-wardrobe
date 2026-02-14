"use client";

import React from "react";
import { Globe, Heart, Pin, Shirt } from "lucide-react";
import { TabType } from "@/lib/types";

interface DressMeNavProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export default function DressMeNav({
  activeTab,
  onTabChange,
}: DressMeNavProps) {
  const tabs: {
    id: TabType;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
    label: string;
  }[] = [
    { id: "feed", icon: Globe, label: "Feed" },
    { id: "wishlist", icon: Heart, label: "Wishlist" },
    { id: "pins", icon: Pin, label: "Pins" },
    { id: "wardrobe", icon: Shirt, label: "Wardrobe" },
  ];

  // Determine if the current page is the dress-me/moodboards area (highlight none in bottom nav)
  const isOnDressMePage =
    activeTab === "dress-me" || activeTab === "moodboards";

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-cream border-t border-card-border safe-bottom z-50">
      <div className="flex items-center justify-around py-3 px-4">
        {tabs.map((tab) => {
          const isActive = !isOnDressMePage && activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center gap-1 p-2 transition-colors ${
                isActive ? "text-sage" : "text-charcoal-light hover:text-sage"
              }`}
            >
              <tab.icon size={24} strokeWidth={isActive ? 2.2 : 1.8} />
              <span
                className={`text-[10px] ${isActive ? "font-semibold" : "font-medium"}`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
