'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { VolumeX, Volume2 } from 'lucide-react';

export default function ZamalekSongButton() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const audioRef = useRef(null);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div
      className="fixed bottom-6 left-24 z-[95]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <audio ref={audioRef} src="/zamaleksong.mp3" preload="none" loop />

      <motion.button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? 'إيقاف نشيد الزمالك' : 'تشغيل نشيد الزمالك'}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className={`relative w-12 h-12 flex items-center justify-center rounded-full shadow-xl transition-all duration-300 cursor-pointer ${
          isPlaying
            ? 'bg-primary text-primary-foreground'
            : 'bg-card text-foreground border border-border'
        }`}
      >
        <AnimatePresence mode="wait">
          {isPlaying ? (
            <motion.div
              key="playing"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              <Volume2 size={20} />
            </motion.div>
          ) : (
            <motion.div
              key="paused"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              <VolumeX size={20} className="text-muted-foreground" />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              className="absolute right-full mr-3 px-3 py-1.5 rounded-xl bg-popover border border-border text-foreground text-[11px] font-black whitespace-nowrap pointer-events-none shadow-lg"
            >
              {isPlaying ? 'إيقاف النشيد' : 'نشيد الزمالك'}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
