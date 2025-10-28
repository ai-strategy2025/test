'use client';

import { motion } from 'framer-motion';
import { mockRestaurants, mockSongs, mockMenus, mockPhotos, mockVideos } from '@/lib/data';
import { useMusicPlayer } from '@/context/MusicPlayerContext';
import { useEffect } from 'react';
import { FaPlay, FaPause, FaPhone, FaClock, FaMapMarkerAlt } from 'react-icons/fa';
import { use } from 'react';

export default function RestaurantDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { currentSong, isPlaying, playSong, togglePlay, setPlaylist } = useMusicPlayer();

  const restaurant = mockRestaurants.find(r => r.id === id);
  const songs = mockSongs.filter(s => s.restaurantId === id);
  const menus = mockMenus.filter(m => m.restaurantId === id);
  const photos = mockPhotos.filter(p => p.restaurantId === id);
  const videos = mockVideos.filter(v => v.restaurantId === id);

  useEffect(() => {
    if (songs.length > 0) {
      setPlaylist(songs);
    }
  }, [songs, setPlaylist]);

  if (!restaurant) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center text-gray-400">店舗が見つかりません</div>
      </div>
    );
  }

  const handlePlayClick = (song: typeof songs[0]) => {
    if (currentSong?.id === song.id) {
      togglePlay();
    } else {
      playSong(song);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* ヘッダー */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 rounded-2xl gradient-gold-pink p-8 md:p-12 relative overflow-hidden"
      >
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {restaurant.name}
          </h1>
          <p className="text-white/90 text-xl mb-6">
            {restaurant.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-white">
            <div className="flex items-center gap-2">
              <FaMapMarkerAlt className="text-2xl" />
              <div>
                <div className="text-sm opacity-80">住所</div>
                <div className="font-semibold">{restaurant.address}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <FaPhone className="text-2xl" />
              <div>
                <div className="text-sm opacity-80">電話</div>
                <div className="font-semibold">{restaurant.phone}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <FaClock className="text-2xl" />
              <div>
                <div className="text-sm opacity-80">営業時間</div>
                <div className="font-semibold">{restaurant.hours}</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 楽曲セクション */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gradient mb-6">楽曲</h2>
        <div className="space-y-4">
          {songs.map((song, index) => {
            const isCurrentSong = currentSong?.id === song.id;
            return (
              <motion.div
                key={song.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-gray-dark rounded-lg p-4 flex items-center gap-4 hover:bg-gray-medium transition-colors ${
                  isCurrentSong ? 'bg-gray-medium' : ''
                }`}
              >
                <div className="w-16 h-16 rounded gradient-gold-pink flex-shrink-0 relative overflow-hidden">
                  {isCurrentSong && isPlaying && (
                    <div className="absolute inset-0 flex items-center justify-center gap-1 px-2">
                      {[...Array(6)].map((_, i) => (
                        <div
                          key={i}
                          className="w-1 bg-white rounded-full wave-bar"
                          style={{
                            height: '70%',
                            animationDelay: `${i * 0.1}s`,
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-semibold text-lg mb-1">{song.title}</h3>
                  <p className="text-gray-400 text-sm">{song.description}</p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-xs text-gray-500 mb-1">再生数</div>
                    <div className="text-gold font-bold">
                      {song.playCount.toLocaleString('ja-JP')}
                    </div>
                  </div>

                  <button
                    onClick={() => handlePlayClick(song)}
                    className="w-12 h-12 rounded-full gradient-pink flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    {isCurrentSong && isPlaying ? (
                      <FaPause className="text-white" />
                    ) : (
                      <FaPlay className="text-white ml-1" />
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* メニューセクション */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-white mb-6">メニュー</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {menus.map((menu, index) => (
            <motion.div
              key={menu.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gray-dark rounded-lg overflow-hidden card-hover"
            >
              <div className="h-48 gradient-pink" />
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-bold text-white">{menu.name}</h3>
                  <span className="text-gold font-bold text-xl">
                    ¥{menu.price.toLocaleString('ja-JP')}
                  </span>
                </div>
                <p className="text-gray-400 mb-3">{menu.description}</p>
                <span className="inline-block px-3 py-1 bg-gray-medium rounded-full text-sm text-gray-300">
                  {menu.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 写真ギャラリー */}
      {photos.length > 0 && (
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-6">写真</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {photos.map((photo, index) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="aspect-square rounded-lg overflow-hidden card-hover"
              >
                <div className="w-full h-full gradient-gold-pink" />
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* アクセス */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-white mb-6">アクセス</h2>
        <div className="bg-gray-dark rounded-lg p-6">
          <div className="aspect-video rounded-lg bg-gray-medium flex items-center justify-center mb-4">
            <FaMapMarkerAlt className="text-6xl text-gray-600" />
          </div>
          <div className="space-y-3">
            <div>
              <div className="text-sm text-gray-500 mb-1">住所</div>
              <div className="text-white">{restaurant.address}</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">電話番号</div>
              <div className="text-white">{restaurant.phone}</div>
            </div>
            <div>
              <div className="text-sm text-gray-500 mb-1">営業時間</div>
              <div className="text-white">{restaurant.hours}</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
