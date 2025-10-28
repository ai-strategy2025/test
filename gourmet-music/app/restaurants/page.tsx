'use client';

import { motion } from 'framer-motion';
import { mockRestaurants, mockSongs } from '@/lib/data';
import Link from 'next/link';
import { FaUtensils, FaMusic, FaMapMarkerAlt } from 'react-icons/fa';

export default function RestaurantsPage() {
  const getRestaurantSongs = (restaurantId: string) => {
    return mockSongs.filter(song => song.restaurantId === restaurantId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
          店舗一覧
        </h1>
        <p className="text-gray-400 text-lg">
          音楽と料理で心を満たす、素敵なレストラン
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockRestaurants.map((restaurant, index) => {
          const songs = getRestaurantSongs(restaurant.id);
          const totalPlays = songs.reduce((sum, song) => sum + song.playCount, 0);

          return (
            <motion.div
              key={restaurant.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={`/restaurants/${restaurant.id}`}>
                <div className="card-hover bg-gray-dark rounded-xl overflow-hidden cursor-pointer">
                  <div className="h-56 gradient-gold-pink relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <FaUtensils className="text-white text-6xl opacity-50" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {restaurant.name}
                    </h3>
                    <p className="text-gray-400 mb-4">
                      {restaurant.description}
                    </p>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <FaMapMarkerAlt className="text-gold" />
                        <span>{restaurant.address}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <FaMusic className="text-pink-start" />
                        <span>{songs.length}曲</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-medium">
                      <div>
                        <div className="text-xs text-gray-500 mb-1">総再生数</div>
                        <div className="text-gold font-bold text-lg">
                          {totalPlays.toLocaleString('ja-JP')}
                        </div>
                      </div>
                      <div className="text-sm text-pink-start font-semibold">
                        詳細を見る →
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
