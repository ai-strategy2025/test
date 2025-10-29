'use client';

import { useMusicPlayer } from '@/context/MusicPlayerContext';
import { FaPlay, FaPause, FaStepBackward, FaStepForward, FaVolumeUp, FaRandom } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';

export default function MusicPlayer() {
  const {
    currentSong,
    isPlaying,
    volume,
    currentTime,
    duration,
    autoplay,
    togglePlay,
    setVolume,
    seekTo,
    playNext,
    playPrevious,
    toggleAutoplay,
  } = useMusicPlayer();

  const [showVolume, setShowVolume] = useState(false);

  if (!currentSong) return null;

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    seekTo(newTime);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        exit={{ y: 100 }}
        className="fixed bottom-0 left-0 right-0 z-50 bg-gray-dark border-t border-gray-medium backdrop-blur-md"
      >
        {/* プログレスバー */}
        <div className="relative h-1 bg-gray-medium group cursor-pointer">
          <div
            className="absolute h-full gradient-pink transition-all"
            style={{ width: `${(currentTime / duration) * 100}%` }}
          />
          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={handleSeek}
            className="absolute inset-0 w-full opacity-0 cursor-pointer"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            {/* 楽曲情報 */}
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className="w-14 h-14 rounded-lg gradient-gold-pink flex-shrink-0 relative overflow-hidden">
                {/* 波形アニメーション */}
                {isPlaying && (
                  <div className="absolute inset-0 flex items-center justify-center gap-1 px-3">
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={i}
                        className="w-1 bg-white/80 rounded-full wave-bar"
                        style={{
                          height: '80%',
                          animationDelay: `${i * 0.1}s`,
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <Link href={`/songs/${currentSong.id}`}>
                  <h4 className="text-white font-semibold truncate hover:text-gold transition-colors">
                    {currentSong.title}
                  </h4>
                </Link>
                <p className="text-gray-400 text-sm truncate">
                  {currentSong.description}
                </p>
              </div>
            </div>

            {/* コントロール */}
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-4">
                <button
                  onClick={playPrevious}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <FaStepBackward className="text-lg" />
                </button>

                <button
                  onClick={togglePlay}
                  className="w-10 h-10 rounded-full gradient-pink flex items-center justify-center hover:scale-110 transition-transform"
                >
                  {isPlaying ? (
                    <FaPause className="text-white text-lg" />
                  ) : (
                    <FaPlay className="text-white text-lg ml-1" />
                  )}
                </button>

                <button
                  onClick={playNext}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <FaStepForward className="text-lg" />
                </button>
              </div>

              {/* タイム表示 */}
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <span>{formatTime(currentTime)}</span>
                <span>/</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* 追加コントロール */}
            <div className="flex items-center gap-4 flex-1 justify-end">
              <button
                onClick={toggleAutoplay}
                className={`transition-colors ${
                  autoplay ? 'text-gold' : 'text-gray-400 hover:text-white'
                }`}
                title={autoplay ? '自動再生ON' : '自動再生OFF'}
              >
                <FaRandom className="text-lg" />
              </button>

              <div
                className="relative"
                onMouseEnter={() => setShowVolume(true)}
                onMouseLeave={() => setShowVolume(false)}
              >
                <button className="text-gray-400 hover:text-white transition-colors">
                  <FaVolumeUp className="text-lg" />
                </button>
                {showVolume && (
                  <div className="absolute bottom-full right-0 mb-2 bg-gray-dark rounded-lg p-3 shadow-xl">
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={volume}
                      onChange={handleVolumeChange}
                      className="w-24 h-1 accent-gold"
                      style={{ writingMode: 'vertical-lr' }}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
