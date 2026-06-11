import { useCallback } from 'react';
import confetti from 'canvas-confetti';

export function useConfetti() {
  const fire = useCallback((options?: confetti.Options) => {
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.5 },
      colors: ['#FFD764', '#FF6B9D', '#81C784', '#64B5F6', '#F48FB1'],
      ...options,
    });
  }, []);

  const fireSides = useCallback(() => {
    const left = () =>
      confetti({
        particleCount: 60,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#FFD764', '#FF6B9D', '#81C784'],
      });
    const right = () =>
      confetti({
        particleCount: 60,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#FFD764', '#FF6B9D', '#81C784'],
      });
    left();
    right();
    setTimeout(() => { left(); right(); }, 400);
    setTimeout(() => { left(); right(); }, 800);
  }, []);

  return { fire, fireSides };
}
