import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { openGift } from '../store/surpriseSlice';
import { useConfetti } from '../hooks/useConfetti';
import GlassCard from './GlassCard';

const WIFE_NAME = import.meta.env.VITE_WIFE_NAME || 'Madhu';

const TIMELINE = [
  { id: 1, text: 'You entered my life... and made everything brighter.' },
  { id: 2, text: 'You became my best friend.' },
  { id: 3, text: 'My partner. My happiness.' },
  { id: 4, text: `And now... the mother of our baby ❤️` },
];

const ACHIEVEMENTS = [
  { icon: '💍', title: 'Amazing Wife', sub: 'Legendary Status — Max Level', color: 'text-gold' },
  { icon: '👶', title: 'Future Super Mom', sub: 'Unlocked — 6 Weeks and Counting', color: 'text-rose' },
  { icon: '⭐', title: 'My Forever Favorite Human', sub: 'Permanent. Cannot be uninstalled.', color: 'text-mint' },
];

export default function Phase6() {
  const dispatch = useAppDispatch();
  const { fire, fireSides } = useConfetti();
  const giftOpened = useAppSelector((s) => s.surprise.giftOpened);
  const [visible, setVisible] = useState<number[]>([]);
  const [achVisible, setAchVisible] = useState<number[]>([]);

  useEffect(() => {
    fire();
    TIMELINE.forEach((_, i) => {
      setTimeout(() => setVisible((v) => [...v, i]), i * 600 + 200);
    });
    ACHIEVEMENTS.forEach((_, i) => {
      setTimeout(() => setAchVisible((v) => [...v, i]), i * 400 + 2800);
    });
    setTimeout(() => fireSides(), 3600);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleOpenGift = () => {
    dispatch(openGift());
    fire();
    setTimeout(() => fireSides(), 300);
    setTimeout(() => fireSides(), 900);
  };

  return (
    <div className="flex flex-col items-center pt-16 pb-20 px-4 min-h-screen">
      <div className="w-full max-w-sm space-y-5">

        {/* Timeline */}
        <GlassCard>
          <div className="text-xs text-white/30 tracking-[0.2em] uppercase mb-5 font-body">Final Chapter</div>
          <div className="space-y-4">
            {TIMELINE.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: visible.includes(i) ? 1 : 0, x: visible.includes(i) ? 0 : -20 }}
                transition={{ duration: 0.6 }}
                className="flex items-start gap-3"
              >
                <div className="w-2.5 h-2.5 rounded-full bg-gold flex-shrink-0 mt-1.5 shadow-[0_0_8px_rgba(255,215,100,0.6)]" />
                <p className="font-display text-base text-white/85 leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Achievements */}
        <GlassCard delay={0.3}>
          <p className="text-xs text-gold/50 tracking-[0.2em] uppercase font-body mb-4 text-center">
            Greatest Achievement Unlocked
          </p>
          <p className="font-display text-3xl text-gold text-center mb-4">{WIFE_NAME} ❤️</p>
          <div className="space-y-3">
            {ACHIEVEMENTS.map((ach, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: achVisible.includes(i) ? 1 : 0, scale: achVisible.includes(i) ? 1 : 0.88 }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-3 bg-white/[0.03] border border-gold/15 rounded-xl p-3"
              >
                <span className="text-3xl">{ach.icon}</span>
                <div>
                  <p className={`font-body font-semibold text-sm ${ach.color}`}>{ach.title}</p>
                  <p className="text-white/40 text-xs font-body">{ach.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Love Letter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <GlassCard gold>
            <div className="text-4xl mb-4 text-center">🎂</div>
            <h2 className="font-display text-3xl text-gold text-center mb-4">
              Happy Birthday<br />{WIFE_NAME} ❤️
            </h2>
            <p className="font-display text-base text-white/80 text-center leading-loose">
              Thank you for every smile,<br />
              every laugh,<br />
              every sacrifice,<br />
              every dream,<br />
              and every moment.
            </p>
            <div className="w-16 h-px bg-gold/25 mx-auto my-5" />
            <p className="font-display text-base text-white/80 text-center leading-loose">
              I love you today,<br />
              tomorrow,<br />
              and forever.
            </p>
            <p className="font-display text-xl text-gold text-center mt-5">❤️ Forever Yours ❤️</p>
          </GlassCard>
        </motion.div>

        {/* Gift Box */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-center pb-4"
        >
          <AnimatePresence mode="wait">
            {!giftOpened ? (
              <motion.div key="btn" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <p className="text-white/40 text-sm font-body mb-4">One more thing...</p>
                <button
                  onClick={handleOpenGift}
                  className="px-8 py-3 rounded-full bg-gradient-to-r from-gold to-amber-400 text-[#1a0a00] font-body font-semibold shadow-lg shadow-gold/25 hover:scale-105 active:scale-95 transition-transform"
                >
                  One Last Surprise 🎁
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="reveal"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-7xl text-center"
                >
                  🎁
                </motion.div>
                <div className="bg-gradient-to-br from-gold/10 to-rose/10 border border-gold/25 rounded-2xl p-6">
                  <p className="font-display text-lg text-white/85 leading-relaxed mb-4 italic">
                    "The best chapters of our lives are still waiting ahead ❤️"
                  </p>
                  <div className="flex justify-center gap-4 text-4xl mb-3">👫 👶 🌟</div>
                  <div className="flex justify-center gap-2 text-2xl">❤️ 💛 💚 💙 💜</div>
                </div>
                <p className="font-display text-2xl text-gold">Happy Birthday {WIFE_NAME} ❤️</p>
                <p className="text-white/40 text-sm font-body">June 13 — A day the world got brighter</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
