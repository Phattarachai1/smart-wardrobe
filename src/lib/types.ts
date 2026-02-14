export interface ClothingItem {
  id: string;
  name: string;
  category:
    | "tops"
    | "bottoms"
    | "shoes"
    | "outerwear"
    | "accessories"
    | "dresses";
  brand: string;
  color: string;
  imageUrl: string;
  sustainabilityScore?: number;
}

export interface Outfit {
  id: string;
  name: string;
  items: ClothingItem[];
}

export interface MoodBoard {
  id: string;
  name: string;
  images: string[];
}

export interface WishlistItem {
  id: string;
  name: string;
  brand: string;
  description: string;
  sizes: string;
  sustainabilityScore: number;
  imageUrl: string;
  link: string;
}

export interface WishlistFolder {
  id: string;
  name: string;
  items: WishlistItem[];
  coverImages: string[];
}

export interface FeedPost {
  id: string;
  username: string;
  avatar: string;
  outfitImage: string;
  tags: { label: string; x: number; y: number }[];
  likes: number;
  comments: number;
  liked: boolean;
  saved: boolean;
}

export type TabType =
  | "wardrobe"
  | "dress-me"
  | "moodboards"
  | "feed"
  | "wishlist"
  | "pins";
