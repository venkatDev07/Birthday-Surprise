import { AnimatePresence, motion } from 'framer-motion';
import { useAppSelector } from './hooks/redux';
import { useMusicManager } from './hooks/useMusicManager';
import FloatingHearts from './components/FloatingHearts';
import PhaseBar from './components/PhaseBar';
import SoundToggle from './components/SoundToggle';
import LoadingScreen from './components/LoadingScreen';
import Phase1 from './components/Phase1';
import Phase2 from './components/Phase2';
import Phase3 from './components/Phase3';
import Phase4 from './components/Phase4';
import Phase5 from './components/Phase5';
import Phase6 from './components/Phase6';

const PHASE_COMPONENTS: Record<number, React.ReactNode> = {
  0: <LoadingScreen />,
  1: <Phase1 />,
  2: <Phase2 />,
  3: <Phase3 />,
  4: <Phase4 />,
  5: <Phase5 />,
  6: <Phase6 />,
};

export default function App() {
  const currentPhase = useAppSelector((s) => s.surprise.currentPhase);
  const soundEnabled = useAppSelector((s) => s.surprise.soundEnabled);

  // 🎵 Music plays per phase, respects sound toggle
  useMusicManager(currentPhase, soundEnabled);

  return (
    <div
      className="min-h-screen font-body relative"
      style={{ background: 'radial-gradient(ellipse at top, #031525 0%, #010a14 60%, #000508 100%)' }}
    >
      <FloatingHearts />
      <PhaseBar />
      <SoundToggle />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentPhase}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="relative z-10"
        >
          {PHASE_COMPONENTS[currentPhase]}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
