'use client';

import { Song } from '@/types';
import { useMusicPlayer } from '@/context/MusicPlayerContext';
import { FaPlay, FaPause } from 'react-icons/fa';
import { motion } from 'framer-motion';

interface SongCardProps {
  song: Song;
  rank?: number;
}

export default function SongCard({ song, rank }: SongCardProps) {
  const { currentSong, isPlaying, playSong, togglePlay } = useMusicPlayer();
  const isCurrentSong = currentSong?.id === song.id;

  const handlePlayClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isCurrentSong) {
      togglePlay();
    } else {
      playSong(song);
    }
  };

  const formatPlayCount = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="card-hover bg-gray-dark rounded-lg overflow-hidden cursor-pointer group relative"
    >
      {rank && (
        <div className="absolute top-2 left-2 z-10 w-8 h-8 bg-black/80 rounded-full flex items-center justify-center">
          <span className="text-gradient font-bold text-sm">{rank}</span>
        </div>
      )}

      <div className="relative aspect-square overflow-hidden">
        <div className="w-full h-full bg-gradient-gold-pink" />
        {/* プレイボタンオーバーレイ */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={handlePlayClick}
            className="w-16 h-16 rounded-full gradient-pink flex items-center justify-center transform transition-transform hover:scale-110"
          >
            {isCurrentSong && isPlaying ? (
              <FaPause className="text-white text-2xl ml-0" />
            ) : (
              <FaPlay className="text-white text-2xl ml-1" />
            )}
          </button>
        </div>

        {/* 再生中インジケーター */}
        {isCurrentSong && isPlaying && (
          <div className="absolute bottom-2 right-2 flex gap-1">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="w-1 bg-gold rounded-full wave-bar"
                style={{
                  height: '16px',
                  animationDelay: `${i * 0.15}s`,
                }}
              />
            ))}
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-white font-semibold text-lg truncate mb-1">
          {song.title}
        </h3>
        <p className="text-gray-400 text-sm truncate mb-2">
          {song.description || '店舗のテーマソング'}
        </p>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>{Math.floor(song.duration / 60)}:{(song.duration % 60).toString().padStart(2, '0')}</span>
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
              <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
            </svg>
            {formatPlayCount(song.playCount)}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
