"use client";

import React from "react";
import { Home, Search, Plus, LayoutList, User } from "lucide-react";

interface WardrobeNavProps {
  onReturn: () => void;
}

export default function WardrobeNav({ onReturn }: WardrobeNavProps) {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-cream border-t border-card-border safe-bottom z-50">
      <div className="flex items-center justify-around py-2 px-4">
        <button
          onClick={onReturn}
          className="flex flex-col items-center gap-1 p-2 text-charcoal-light hover:text-sage transition-colors"
        >
          <Home size={22} strokeWidth={1.8} />
          <span className="text-[10px] font-medium">Home</span>
        </button>
        <button className="flex flex-col items-center gap-1 p-2 text-charcoal-light hover:text-sage transition-colors">
          <Search size={22} strokeWidth={1.8} />
          <span className="text-[10px] font-medium">Search</span>
        </button>
        <button className="flex flex-col items-center gap-1 -mt-4">
          <div className="w-14 h-14 bg-sage rounded-full flex items-center justify-center shadow-lg hover:bg-sage-dark transition-colors">
            <Plus size={28} strokeWidth={2.5} className="text-white" />
          </div>
          <span className="text-[10px] font-medium text-sage">Add clothes</span>
        </button>
        <button className="flex flex-col items-center gap-1 p-2 text-charcoal-light hover:text-sage transition-colors">
          <LayoutList size={22} strokeWidth={1.8} />
          <span className="text-[10px] font-medium">Lists</span>
        </button>
        <button className="flex flex-col items-center gap-1 p-2 text-charcoal-light hover:text-sage transition-colors">
          <User size={22} strokeWidth={1.8} />
          <span className="text-[10px] font-medium">Profile</span>
        </button>
      </div>
    </nav>
  );
}
