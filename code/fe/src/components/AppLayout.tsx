'use client';

import React, { ReactNode, useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { Volume2, VolumeX, Music, Music2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AppLayoutProps {
  children: ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const { isMuted, bgMusicEnabled, toggleMute, toggleBgMusic } = useAppStore();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 font-outfit text-white selection:bg-white/30">
      {/* Global Controls Overlay */}
      <div className="fixed top-6 right-6 flex gap-4 z-50">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleBgMusic}
          className="p-3 bg-white/20 backdrop-blur-md rounded-full border border-white/30 hover:bg-white/30 transition-colors shadow-lg"
          title={bgMusicEnabled ? "Disable Music" : "Enable Music"}
        >
          {bgMusicEnabled ? <Music className="w-6 h-6" /> : <Music2 className="w-6 h-6 opacity-50" />}
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleMute}
          className="p-3 bg-white/20 backdrop-blur-md rounded-full border border-white/30 hover:bg-white/30 transition-colors shadow-lg"
          title={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
        </motion.button>
      </div>

      {/* Main Content Area */}
      <main className="relative flex flex-col items-center justify-center min-h-screen p-4 md:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key="page-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-6xl mx-auto"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Background Micro-animations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[10%] left-[5%] w-64 h-64 bg-yellow-300/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-[10%] right-[5%] w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>
    </div>
  );
}
