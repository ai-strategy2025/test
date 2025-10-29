'use client';

import { motion } from 'framer-motion';
import SongCard from '@/components/SongCard';
import { mockSongs } from '@/lib/data';
import { useMusicPlayer } from '@/context/MusicPlayerContext';
import { useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const { setPlaylist } = useMusicPlayer();

  useEffect(() => {
    // ページ読み込み時にプレイリストを設定
    setPlaylist(mockSongs);
  }, [setPlaylist]);

  // 人気の楽曲（再生数順）
  const popularSongs = [...mockSongs].sort((a, b) => b.playCount - a.playCount).slice(0, 6);

  // 新着楽曲
  const newSongs = [...mockSongs].sort((a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  ).slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* ヒーローセクション */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 rounded-2xl gradient-gold-pink p-8 md:p-12 relative overflow-hidden"
      >
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            音楽で楽しむ
            <br />
            グルメ体験
          </h1>
          <p className="text-white/90 text-lg md:text-xl mb-6 max-w-2xl">
            お気に入りの店舗のテーマソングを聴きながら、
            <br />
            新しいグルメの世界を発見しよう
          </p>
          <Link
            href="/ranking"
            className="inline-block bg-black text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-900 transition-colors"
          >
            ランキングを見る
          </Link>
        </div>

        {/* 装飾的な波形 */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 flex gap-2 opacity-20">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="w-2 bg-white rounded-full wave-bar"
              style={{
                height: '120px',
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* 人気の楽曲 */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-gradient">
            人気の楽曲
          </h2>
          <Link
            href="/ranking"
            className="text-gold hover:text-gold-dark transition-colors font-semibold"
          >
            もっと見る →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {popularSongs.map((song, index) => (
            <SongCard key={song.id} song={song} rank={index + 1} />
          ))}
        </div>
      </section>

      {/* 新着楽曲 */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white">
            新着楽曲
          </h2>
          <Link
            href="/ranking"
            className="text-gold hover:text-gold-dark transition-colors font-semibold"
          >
            すべて見る →
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {newSongs.map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      </section>

      {/* 特集セクション */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-white mb-6">
          おすすめの店舗
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02 }}
              className="card-hover bg-gray-dark rounded-xl overflow-hidden cursor-pointer"
            >
              <div className="h-48 gradient-pink" />
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">
                  店舗名 {i}
                </h3>
                <p className="text-gray-400 mb-4">
                  音楽と料理が融合した革新的なレストラン
                </p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gold">楽曲 3曲</span>
                  <span className="text-gray-500">東京</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
