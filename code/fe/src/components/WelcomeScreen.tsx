'use client';

import React, { useState } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useSound } from '@/lib/hooks/useSound';

export default function WelcomeScreen() {
  const { setUserName, startGame } = useGameStore();
  const [name, setName] = useState('');
  const { playSound } = useSound();

  const handleStart = () => {
    if (name.trim()) {
      playSound('click');
      setUserName(name.trim());
      // Moving to next state will be handled in the main page component
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-8 text-center">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        <h1 className="text-6xl md:text-8xl font-black tracking-tight drop-shadow-2xl">
          KidLearn <span className="text-yellow-300">VN</span>
        </h1>
        <p className="mt-4 text-xl md:text-2xl font-medium opacity-90">
          Vừa học vừa chơi, bé thêm sáng tạo!
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="w-full max-w-md p-8 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl space-y-6"
      >
        <div className="space-y-2">
          <label htmlFor="kid-name" className="block text-lg font-bold text-left ml-2">
            Chào bé! Tên bé là gì nhỉ?
          </label>
          <input
            id="kid-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nhập tên của bé..."
            className="w-full px-6 py-4 bg-white/20 border-2 border-white/30 rounded-2xl text-xl font-bold placeholder:text-white/50 focus:outline-none focus:border-yellow-300 transition-all text-white"
            autoFocus
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleStart}
          disabled={!name.trim()}
          className={`w-full py-5 rounded-2xl text-2xl font-black shadow-xl flex items-center justify-center gap-3 transition-all ${
            name.trim() 
            ? 'bg-yellow-400 text-purple-900 hover:bg-yellow-300 shadow-yellow-400/20' 
            : 'bg-white/10 text-white/30 cursor-not-allowed'
          }`}
        >
          Bắt đầu thôi! <Sparkles className="w-8 h-8" />
        </motion.button>
      </motion.div>
    </div>
  );
}
