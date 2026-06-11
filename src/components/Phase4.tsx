import { motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { setPhase, revealQuote } from '../store/surpriseSlice';
import GlassCard from './GlassCard';

const WIFE_NAME = import.meta.env.VITE_WIFE_NAME || 'Madhu';

const QUOTES = [
  { id: 0, text: 'A strong woman stands up for herself. A stronger woman stands up for everyone else.' },
  { id: 1, text: 'She remembered who she was and the game changed.' },
  { id: 2, text: 'Independent women create their own sunshine.' },
  { id: 3, text: 'Behind every successful woman is herself.' },
  { id: 4, text: 'She is both the storm and the calm — fierce, tender, unstoppable.' },
];

export default function Phase4() {
  const dispatch = useAppDispatch();
  const revealed = useAppSelector((s) => s.surprise.quotesRevealed);

  return (
    <div className="flex flex-col items-center pt-16 pb-20 px-4 min-h-screen">
      <div className="w-full max-w-sm">
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="text-center mb-6"
        >
          <h2 className="font-display text-3xl text-gold">✨ She Is Extraordinary</h2>
          <p className="text-white/40 text-sm font-body mt-1">Tap each card to reveal a message</p>
        </motion.div>

        <div className="space-y-3">
          {QUOTES.map((q, i) => {
            const isRevealed = revealed.includes(q.id);
            return (
              <motion.div
                key={q.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.12 }}
                onClick={() => dispatch(revealQuote(q.id))}
                className={`border rounded-2xl p-4 cursor-pointer transition-all duration-400 ${
                  isRevealed
                    ? 'border-gold/40 bg-gold/[0.06]'
                    : 'border-white/8 bg-white/[0.03] hover:border-gold/25 hover:bg-gold/[0.03]'
                }`}
              >
                <p className="font-display text-base italic text-white/85 leading-relaxed">
                  "{q.text}"
                </p>
                <motion.p
                  initial={false}
                  animate={{ opacity: isRevealed ? 1 : 0, y: isRevealed ? 0 : 6 }}
                  transition={{ duration: 0.4 }}
                  className="text-gold text-sm font-body italic mt-2"
                >
                  This reminds me of you ❤️
                </motion.p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
          className="text-center py-8"
        >
          <p className="font-display text-xl text-gold mb-5">
            You inspire me every day, {WIFE_NAME}.
          </p>
          <button
            onClick={() => dispatch(setPhase(5))}
            className="px-8 py-3 rounded-full bg-gradient-to-r from-gold to-amber-400 text-[#1a0a00] font-body font-semibold text-sm shadow-lg shadow-gold/25 hover:scale-105 active:scale-95 transition-transform"
          >
            Continue to Puzzles 🧩
          </button>
        </motion.div>
      </div>
    </div>
  );
}
