import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAppDispatch } from '../hooks/redux';
import { setPhase } from '../store/surpriseSlice';

const WIFE_NAME = import.meta.env.VITE_WIFE_NAME || 'Madhu';

export default function LoadingScreen() {
  const dispatch = useAppDispatch();
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState('Wrapping gifts with love...');

  const messages = [
    'Wrapping gifts with love...',
    'Lighting birthday candles...',
    'Counting reasons I love you...',
    'Sprinkling magic and confetti...',
    'Almost ready! 🎉',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = p + 20;
        setMessage(messages[Math.floor(next / 20) - 1] || messages[4]);
        return next;
      });
    }, 500);

    const timer = setTimeout(() => {
      dispatch(setPhase(1));
    }, 2800);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-6">
      <motion.div
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 1, repeat: Infinity }}
        className="text-7xl mb-6"
      >
        🎂
      </motion.div>

      <h1 className="font-display text-3xl text-gold mb-2">
        Loading Birthday Surprise...
      </h1>
      <p className="text-white/40 text-sm font-body mb-8">
        Made with ❤️ just for {WIFE_NAME}
      </p>

      <div className="w-56 h-1.5 bg-gold/10 rounded-full overflow-hidden border border-gold/10">
        <motion.div
          className="h-full bg-gradient-to-r from-gold to-rose rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        />
      </div>

      <p className="text-white/30 text-xs font-body mt-4 italic">{message}</p>
    </div>
  );
}
