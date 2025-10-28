'use client';

import { motion } from 'framer-motion';
import { mockSongs } from '@/lib/data';
import { useMusicPlayer } from '@/context/MusicPlayerContext';
import { useEffect } from 'react';
import { FaPlay, FaPause, FaTrophy, FaArrowUp, FaArrowDown, FaMinus } from 'react-icons/fa';

export default function RankingPage() {
  const { currentSong, isPlaying, playSong, togglePlay, setPlaylist } = useMusicPlayer();

  useEffect(() => {
    setPlaylist(rankedSongs);
  }, [setPlaylist]);

  // ランキング順にソート
  const rankedSongs = [...mockSongs].sort((a, b) => b.playCount - a.playCount);

  const handlePlayClick = (song: typeof mockSongs[0]) => {
    if (currentSong?.id === song.id) {
      togglePlay();
    } else {
      playSong(song);
    }
  };

  const formatPlayCount = (count: number) => {
    return count.toLocaleString('ja-JP');
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <FaTrophy className="text-gold text-2xl" />;
    if (rank === 2) return <FaTrophy className="text-gray-400 text-2xl" />;
    if (rank === 3) return <FaTrophy className="text-orange-400 text-2xl" />;
    return <span className="text-gray-400 text-2xl font-bold">{rank}</span>;
  };

  const getChangeIcon = (rank: number) => {
    // モックデータなのでランダムに変動を生成
    const change = Math.floor(Math.random() * 5) - 2;
    if (change > 0) return <FaArrowUp className="text-green-500" />;
    if (change < 0) return <FaArrowDown className="text-red-500" />;
    return <FaMinus className="text-gray-500" />;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* ヘッダー */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
          楽曲ランキング
        </h1>
        <p className="text-gray-400 text-lg">
          再生数に基づいた人気ランキング
        </p>
      </motion.div>

      {/* トップ3 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-12 grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {rankedSongs.slice(0, 3).map((song, index) => (
          <div
            key={song.id}
            className={`card-hover bg-gray-dark rounded-xl overflow-hidden ${
              index === 0 ? 'md:col-span-3 md:flex' : ''
            }`}
          >
            <div
              className={`gradient-gold-pink ${
                index === 0 ? 'md:w-1/3 h-64' : 'h-48'
              } relative`}
            >
              <div className="absolute top-4 left-4 w-12 h-12 bg-black/80 rounded-full flex items-center justify-center">
                {getRankIcon(index + 1)}
              </div>
              {currentSong?.id === song.id && isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center gap-2">
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      className="w-2 bg-white rounded-full wave-bar"
                      style={{
                        height: '100px',
                        animationDelay: `${i * 0.1}s`,
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
            <div className={`p-6 ${index === 0 ? 'md:flex-1 flex flex-col justify-center' : ''}`}>
              <h3 className={`font-bold text-white mb-2 ${index === 0 ? 'text-3xl' : 'text-xl'}`}>
                {song.title}
              </h3>
              <p className="text-gray-400 mb-4">
                {song.description}
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-500 mb-1">再生数</div>
                  <div className="text-gold font-bold text-2xl">
                    {formatPlayCount(song.playCount)}
                  </div>
                </div>
                <button
                  onClick={() => handlePlayClick(song)}
                  className="w-14 h-14 rounded-full gradient-pink flex items-center justify-center hover:scale-110 transition-transform"
                >
                  {currentSong?.id === song.id && isPlaying ? (
                    <FaPause className="text-white text-xl" />
                  ) : (
                    <FaPlay className="text-white text-xl ml-1" />
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </motion.div>

      {/* 4位以降 */}
      <div className="bg-gray-dark rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-medium">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">順位</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">変動</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">楽曲</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">説明</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-400">再生数</th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-gray-400"></th>
              </tr>
            </thead>
            <tbody>
              {rankedSongs.slice(3).map((song, index) => {
                const rank = index + 4;
                const isCurrentSong = currentSong?.id === song.id;
                return (
                  <motion.tr
                    key={song.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`border-t border-gray-medium hover:bg-gray-medium transition-colors ${
                      isCurrentSong ? 'bg-gray-medium' : ''
                    }`}
                  >
                    <td className="px-6 py-4">
                      <span className="text-gray-400 text-lg font-bold">{rank}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center w-8">
                        {getChangeIcon(rank)}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded gradient-gold-pink flex-shrink-0 relative overflow-hidden">
                          {isCurrentSong && isPlaying && (
                            <div className="absolute inset-0 flex items-center justify-center gap-0.5 px-2">
                              {[...Array(4)].map((_, i) => (
                                <div
                                  key={i}
                                  className="w-1 bg-white rounded-full wave-bar"
                                  style={{
                                    height: '70%',
                                    animationDelay: `${i * 0.15}s`,
                                  }}
                                />
                              ))}
                            </div>
                          )}
                        </div>
                        <span className="text-white font-semibold">{song.title}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-400 text-sm">{song.description}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-gold font-semibold">
                        {formatPlayCount(song.playCount)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handlePlayClick(song)}
                        className="w-10 h-10 rounded-full gradient-pink flex items-center justify-center hover:scale-110 transition-transform"
                      >
                        {isCurrentSong && isPlaying ? (
                          <FaPause className="text-white text-sm" />
                        ) : (
                          <FaPlay className="text-white text-sm ml-0.5" />
                        )}
                      </button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
