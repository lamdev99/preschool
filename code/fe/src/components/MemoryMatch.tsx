import React, { useState, useEffect } from 'react';
import { useGameStore } from '@/store/useGameStore';
import Card from './Card';
import { motion, AnimatePresence } from 'framer-motion';
import { useSound } from '@/lib/hooks/useSound';
import { fetchItems } from '@/lib/api';
import { Loader2 } from 'lucide-react';

interface GameItem {
  id: string;
  uniqueId: string;
  name: string;
  imageUrl: string;
}

export default function MemoryMatch() {
  const { selectedThemeId, finishGame, incrementScore, score } = useGameStore();
  const [cards, setCards] = useState<GameItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [isLocked, setIsLocked] = useState(false);
  const { playSound } = useSound();

  useEffect(() => {
    async function loadItems() {
      if (!selectedThemeId) return;
      try {
        setLoading(true);
        const data = await fetchItems(selectedThemeId);
        
        // Map API data to our GameItem structure and shuffle
        const mappedItems = data.map((item: any) => ({
          id: item.id,
          name: item.name_vn,
          imageUrl: item.image_url
        }));

        const doubled = [...mappedItems, ...mappedItems].map((item, index) => ({
          ...item,
          uniqueId: `${item.id}-${index}`,
        }));

        setCards(doubled.sort(() => Math.random() - 0.5));
      } catch (error) {
        console.error('Failed to load items:', error);
      } finally {
        setLoading(false);
      }
    }

    loadItems();
  }, [selectedThemeId]);

  const handleCardClick = (index: number) => {
    if (isLocked || flippedCards.includes(index) || matchedIds.includes(cards[index].id)) return;
    
    playSound('click');

    const newFlipped = [...flippedCards, index];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setIsLocked(true);
      const [firstIndex, secondIndex] = newFlipped;
      
      if (cards[firstIndex].id === cards[secondIndex].id) {
        playSound('correct');
        setMatchedIds([...matchedIds, cards[firstIndex].id]);
        setFlippedCards([]);
        setIsLocked(false);
        incrementScore(1);
        
        if (matchedIds.length + 1 === cards.length / 2) {
          playSound('win');
          setTimeout(() => finishGame(score + 1), 1000);
        }
      } else {
        playSound('wrong');
        setTimeout(() => {
          setFlippedCards([]);
          setIsLocked(false);
        }, 1000);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-12">
        <Loader2 className="w-12 h-12 text-yellow-400 animate-spin mb-4" />
        <p className="text-xl font-bold opacity-70 text-white">Đang chuẩn bị thẻ bài...</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="grid grid-cols-3 md:grid-cols-4 gap-4 w-full max-w-4xl"
      >
        {cards.map((card, index) => (
          <Card
            key={card.uniqueId}
            id={card.id}
            name={card.name}
            imageUrl={card.imageUrl}
            isFlipped={flippedCards.includes(index)}
            isMatched={matchedIds.includes(card.id)}
            onClick={() => handleCardClick(index)}
          />
        ))}
      </motion.div>
    </div>
  );
}
