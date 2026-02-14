"use client";

import React from "react";
import { Search, Plus, MessageCircle, User } from "lucide-react";

interface FeedNavProps {
  onSearchClick: () => void;
  onCreateClick: () => void;
  onChatClick: () => void;
  onProfileClick: () => void;
}

export default function FeedNav({
  onSearchClick,
  onCreateClick,
  onChatClick,
  onProfileClick,
}: FeedNavProps) {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-cream border-t border-card-border safe-bottom z-50">
      <div className="flex items-center justify-around py-3 px-4">
        <button
          onClick={onSearchClick}
          className="flex flex-col items-center gap-1 p-2 text-charcoal-light hover:text-sage transition-colors"
        >
          <Search size={24} strokeWidth={1.8} />
          <span className="text-[10px] font-medium">Search</span>
        </button>
        <button
          onClick={onCreateClick}
          className="flex flex-col items-center gap-1 -mt-2"
        >
          <div className="w-12 h-12 bg-sage rounded-full flex items-center justify-center shadow-lg hover:bg-sage-dark transition-colors">
            <Plus size={24} strokeWidth={2.5} className="text-white" />
          </div>
        </button>
        <button
          onClick={onChatClick}
          className="flex flex-col items-center gap-1 p-2 text-charcoal-light hover:text-sage transition-colors"
        >
          <MessageCircle size={24} strokeWidth={1.8} />
          <span className="text-[10px] font-medium">Chat</span>
        </button>
        <button
          onClick={onProfileClick}
          className="flex flex-col items-center gap-1 p-2 text-charcoal-light hover:text-sage transition-colors"
        >
          <User size={24} strokeWidth={1.8} />
          <span className="text-[10px] font-medium">Profile</span>
        </button>
      </div>
    </nav>
  );
}
