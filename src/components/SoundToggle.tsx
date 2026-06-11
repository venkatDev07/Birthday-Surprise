import { motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { toggleSound } from '../store/surpriseSlice';

export default function SoundToggle() {
  const dispatch = useAppDispatch();
  const soundEnabled = useAppSelector((s) => s.surprise.soundEnabled);
  const currentPhase = useAppSelector((s) => s.surprise.currentPhase);

  if (currentPhase === 0) return null;

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileTap={{ scale: 0.88 }}
      onClick={() => dispatch(toggleSound())}
      className="fixed bottom-4 right-4 z-50 w-11 h-11 rounded-full flex items-center justify-center text-xl backdrop-blur-md border transition-all duration-300"
      style={{
        background: soundEnabled
          ? 'rgba(255, 215, 100, 0.15)'
          : 'rgba(255,255,255,0.05)',
        borderColor: soundEnabled
          ? 'rgba(255,215,100,0.4)'
          : 'rgba(255,255,255,0.1)',
        boxShadow: soundEnabled ? '0 0 14px rgba(255,215,100,0.2)' : 'none',
      }}
      aria-label={soundEnabled ? 'Mute music' : 'Play music'}
      title={soundEnabled ? 'Tap to mute' : 'Tap to play music'}
    >
      {soundEnabled ? '🎵' : '🔇'}
    </motion.button>
  );
}
