'use client';

import React from 'react';
import { useGameStore } from '@/store/useGameStore';
import WelcomeScreen from '@/components/WelcomeScreen';
import ThemeSelector from '@/components/ThemeSelector';
import GameContainer from '@/components/GameContainer';
import ResultModal from '@/components/ResultModal';
import MemoryMatch from '@/components/MemoryMatch';
import MatchingGame from '@/components/MatchingGame';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  const { userName, gameState, selectedThemeId, selectedGameType } = useGameStore();

  // Determine which screen to show
  const renderScreen = () => {
    if (!userName) {
      return <WelcomeScreen key="welcome" />;
    }

    if (gameState === 'idle') {
      return <ThemeSelector key="selector" />;
    }

    if (gameState === 'playing' || gameState === 'finished') {
      return (
        <GameContainer key="game">
          {selectedGameType === 'memory_match' ? (
            <MemoryMatch />
          ) : (
            <MatchingGame />
          )}
        </GameContainer>
      );
    }

    return null;
  };

  return (
    <div className="w-full min-h-[calc(100vh-100px)] flex flex-col items-center justify-center py-12">
      <AnimatePresence mode="wait">
        <motion.div
          key={userName ? (gameState === 'idle' ? 'selector' : 'game') : 'welcome'}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="w-full flex justify-center"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>

      {/* Persistent Result Modal */}
      <ResultModal />
    </div>
  );
}
