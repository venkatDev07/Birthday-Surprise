import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppDispatch } from '../hooks/redux';
import { setPhase } from '../store/surpriseSlice';
import { useConfetti } from '../hooks/useConfetti';
import GlassCard from './GlassCard';

const WIFE_NAME = import.meta.env.VITE_WIFE_NAME || 'Madhu';

const FUNNY_MSGS = [
  "Nice try 😏",
  "No option unavailable 😆",
  "System Error: Rejection not supported 😂",
  "Button.exe has crashed 💀",
  "ERROR 404: Rejection not found 🚫",
  "This button is allergic to negativity 😅",
  "Cannot compute. Try YES instead 🤖",
];

export default function Phase1() {
  const dispatch = useAppDispatch();
  const { fire, fireSides } = useConfetti();
  const [showLove, setShowLove] = useState(false);
  const [showQuestion, setShowQuestion] = useState(false);
  const [showBtns, setShowBtns] = useState(false);
  const [yesClicked, setYesClicked] = useState(false);
  const [noClickCount, setNoClickCount] = useState(0);
  const [funnyMsg, setFunnyMsg] = useState('');
  const [noPos, setNoPos] = useState({ top: '72%', left: '62%' });
  const noBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const t1 = setTimeout(() => setShowLove(true), 800);
    const t2 = setTimeout(() => setShowQuestion(true), 1600);
    const t3 = setTimeout(() => setShowBtns(true), 2200);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  const handleYes = () => {
    setYesClicked(true);
    fire();
    setTimeout(() => fireSides(), 300);
    setTimeout(() => dispatch(setPhase(2)), 1800);
  };

  const handleNoHover = () => {
    const x = 10 + Math.random() * 60;
    const y = 20 + Math.random() * 55;
    setNoPos({ top: `${y}%`, left: `${x}%` });
    setNoClickCount((c) => c + 1);
    setFunnyMsg(FUNNY_MSGS[noClickCount % FUNNY_MSGS.length]);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-5 text-center relative">
      <GlassCard className="w-full max-w-sm" delay={0}>
        <motion.div
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-6xl mb-4"
        >
          🎉
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-display text-5xl font-bold text-gold leading-tight mb-2"
          style={{ textShadow: '0 0 40px rgba(255,215,100,0.4)' }}
        >
          Happy Birthday<br />{WIFE_NAME}
        </motion.h1>

        <AnimatePresence>
          {showLove && (
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-3xl my-3"
            >
              I Love You ❤️
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showQuestion && !yesClicked && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-white/60 font-body text-base mb-4"
            >
              Do you love me? 😊
            </motion.p>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {yesClicked && (
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-2xl text-gold font-display mt-2"
            >
              Good choice ❤️
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showBtns && !yesClicked && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-4 justify-center mt-2"
            >
              <button
                onClick={handleYes}
                className="px-8 py-3 rounded-full bg-gradient-to-r from-gold to-amber-400 text-[#1a0a00] font-body font-semibold text-base shadow-lg shadow-gold/30 hover:scale-105 active:scale-95 transition-transform"
              >
                YES ❤️
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {funnyMsg && !yesClicked && (
          <motion.p
            key={funnyMsg}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gold text-xs italic mt-3 font-body min-h-[20px]"
          >
            {funnyMsg}
          </motion.p>
        )}
      </GlassCard>

      {/* Runaway NO button */}
      <AnimatePresence>
        {showBtns && !yesClicked && (
          <motion.button
            ref={noBtnRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, top: noPos.top, left: noPos.left }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            style={{ position: 'fixed', top: noPos.top, left: noPos.left }}
            onMouseEnter={handleNoHover}
            onTouchStart={handleNoHover}
            onClick={handleNoHover}
            className="px-7 py-3 rounded-full border border-white/20 text-white/50 font-body text-sm hover:bg-white/5 z-40 transition-colors"
          >
            NO 😒
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
