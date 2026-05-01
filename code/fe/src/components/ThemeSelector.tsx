'use client';

import React from 'react';
import { useGameStore, GameType } from '@/store/useGameStore';
import { motion } from 'framer-motion';
import { MousePointer2, Layers, ChartBar } from 'lucide-react';
import { useSound } from '@/lib/hooks/useSound';
import Link from 'next/link';

const THEMES = [
  { id: 'con-vat', title: 'Con vật', icon: '🐱', color: 'bg-orange-400' },
  { id: 'gia-dinh', title: 'Gia đình', icon: '👨‍👩‍👧‍👦', color: 'bg-blue-400' },
  { id: 'trai-cay', title: 'Trái cây', icon: '🍎', color: 'bg-red-400' },
  { id: 'ngon-ngu', title: 'Ngôn ngữ', icon: '🅰️', color: 'bg-green-400' },
];

const GAME_TYPES = [
  { id: 'memory_match' as GameType, title: 'Lật thẻ', description: 'Rèn luyện trí nhớ', icon: <Layers className="w-8 h-8" /> },
  { id: 'matching_game' as GameType, title: 'Nối hình', description: 'Ghép hình với chữ', icon: <MousePointer2 className="w-8 h-8" /> },
];

export default function ThemeSelector() {
  const { 
    userName, 
    selectedThemeId, 
    setSelectedThemeId, 
    selectedGameType, 
    setSelectedGameType,
    startGame 
  } = useGameStore();
  const { playSound } = useSound();

  const handleStart = () => {
    if (selectedThemeId && selectedGameType) {
      playSound('click');
      startGame();
    }
  };

  return (
    <div className="flex flex-col space-y-12 max-w-5xl mx-auto">
      <div className="text-center space-y-2">
        <h2 className="text-4xl md:text-5xl font-black">
          Chào mừng bé <span className="text-yellow-300">{userName}</span>!
        </h2>
        <p className="text-xl opacity-80">Hôm nay bé muốn chơi gì nào?</p>
        <Link href="/dashboard" className="inline-block mt-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 text-sm font-bold opacity-70 hover:opacity-100 transition-all"
          >
            <ChartBar className="w-4 h-4 text-yellow-300" /> Xem nhật ký học tập
          </motion.button>
        </Link>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Theme Selection */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold flex items-center gap-2">
            1. Chọn chủ đề
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {THEMES.map((theme) => (
              <motion.button
                key={theme.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  playSound('click');
                  setSelectedThemeId(theme.id);
                }}
                className={`p-6 rounded-3xl border-4 transition-all flex flex-col items-center gap-2 ${
                  selectedThemeId === theme.id 
                  ? 'border-yellow-300 bg-white/20 shadow-2xl' 
                  : 'border-transparent bg-white/10 hover:bg-white/15'
                }`}
              >
                <span className="text-5xl">{theme.icon}</span>
                <span className="text-xl font-black">{theme.title}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Game Type Selection */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold flex items-center gap-2">
            2. Chọn trò chơi
          </h3>
          <div className="flex flex-col gap-4">
            {GAME_TYPES.map((type) => (
              <motion.button
                key={type.id}
                whileHover={{ x: 10 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  playSound('click');
                  setSelectedGameType(type.id);
                }}
                className={`p-6 rounded-3xl border-4 transition-all flex items-center gap-6 text-left ${
                  selectedGameType === type.id 
                  ? 'border-yellow-300 bg-white/20 shadow-2xl' 
                  : 'border-transparent bg-white/10 hover:bg-white/15'
                }`}
              >
                <div className={`p-4 rounded-2xl ${selectedGameType === type.id ? 'bg-yellow-300 text-purple-900' : 'bg-white/10 text-white'}`}>
                  {type.icon}
                </div>
                <div>
                  <div className="text-2xl font-black">{type.title}</div>
                  <div className="text-white/60">{type.description}</div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      <motion.button
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleStart}
        disabled={!selectedThemeId || !selectedGameType}
        className={`w-full max-w-md mx-auto py-5 rounded-2xl text-2xl font-black shadow-xl transition-all ${
          selectedThemeId && selectedGameType 
          ? 'bg-yellow-400 text-purple-900 hover:bg-yellow-300 shadow-yellow-400/20' 
          : 'bg-white/10 text-white/30 cursor-not-allowed'
        }`}
      >
        Chơi ngay thôi!
      </motion.button>
    </div>
  );
}
