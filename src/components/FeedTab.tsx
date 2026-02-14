"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  Globe,
  Heart,
  MessageCircle,
  Bookmark,
  X,
  Search,
  Camera,
  ImageIcon,
  Send,
  User,
} from "lucide-react";
import { feedPosts } from "@/lib/data";
import { TabType } from "@/lib/types";
import FeedNav from "./FeedNav";

interface FeedTabProps {
  onReturn: () => void;
  onTabChange: (tab: TabType) => void;
}

export default function FeedTab({ onReturn, onTabChange }: FeedTabProps) {
  const [posts, setPosts] = useState(feedPosts);
  const [showSearch, setShowSearch] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleLike = (id: string) => {
    setPosts(
      posts.map((p) =>
        p.id === id
          ? {
              ...p,
              liked: !p.liked,
              likes: p.liked ? p.likes - 1 : p.likes + 1,
            }
          : p,
      ),
    );
  };

  const toggleSave = (id: string) => {
    setPosts(posts.map((p) => (p.id === id ? { ...p, saved: !p.saved } : p)));
  };

  return (
    <div className="min-h-screen bg-cream pb-24">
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
          <Globe size={22} strokeWidth={1.8} className="text-sage" />
        </div>
        <h1 className="text-center text-lg font-semibold text-charcoal pb-3">
          Feed
        </h1>
      </div>

      {/* Posts */}
      <div className="px-4 space-y-5 mt-2">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-2xl shadow-sm border border-card-border/50 overflow-hidden"
          >
            {/* User header */}
            <div className="flex items-center gap-3 px-4 py-3">
              <div className="w-9 h-9 rounded-full overflow-hidden bg-gray-200">
                <img
                  src={post.avatar}
                  alt={post.username}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-sm font-semibold text-charcoal">
                {post.username}
              </span>
            </div>

            {/* Outfit image with tags */}
            <div className="relative aspect-[4/5] bg-cream/50">
              <img
                src={post.outfitImage}
                alt="Outfit"
                className="w-full h-full object-cover"
              />
              {/* Brand tags */}
              {post.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="absolute bg-white/90 backdrop-blur-sm text-xs font-medium px-2.5 py-1 rounded-full shadow-sm text-charcoal border border-white/50"
                  style={{
                    left: `${tag.x}%`,
                    top: `${tag.y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  {tag.label}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => toggleLike(post.id)}
                  className="flex items-center gap-1.5 transition-colors"
                >
                  <Heart
                    size={22}
                    strokeWidth={1.8}
                    className={
                      post.liked
                        ? "fill-red-500 text-red-500"
                        : "text-charcoal-light"
                    }
                  />
                  <span className="text-xs text-charcoal-light">
                    {post.likes}
                  </span>
                </button>
                <button className="flex items-center gap-1.5">
                  <MessageCircle
                    size={22}
                    strokeWidth={1.8}
                    className="text-charcoal-light"
                  />
                  <span className="text-xs text-charcoal-light">
                    {post.comments}
                  </span>
                </button>
              </div>
              <button
                onClick={() => toggleSave(post.id)}
                className="transition-colors"
              >
                <Bookmark
                  size={22}
                  strokeWidth={1.8}
                  className={
                    post.saved ? "fill-sage text-sage" : "text-charcoal-light"
                  }
                />
              </button>
            </div>
          </div>
        ))}
      </div>

      <FeedNav
        onSearchClick={() => setShowSearch(true)}
        onCreateClick={() => setShowCreate(true)}
        onChatClick={() => setShowChat(true)}
        onProfileClick={() => setShowProfile(true)}
      />

      {/* Search Overlay */}
      {showSearch && (
        <div className="fixed inset-0 z-[100] flex justify-center">
          <div className="w-full max-w-[430px] bg-cream min-h-screen overflow-y-auto">
            <div className="pt-14 px-5">
              <div className="flex items-center gap-3 mb-5">
                <button
                  onClick={() => {
                    setShowSearch(false);
                    setSearchQuery("");
                  }}
                  className="text-charcoal hover:text-sage transition-colors"
                >
                  <ArrowLeft size={22} strokeWidth={2} />
                </button>
                <h2 className="text-lg font-semibold text-charcoal">Search</h2>
              </div>
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-light/50"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search friends, outfits, brands..."
                  className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-card-border bg-white text-sm text-charcoal placeholder:text-charcoal-light/50 focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 transition-all"
                  autoFocus
                />
              </div>
              {searchQuery && (
                <div className="mt-4 space-y-3">
                  {["JaimieSingx", "AlexKhan", "EcoFashionista", "StyleByMia"]
                    .filter((u) =>
                      u.toLowerCase().includes(searchQuery.toLowerCase()),
                    )
                    .map((user) => (
                      <div
                        key={user}
                        className="flex items-center gap-3 bg-white rounded-2xl p-3 border border-card-border/50"
                      >
                        <div className="w-10 h-10 rounded-full bg-sage/20 flex items-center justify-center">
                          <User size={18} className="text-sage" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-charcoal">
                            {user}
                          </p>
                          <p className="text-xs text-charcoal-light">
                            Fashion enthusiast
                          </p>
                        </div>
                      </div>
                    ))}
                </div>
              )}
              {!searchQuery && (
                <div className="mt-8 text-center">
                  <Search
                    size={48}
                    strokeWidth={1}
                    className="text-charcoal-light/30 mx-auto mb-3"
                  />
                  <p className="text-sm text-charcoal-light">
                    Find friends and make connections
                  </p>
                  <p className="text-xs text-charcoal-light/60 mt-1">
                    Search by username, brand, or style
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Create Post Overlay */}
      {showCreate && (
        <div className="fixed inset-0 z-[100] flex justify-center">
          <div className="w-full max-w-[430px] bg-cream min-h-screen overflow-y-auto">
            <div className="pt-14 px-5">
              <div className="flex items-center justify-between mb-5">
                <button
                  onClick={() => setShowCreate(false)}
                  className="text-charcoal hover:text-sage transition-colors"
                >
                  <X size={22} strokeWidth={2} />
                </button>
                <h2 className="text-lg font-semibold text-charcoal">
                  New Post
                </h2>
                <button className="text-sm font-semibold text-sage hover:text-sage-dark transition-colors">
                  Share
                </button>
              </div>
              {/* Upload area */}
              <div className="bg-white rounded-2xl border-2 border-dashed border-card-border aspect-square flex flex-col items-center justify-center hover:border-sage transition-colors cursor-pointer">
                <div className="w-16 h-16 rounded-full bg-sage/10 flex items-center justify-center mb-4">
                  <Camera size={32} strokeWidth={1.5} className="text-sage" />
                </div>
                <p className="text-sm font-semibold text-charcoal mb-1">
                  Add your outfit photo
                </p>
                <p className="text-xs text-charcoal-light">
                  Tap to take a photo or upload
                </p>
                <div className="flex gap-3 mt-4">
                  <button className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-sage/10 text-sage text-xs font-semibold">
                    <Camera size={14} /> Camera
                  </button>
                  <button className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-sage/10 text-sage text-xs font-semibold">
                    <ImageIcon size={14} /> Gallery
                  </button>
                </div>
              </div>
              {/* Caption */}
              <textarea
                placeholder="Write a caption... Tag brands and items in your outfit"
                className="w-full mt-4 p-4 rounded-2xl border border-card-border bg-white text-sm text-charcoal placeholder:text-charcoal-light/50 focus:outline-none focus:border-sage focus:ring-2 focus:ring-sage/20 transition-all resize-none h-24"
              />
            </div>
          </div>
        </div>
      )}

      {/* Chat Overlay */}
      {showChat && (
        <div className="fixed inset-0 z-[100] flex justify-center">
          <div className="w-full max-w-[430px] bg-cream min-h-screen overflow-y-auto">
            <div className="pt-14 px-5 flex flex-col h-full">
              <div className="flex items-center gap-3 mb-5">
                <button
                  onClick={() => setShowChat(false)}
                  className="text-charcoal hover:text-sage transition-colors"
                >
                  <ArrowLeft size={22} strokeWidth={2} />
                </button>
                <h2 className="text-lg font-semibold text-charcoal">
                  Messages
                </h2>
              </div>
              {/* Chat list */}
              <div className="space-y-3 flex-1 overflow-y-auto">
                {[
                  {
                    name: "JaimieSingx",
                    message: "Love that outfit combo! 💚",
                    time: "2m ago",
                    unread: true,
                  },
                  {
                    name: "AlexKhan",
                    message: "Where did you get those shoes?",
                    time: "1h ago",
                    unread: true,
                  },
                  {
                    name: "EcoFashionista",
                    message: "Check out this sustainable brand!",
                    time: "3h ago",
                    unread: false,
                  },
                  {
                    name: "StyleByMia",
                    message: "Thanks for the inspo!",
                    time: "Yesterday",
                    unread: false,
                  },
                ].map((chat) => (
                  <button
                    key={chat.name}
                    className="w-full flex items-center gap-3 bg-white rounded-2xl p-3.5 border border-card-border/50 text-left hover:border-sage/30 transition-colors"
                  >
                    <div className="w-11 h-11 rounded-full bg-sage/20 flex items-center justify-center flex-shrink-0 relative">
                      <User size={20} className="text-sage" />
                      {chat.unread && (
                        <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-sage rounded-full border-2 border-white" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p
                          className={`text-sm ${chat.unread ? "font-bold" : "font-semibold"} text-charcoal`}
                        >
                          {chat.name}
                        </p>
                        <span className="text-[10px] text-charcoal-light">
                          {chat.time}
                        </span>
                      </div>
                      <p
                        className={`text-xs mt-0.5 truncate ${chat.unread ? "text-charcoal font-medium" : "text-charcoal-light"}`}
                      >
                        {chat.message}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Profile Overlay */}
      {showProfile && (
        <div className="fixed inset-0 z-[100] flex justify-center">
          <div className="w-full max-w-[430px] bg-cream min-h-screen overflow-y-auto">
            <div className="pt-14 px-5">
              <div className="flex items-center gap-3 mb-6">
                <button
                  onClick={() => setShowProfile(false)}
                  className="text-charcoal hover:text-sage transition-colors"
                >
                  <ArrowLeft size={22} strokeWidth={2} />
                </button>
                <h2 className="text-lg font-semibold text-charcoal">
                  My Profile
                </h2>
              </div>
              {/* Profile card */}
              <div className="bg-white rounded-2xl p-5 border border-card-border/50 shadow-sm text-center mb-5">
                <div className="w-20 h-20 rounded-full bg-sage/20 flex items-center justify-center mx-auto mb-3">
                  <User size={36} className="text-sage" />
                </div>
                <h3 className="text-base font-bold text-charcoal">You</h3>
                <p className="text-xs text-charcoal-light mt-0.5">
                  Eco-conscious fashionista 🌿
                </p>
                <div className="flex justify-center gap-8 mt-4">
                  <div className="text-center">
                    <p className="text-lg font-bold text-charcoal">12</p>
                    <p className="text-[10px] text-charcoal-light">Posts</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-charcoal">248</p>
                    <p className="text-[10px] text-charcoal-light">Followers</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-charcoal">156</p>
                    <p className="text-[10px] text-charcoal-light">Following</p>
                  </div>
                </div>
              </div>
              {/* Profile actions */}
              <button className="w-full py-3 rounded-xl bg-sage text-white text-sm font-semibold hover:bg-sage-dark transition-colors mb-3">
                Edit Profile
              </button>
              <button
                onClick={() => {
                  setShowProfile(false);
                  onReturn();
                }}
                className="w-full py-3 rounded-xl border border-card-border text-sm font-semibold text-charcoal-light hover:bg-gray-50 transition-colors"
              >
                Back to Wardrobe
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
