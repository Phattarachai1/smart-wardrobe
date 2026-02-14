"use client";

import React, { useState } from "react";
import { TabType } from "@/lib/types";
import WardrobeTab from "@/components/WardrobeTab";
import DressMeTab from "@/components/DressMeTab";
import MoodboardsTab from "@/components/MoodboardsTab";
import FeedTab from "@/components/FeedTab";
import WishlistTab from "@/components/WishlistTab";
import PinsTab from "@/components/PinsTab";
import {
  Shirt,
  Sparkles,
  Globe,
  Heart,
  Pin,
  Layout,
  Leaf,
  TrendingUp,
  ChevronRight,
} from "lucide-react";

// Hanger icon
function HangerIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7l7.4 4.93A2 2 0 0 1 21.47 15H2.53a2 2 0 0 1 1.07-3.07L11 7V5.73A2 2 0 0 1 12 2z" />
    </svg>
  );
}

export default function SmartWardrobeApp() {
  const [activeTab, setActiveTab] = useState<TabType | "home">("dress-me");

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
  };

  const handleReturn = () => {
    setActiveTab("dress-me");
  };

  // Render active tab
  if (activeTab === "wardrobe") return <WardrobeTab onReturn={handleReturn} />;
  if (activeTab === "dress-me" || activeTab === "moodboards")
    return <DressMeTab onTabChange={handleTabChange} />;
  if (activeTab === "feed")
    return <FeedTab onReturn={handleReturn} onTabChange={handleTabChange} />;
  if (activeTab === "wishlist") return <WishlistTab onReturn={handleReturn} />;
  if (activeTab === "pins") return <PinsTab onReturn={handleReturn} />;

  // Home Dashboard
  return (
    <div className="min-h-screen bg-cream">
      {/* Status bar area */}
      <div className="pt-14 px-5 pb-5">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-1">
          <Leaf size={24} className="text-sage" />
          <h1 className="text-xl font-bold text-charcoal tracking-tight">
            Smart Wardrobe
          </h1>
        </div>
        <p className="text-sm text-charcoal-light">
          Your sustainable fashion companion
        </p>
      </div>

      {/* Quick Stats */}
      <div className="px-5 mb-6">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-card-border/50">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp size={16} className="text-sage" />
            <span className="text-xs font-semibold text-sage uppercase tracking-wider">
              Your Impact
            </span>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-charcoal">20</p>
              <p className="text-[11px] text-charcoal-light mt-0.5">
                Items Owned
              </p>
            </div>
            <div className="text-center border-x border-card-border/50">
              <p className="text-2xl font-bold text-sustainable-green">78%</p>
              <p className="text-[11px] text-charcoal-light mt-0.5">
                Eco Score
              </p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-charcoal">12</p>
              <p className="text-[11px] text-charcoal-light mt-0.5">
                Outfits Made
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Cards */}
      <div className="px-5 space-y-3 pb-10">
        <h2 className="text-sm font-semibold text-charcoal-light uppercase tracking-wider mb-2">
          Explore
        </h2>

        {/* Wardrobe */}
        <button
          onClick={() => setActiveTab("wardrobe")}
          className="w-full bg-white rounded-2xl p-4 shadow-sm border border-card-border/50 flex items-center gap-4 card-hover text-left"
        >
          <div className="w-12 h-12 rounded-xl bg-sage/10 flex items-center justify-center flex-shrink-0">
            <Shirt size={24} className="text-sage" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-charcoal">My Wardrobe</p>
            <p className="text-xs text-charcoal-light mt-0.5">
              View & manage your clothing inventory
            </p>
          </div>
          <ChevronRight
            size={18}
            className="text-charcoal-light flex-shrink-0"
          />
        </button>

        {/* Dress Me */}
        <button
          onClick={() => setActiveTab("dress-me")}
          className="w-full bg-white rounded-2xl p-4 shadow-sm border border-card-border/50 flex items-center gap-4 card-hover text-left"
        >
          <div className="w-12 h-12 rounded-xl bg-sage/10 flex items-center justify-center flex-shrink-0">
            <HangerIcon size={24} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-charcoal">Dress Me</p>
            <p className="text-xs text-charcoal-light mt-0.5">
              Mix & match outfit combinations
            </p>
          </div>
          <ChevronRight
            size={18}
            className="text-charcoal-light flex-shrink-0"
          />
        </button>

        {/* Moodboards */}
        <button
          onClick={() => setActiveTab("moodboards")}
          className="w-full bg-white rounded-2xl p-4 shadow-sm border border-card-border/50 flex items-center gap-4 card-hover text-left"
        >
          <div className="w-12 h-12 rounded-xl bg-sage/10 flex items-center justify-center flex-shrink-0">
            <Layout size={24} className="text-sage" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-charcoal">Moodboards</p>
            <p className="text-xs text-charcoal-light mt-0.5">
              Curate inspiration boards
            </p>
          </div>
          <ChevronRight
            size={18}
            className="text-charcoal-light flex-shrink-0"
          />
        </button>

        {/* Community Feed */}
        <button
          onClick={() => setActiveTab("feed")}
          className="w-full bg-white rounded-2xl p-4 shadow-sm border border-card-border/50 flex items-center gap-4 card-hover text-left"
        >
          <div className="w-12 h-12 rounded-xl bg-sage/10 flex items-center justify-center flex-shrink-0">
            <Globe size={24} className="text-sage" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-charcoal">
              Community Feed
            </p>
            <p className="text-xs text-charcoal-light mt-0.5">
              Discover outfits from others
            </p>
          </div>
          <ChevronRight
            size={18}
            className="text-charcoal-light flex-shrink-0"
          />
        </button>

        {/* Wishlist */}
        <button
          onClick={() => setActiveTab("wishlist")}
          className="w-full bg-white rounded-2xl p-4 shadow-sm border border-card-border/50 flex items-center gap-4 card-hover text-left"
        >
          <div className="w-12 h-12 rounded-xl bg-sage/10 flex items-center justify-center flex-shrink-0">
            <Heart size={24} className="text-sage" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-charcoal">Wishlist</p>
            <p className="text-xs text-charcoal-light mt-0.5">
              Track items with sustainability scores
            </p>
          </div>
          <ChevronRight
            size={18}
            className="text-charcoal-light flex-shrink-0"
          />
        </button>

        {/* Saved Outfits */}
        <button
          onClick={() => setActiveTab("pins")}
          className="w-full bg-white rounded-2xl p-4 shadow-sm border border-card-border/50 flex items-center gap-4 card-hover text-left"
        >
          <div className="w-12 h-12 rounded-xl bg-sage/10 flex items-center justify-center flex-shrink-0">
            <Pin size={24} className="text-sage" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-charcoal">Saved Outfits</p>
            <p className="text-xs text-charcoal-light mt-0.5">
              Your pinned outfit combinations
            </p>
          </div>
          <ChevronRight
            size={18}
            className="text-charcoal-light flex-shrink-0"
          />
        </button>
      </div>

      {/* Eco tip */}
      <div className="px-5 pb-8">
        <div className="bg-sage/10 rounded-2xl p-4 border border-sage/20">
          <div className="flex items-start gap-3">
            <Sparkles size={20} className="text-sage flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-sage mb-1">
                Eco Tip of the Day
              </p>
              <p className="text-xs text-charcoal-light leading-relaxed">
                Try the &quot;30 wears&quot; test before buying — if you
                won&apos;t wear it 30 times, skip it! 🌱
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
