import React, { useState, useEffect } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useSound } from '@/lib/hooks/useSound';
import { fetchItems } from '@/lib/api';

interface GameItem {
  id: string;
  name: string;
  imageUrl: string;
}

export default function MatchingGame() {
  const { selectedThemeId, finishGame, incrementScore, score } = useGameStore();
  const { playSound } = useSound();
  
  const [imageItems, setImageItems] = useState<GameItem[]>([]);
  const [textItems, setTextItems] = useState<GameItem[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [selectedImageId, setSelectedImageId] = useState<string | null>(null);
  const [selectedTextId, setSelectedTextId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [isLocked, setIsLocked] = useState(false);

  useEffect(() => {
    async function loadItems() {
      if (!selectedThemeId) return;
      try {
        setLoading(true);
        const data = await fetchItems(selectedThemeId);
        
        const mappedItems = data.map((item: any) => ({
          id: item.id,
          name: item.name_vn,
          imageUrl: item.image_url
        }));

        setImageItems([...mappedItems].sort(() => Math.random() - 0.5));
        setTextItems([...mappedItems].sort(() => Math.random() - 0.5));
      } catch (error) {
        console.error('Failed to load items:', error);
      } finally {
        setLoading(false);
      }
    }

    loadItems();
  }, [selectedThemeId]);

  const handleImageClick = (id: string) => {
    if (isLocked || matchedIds.includes(id)) return;
    playSound('click');
    setSelectedImageId(id === selectedImageId ? null : id);
    checkMatch(id, selectedTextId);
  };

  const handleTextClick = (id: string) => {
    if (isLocked || matchedIds.includes(id)) return;
    playSound('click');
    setSelectedTextId(id === selectedTextId ? null : id);
    checkMatch(selectedImageId, id);
  };

  const checkMatch = (imgId: string | null, txtId: string | null) => {
    if (imgId && txtId) {
      setIsLocked(true);
      if (imgId === txtId) {
        // Success!
        playSound('correct');
        const newMatched = [...matchedIds, imgId];
        setMatchedIds(newMatched);
        setSelectedImageId(null);
        setSelectedTextId(null);
        incrementScore(1);
        setIsLocked(false);

        if (newMatched.length === imageItems.length) {
          playSound('win');
          setTimeout(() => finishGame(score + 1), 1000);
        }
      } else {
        // Mismatch - reset selection after a short delay
        playSound('wrong');
        setTimeout(() => {
          setSelectedImageId(null);
          setSelectedTextId(null);
          setIsLocked(false);
        }, 800);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-12">
        <Loader2 className="w-12 h-12 text-blue-400 animate-spin mb-4" />
        <p className="text-xl font-bold opacity-70 text-white">Đang chuẩn bị trò chơi...</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl grid grid-cols-2 gap-12 items-center p-4">
      {/* Images Column */}
      <div className="flex flex-col gap-4">
        <h3 className="text-xl font-bold text-center mb-4 opacity-50 uppercase tracking-widest">Hình ảnh</h3>
        {imageItems.map((item) => (
          <motion.button
            key={`img-${item.id}`}
            whileHover={{ scale: matchedIds.includes(item.id) ? 1 : 1.05 }}
            whileTap={{ scale: matchedIds.includes(item.id) ? 1 : 0.95 }}
            onClick={() => handleImageClick(item.id)}
            className={`relative h-24 rounded-2xl border-4 transition-all flex items-center justify-center shadow-lg ${
              matchedIds.includes(item.id)
                ? 'bg-green-500/20 border-green-500/50 grayscale opacity-50 cursor-default'
                : selectedImageId === item.id
                ? 'bg-yellow-300 border-yellow-400 scale-105 shadow-yellow-400/20'
                : 'bg-white/10 border-white/20 hover:bg-white/20'
            }`}
          >
            <img src={item.imageUrl} alt={item.name} className="h-16 w-16 object-contain" />
            {matchedIds.includes(item.id) && (
              <CheckCircle2 className="absolute top-2 right-2 w-6 h-6 text-green-500" />
            )}
          </motion.button>
        ))}
      </div>

      {/* Text Column */}
      <div className="flex flex-col gap-4">
        <h3 className="text-xl font-bold text-center mb-4 opacity-50 uppercase tracking-widest">Chữ cái</h3>
        {textItems.map((item) => (
          <motion.button
            key={`txt-${item.id}`}
            whileHover={{ scale: matchedIds.includes(item.id) ? 1 : 1.05 }}
            whileTap={{ scale: matchedIds.includes(item.id) ? 1 : 0.95 }}
            onClick={() => handleTextClick(item.id)}
            className={`relative h-24 rounded-2xl border-4 transition-all flex items-center justify-center text-2xl font-black shadow-lg ${
              matchedIds.includes(item.id)
                ? 'bg-green-500/20 border-green-500/50 grayscale opacity-50 cursor-default text-green-200'
                : selectedTextId === item.id
                ? 'bg-blue-400 border-blue-500 scale-105 shadow-blue-400/20 text-white'
                : 'bg-white/10 border-white/20 hover:bg-white/20 text-white'
            }`}
          >
            {item.name}
            {matchedIds.includes(item.id) && (
              <CheckCircle2 className="absolute top-2 right-2 w-6 h-6 text-green-500" />
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
