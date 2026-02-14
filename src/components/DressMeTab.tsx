"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, X } from "lucide-react";
import { wardrobeItems, moodboards as initialMoodboards } from "@/lib/data";
import { ClothingItem, TabType, MoodBoard } from "@/lib/types";
import DressMeNav from "./DressMeNav";

interface CarouselProps {
  items: ClothingItem[];
}

function Carousel({ items }: CarouselProps) {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? items.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === items.length - 1 ? 0 : c + 1));

  return (
    <div className="flex items-center gap-3 px-4">
      <button
        onClick={prev}
        className="w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center border border-card-border/60 hover:bg-gray-50 transition-colors flex-shrink-0"
      >
        <ChevronLeft
          size={18}
          strokeWidth={2.5}
          className="text-charcoal-light"
        />
      </button>

      <div className="flex-1 flex justify-center">
        <div className="w-52 h-52 bg-white rounded-2xl shadow-sm border border-card-border/50 overflow-hidden flex items-center justify-center p-4 carousel-item">
          <img
            src={items[current].imageUrl}
            alt={items[current].name}
            className="w-40 h-40 object-contain"
          />
        </div>
      </div>

      <button
        onClick={next}
        className="w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center border border-card-border/60 hover:bg-gray-50 transition-colors flex-shrink-0"
      >
        <ChevronRight
          size={18}
          strokeWidth={2.5}
          className="text-charcoal-light"
        />
      </button>
    </div>
  );
}

interface DressMeTabProps {
  onTabChange: (tab: TabType) => void;
}

export default function DressMeTab({ onTabChange }: DressMeTabProps) {
  const [activeSubTab, setActiveSubTab] = useState<"dress-me" | "moodboards">(
    "dress-me",
  );
  const [boards, setBoards] = useState<MoodBoard[]>(initialMoodboards);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newBoardName, setNewBoardName] = useState("");

  return (
    <div className="min-h-screen bg-cream pb-24">
      {/* Header Tabs */}
      <div className="sticky top-0 z-40 bg-cream/90 backdrop-blur-md pt-14 pb-2">
        <div className="flex justify-center gap-8 px-6">
          <button
            onClick={() => setActiveSubTab("dress-me")}
            className={`pb-2 text-base font-semibold transition-colors relative ${
              activeSubTab === "dress-me"
                ? "text-charcoal"
                : "text-charcoal-light/50"
            }`}
          >
            Dress Me
            {activeSubTab === "dress-me" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-sage rounded-full" />
            )}
          </button>
          <button
            onClick={() => setActiveSubTab("moodboards")}
            className={`pb-2 text-base font-semibold transition-colors relative ${
              activeSubTab === "moodboards"
                ? "text-charcoal"
                : "text-charcoal-light/50"
            }`}
          >
            Moodboards
            {activeSubTab === "moodboards" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-sage rounded-full" />
            )}
          </button>
        </div>
      </div>

      {/* Dress Me Content */}
      {activeSubTab === "dress-me" && (
        <div className="flex flex-col gap-6 mt-6">
          <Carousel
            items={wardrobeItems.filter((i) => i.category === "tops")}
          />
          <Carousel
            items={wardrobeItems.filter((i) => i.category === "bottoms")}
          />
          <Carousel
            items={wardrobeItems.filter((i) => i.category === "shoes")}
          />
        </div>
      )}

      {/* Moodboards Content */}
      {activeSubTab === "moodboards" && (
        <div className="px-4 mt-4 grid grid-cols-2 gap-4">
          {boards.map((board) => (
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
          <button
            onClick={() => setShowCreateModal(true)}
            className="card-hover"
          >
            <div className="bg-white rounded-2xl border-2 border-dashed border-card-border flex flex-col items-center justify-center aspect-[4/5] hover:border-sage transition-colors">
              <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mb-3">
                <Plus
                  size={28}
                  strokeWidth={2}
                  className="text-charcoal-light"
                />
              </div>
              <p className="text-sm font-semibold text-charcoal">Create New</p>
              <p className="text-xs text-charcoal-light">Board</p>
            </div>
          </button>
        </div>
      )}

      {/* Create New Board Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowCreateModal(false)}
          />
          <div className="relative bg-white rounded-3xl w-full max-w-sm p-6 shadow-xl">
            <button
              onClick={() => {
                setShowCreateModal(false);
                setNewBoardName("");
              }}
              className="absolute top-4 right-4 text-charcoal-light hover:text-charcoal transition-colors"
            >
              <X size={20} />
            </button>

            <h3 className="text-lg font-bold text-charcoal mb-1">
              New Moodboard
            </h3>
            <p className="text-xs text-charcoal-light mb-5">
              Give your board a name to get started
            </p>

            <input
              type="text"
              value={newBoardName}
              onChange={(e) => setNewBoardName(e.target.value)}
              placeholder="e.g. Summer Vibes, Date Night..."
              className="w-full px-4 py-3 rounded-xl border border-card-border bg-cream text-sm text-charcoal placeholder:text-charcoal-light/50 focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 transition-all"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter" && newBoardName.trim()) {
                  const newBoard: MoodBoard = {
                    id: `board-${Date.now()}`,
                    name: newBoardName.trim(),
                    images: [],
                  };
                  setBoards([...boards, newBoard]);
                  setNewBoardName("");
                  setShowCreateModal(false);
                }
              }}
            />

            <div className="flex gap-3 mt-5">
              <button
                onClick={() => {
                  setShowCreateModal(false);
                  setNewBoardName("");
                }}
                className="flex-1 py-3 rounded-xl text-sm font-semibold text-charcoal-light border border-card-border hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (newBoardName.trim()) {
                    const newBoard: MoodBoard = {
                      id: `board-${Date.now()}`,
                      name: newBoardName.trim(),
                      images: [],
                    };
                    setBoards([...boards, newBoard]);
                    setNewBoardName("");
                    setShowCreateModal(false);
                  }
                }}
                disabled={!newBoardName.trim()}
                className={`flex-1 py-3 rounded-xl text-sm font-semibold text-white transition-colors ${
                  newBoardName.trim()
                    ? "bg-sage hover:bg-sage-dark"
                    : "bg-charcoal-light/30 cursor-not-allowed"
                }`}
              >
                Create Board
              </button>
            </div>
          </div>
        </div>
      )}

      <DressMeNav activeTab="dress-me" onTabChange={onTabChange} />
    </div>
  );
}
