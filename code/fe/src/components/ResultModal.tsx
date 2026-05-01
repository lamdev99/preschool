'use client';

import React, { useEffect } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, RefreshCcw, Home, Star } from 'lucide-react';
import { useSound } from '@/lib/hooks/useSound';

export default function ResultModal() {
  const { score, duration, resetGame, startGame, gameState } = useGameStore();
  const { playSound } = useSound();

  if (gameState !== 'finished') return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-purple-900/60 backdrop-blur-sm">
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 50 }}
          className="relative w-full max-w-xl bg-white rounded-[3rem] overflow-hidden shadow-2xl"
        >
          {/* Header Decoration */}
          <div className="h-48 bg-gradient-to-br from-yellow-300 to-orange-400 flex items-center justify-center relative overflow-hidden">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute -top-12 -left-12 w-48 h-48 bg-white/20 rounded-full blur-2xl"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-12 -right-12 w-64 h-64 bg-white/20 rounded-full blur-2xl"
            />
            
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="z-10"
            >
              <Trophy className="w-24 h-24 text-purple-900 drop-shadow-lg" />
            </motion.div>
          </div>

          {/* Content */}
          <div className="p-10 text-center space-y-8">
            <div className="space-y-2">
              <h2 className="text-4xl font-black text-purple-900">Tuyệt vời quá!</h2>
              <p className="text-xl text-gray-500 font-bold">Bé đã hoàn thành thử thách rồi!</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-purple-50 rounded-3xl border-2 border-purple-100">
                <div className="text-purple-400 font-bold uppercase text-xs tracking-widest mb-1">Điểm số</div>
                <div className="text-4xl font-black text-purple-900 flex items-center justify-center gap-2">
                  {score} <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                </div>
              </div>
              <div className="p-6 bg-blue-50 rounded-3xl border-2 border-blue-100">
                <div className="text-blue-400 font-bold uppercase text-xs tracking-widest mb-1">Thời gian</div>
                <div className="text-4xl font-black text-blue-900">{duration}s</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  playSound('click');
                  startGame();
                }}
                className="flex-1 py-4 sm:py-5 bg-purple-600 text-white rounded-2xl text-lg sm:text-xl font-black shadow-lg shadow-purple-200 flex items-center justify-center gap-3 hover:bg-purple-700 transition-colors"
              >
                <RefreshCcw className="w-6 h-6" /> Chơi lại
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  playSound('click');
                  resetGame();
                }}
                className="flex-1 py-4 sm:py-5 bg-gray-100 text-gray-600 rounded-2xl text-lg sm:text-xl font-black flex items-center justify-center gap-3 hover:bg-gray-200 transition-colors"
              >
                <Home className="w-6 h-6" /> Về trang chủ
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
