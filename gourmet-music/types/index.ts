// データベーススキーマに相当する型定義

export interface Restaurant {
  id: string;
  name: string;
  description: string;
  coverImage: string;
  address: string;
  phone: string;
  hours: string;
  mapUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Song {
  id: string;
  title: string;
  restaurantId: string;
  restaurant?: Restaurant;
  audioUrl: string;
  coverImage: string;
  duration: number; // 秒
  playCount: number;
  lyrics?: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Menu {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
  createdAt: string;
}

export interface Photo {
  id: string;
  restaurantId: string;
  url: string;
  caption?: string;
  createdAt: string;
}

export interface Video {
  id: string;
  restaurantId: string;
  url: string;
  thumbnail?: string;
  title?: string;
  description?: string;
  createdAt: string;
}

export interface PlayHistory {
  id: string;
  songId: string;
  timestamp: string;
}

export interface RankingItem {
  rank: number;
  song: Song;
  playCount: number;
  change?: number; // 前週との順位変動
}
