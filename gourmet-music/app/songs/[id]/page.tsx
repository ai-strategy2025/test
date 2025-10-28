'use client';

import { motion } from 'framer-motion';
import { mockSongs, mockRestaurants } from '@/lib/data';
import { useMusicPlayer } from '@/context/MusicPlayerContext';
import { useEffect } from 'react';
import { FaPlay, FaPause, FaMusic, FaUtensils } from 'react-icons/fa';
import Link from 'next/link';
import { use } from 'react';

export default function SongDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { currentSong, isPlaying, playSong, togglePlay } = useMusicPlayer();

  const song = mockSongs.find(s => s.id === id);
  const restaurant = song ? mockRestaurants.find(r => r.id === song.restaurantId) : null;

  const isCurrentSong = currentSong?.id === id;

  const handlePlayClick = () => {
    if (song) {
      if (isCurrentSong) {
        togglePlay();
      } else {
        playSong(song);
      }
    }
  };

  if (!song) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center text-gray-400">楽曲が見つかりません</div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* ヘッダーセクション */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* カバー画像 */}
          <div className="relative">
            <div className="aspect-square rounded-2xl gradient-gold-pink relative overflow-hidden shadow-2xl">
              {/* 波形アニメーション */}
              {isCurrentSong && isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center gap-2 px-8">
                  {[...Array(16)].map((_, i) => (
                    <div
                      key={i}
                      className="w-2 bg-white/80 rounded-full wave-bar"
                      style={{
                        height: '80%',
                        animationDelay: `${i * 0.08}s`,
                      }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* 再生ボタン */}
            <button
              onClick={handlePlayClick}
              className="absolute bottom-6 right-6 w-16 h-16 rounded-full gradient-pink flex items-center justify-center hover:scale-110 transition-transform shadow-xl"
            >
              {isCurrentSong && isPlaying ? (
                <FaPause className="text-white text-2xl" />
              ) : (
                <FaPlay className="text-white text-2xl ml-1" />
              )}
            </button>
          </div>

          {/* 楽曲情報 */}
          <div className="flex flex-col justify-center">
            <div className="mb-4">
              <span className="text-gray-500 text-sm uppercase tracking-wide">Song</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
              {song.title}
            </h1>
            <p className="text-gray-400 text-lg mb-6">
              {song.description}
            </p>

            {restaurant && (
              <Link
                href={`/restaurants/${restaurant.id}`}
                className="inline-flex items-center gap-2 text-gold hover:text-gold-dark transition-colors mb-6"
              >
                <FaUtensils />
                <span className="font-semibold">{restaurant.name}</span>
              </Link>
            )}

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-dark rounded-lg p-4">
                <div className="text-sm text-gray-500 mb-1">再生数</div>
                <div className="text-2xl font-bold text-gold">
                  {song.playCount.toLocaleString('ja-JP')}
                </div>
              </div>
              <div className="bg-gray-dark rounded-lg p-4">
                <div className="text-sm text-gray-500 mb-1">再生時間</div>
                <div className="text-2xl font-bold text-white">
                  {Math.floor(song.duration / 60)}:{(song.duration % 60).toString().padStart(2, '0')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 歌詞セクション */}
      {song.lyrics && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <div className="bg-gray-dark rounded-2xl p-8">
            <div className="flex items-center gap-2 mb-6">
              <FaMusic className="text-gold text-2xl" />
              <h2 className="text-3xl font-bold text-white">歌詞</h2>
            </div>
            <div className="max-w-2xl">
              <pre className="text-gray-300 text-lg leading-relaxed font-sans whitespace-pre-wrap">
                {song.lyrics}
              </pre>
            </div>
          </div>
        </motion.section>
      )}

      {/* 関連楽曲 */}
      {restaurant && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-3xl font-bold text-white mb-6">
            {restaurant.name}の他の楽曲
          </h2>
          <div className="space-y-4">
            {mockSongs
              .filter(s => s.restaurantId === song.restaurantId && s.id !== song.id)
              .map((relatedSong, index) => {
                const isRelatedPlaying = currentSong?.id === relatedSong.id && isPlaying;
                return (
                  <motion.div
                    key={relatedSong.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link href={`/songs/${relatedSong.id}`}>
                      <div className="bg-gray-dark rounded-lg p-4 flex items-center gap-4 hover:bg-gray-medium transition-colors">
                        <div className="w-16 h-16 rounded gradient-pink flex-shrink-0 relative overflow-hidden">
                          {isRelatedPlaying && (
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
                          <h3 className="text-white font-semibold mb-1">{relatedSong.title}</h3>
                          <p className="text-gray-400 text-sm">{relatedSong.description}</p>
                        </div>

                        <div className="text-gold font-semibold">
                          {Math.floor(relatedSong.duration / 60)}:{(relatedSong.duration % 60).toString().padStart(2, '0')}
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
          </div>
        </motion.section>
      )}
    </div>
  );
}
