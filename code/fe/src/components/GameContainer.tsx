'use client';

import React, { ReactNode } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { motion } from 'framer-motion';
import { ArrowLeft, Timer, Trophy } from 'lucide-react';
import { useSound } from '@/lib/hooks/useSound';

interface GameContainerProps {
  children: ReactNode;
}

export default function GameContainer({ children }: GameContainerProps) {
  const { score, duration, resetGame, selectedThemeId, selectedGameType } = useGameStore();
  const { playSound } = useSound();

  return (
    <div className="w-full flex flex-col space-y-8 h-full min-h-[80vh]">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-6 p-6 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 shadow-xl">
        <motion.button
          whileHover={{ x: -5 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => {
            playSound('click');
            resetGame();
          }}
          className="flex items-center gap-2 px-3 py-2 sm:px-4 bg-white/10 rounded-xl hover:bg-white/20 transition-colors font-bold"
        >
          <ArrowLeft className="w-5 h-5" /> <span className="hidden sm:inline">Quay lại</span>
        </motion.button>

        <div className="flex items-center gap-4 sm:gap-8">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="p-2 bg-yellow-400 text-purple-900 rounded-lg">
              <Trophy className="w-5 h-5" />
            </div>
            <div className="text-lg sm:text-xl font-black">{score}</div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="p-2 bg-blue-400 text-white rounded-lg">
              <Timer className="w-5 h-5" />
            </div>
            <div className="text-lg sm:text-xl font-black">{duration}s</div>
          </div>
        </div>

        <div className="hidden md:block">
          <span className="px-4 py-2 bg-white/20 rounded-xl font-bold uppercase tracking-wider text-sm">
            {selectedGameType?.replace('_', ' ')} • {selectedThemeId}
          </span>
        </div>
      </div>

      {/* Game Content Area */}
      <div className="flex-1 relative bg-white/5 rounded-[3rem] border border-white/10 p-8 min-h-[500px] flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}
