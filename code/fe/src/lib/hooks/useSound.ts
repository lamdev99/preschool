'use client';

export const useSound = () => {
  const playSound = (soundName: 'click' | 'correct' | 'wrong' | 'win') => {
    try {
      const audio = new Audio(`/assets/audio/${soundName}.mp3`);
      audio.play().catch(err => console.log('Audio play blocked or failed:', err));
    } catch (error) {
      console.error('Error playing sound:', error);
    }
  };

  return { playSound };
};
