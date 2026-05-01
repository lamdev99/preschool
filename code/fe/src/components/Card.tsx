'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  id: string;
  imageUrl: string;
  name: string;
  isFlipped: boolean;
  isMatched: boolean;
  onClick: () => void;
}

export default function Card({ imageUrl, name, isFlipped, isMatched, onClick }: CardProps) {
  return (
    <motion.div
      whileHover={!isFlipped && !isMatched ? { scale: 1.05 } : {}}
      whileTap={!isFlipped && !isMatched ? { scale: 0.95 } : {}}
      onClick={onClick}
      className="relative w-full aspect-square cursor-pointer perspective-1000"
    >
      <motion.div
        initial={false}
        animate={{ rotateY: isFlipped || isMatched ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
        className="w-full h-full relative preserve-3d"
      >
        {/* Front of card (Hidden when flipped) */}
        <div className="absolute inset-0 backface-hidden bg-gradient-to-br from-purple-400 to-indigo-500 rounded-2xl border-4 border-white/50 shadow-lg flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-white/20 rounded-full flex items-center justify-center">
             <span className="text-white/50 text-2xl font-black">?</span>
          </div>
        </div>

        {/* Back of card (Shows the image) */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-white rounded-2xl border-4 border-yellow-300 shadow-xl flex flex-col items-center justify-center p-2">
          {imageUrl.startsWith('http') || imageUrl.startsWith('/') ? (
            <img 
              src={imageUrl} 
              alt={name} 
              className="w-full h-full object-contain p-2"
            />
          ) : (
            <div className="text-6xl select-none">{imageUrl || name}</div>
          )}
          {isMatched && (
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-3 -right-3 bg-green-500 text-white p-1 rounded-full border-2 border-white"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
