import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppDispatch } from '../hooks/redux';
import { setPhase } from '../store/surpriseSlice';
import { useConfetti } from '../hooks/useConfetti';
import GlassCard from './GlassCard';

const WIFE_NAME = import.meta.env.VITE_WIFE_NAME || 'Madhu';

export default function Phase2() {
  const dispatch = useAppDispatch();
  const { fire, fireSides } = useConfetti();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [quizAnswered, setQuizAnswered] = useState(false);

  const handleReveal = () => {
    setStep(2);
    fire();
  };

  const handleQuiz = () => {
    setQuizAnswered(true);
    fireSides();
    setTimeout(() => dispatch(setPhase(3)), 1800);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-5 py-16 text-center">
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="w-full max-w-sm"
          >
            <GlassCard>
              <div className="text-5xl mb-5">🤔</div>
              <p className="font-display text-2xl text-white/80 mb-6 leading-snug">
                You thought today is only your birthday...
              </p>
              <button
                onClick={handleReveal}
                className="px-8 py-3 rounded-full border border-gold/40 text-gold font-body text-sm hover:bg-gold/5 transition-colors"
              >
                Continue ✨
              </button>
            </GlassCard>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-sm space-y-4"
          >
            <GlassCard gold>
              <motion.p
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
                className="text-white/70 font-body text-base mb-1"
              >
                But this year...
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                className="font-display text-2xl font-semibold text-rose mb-4 leading-snug"
              >
                You already received the most beautiful gift ❤️
              </motion.p>

              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="text-5xl my-3"
              >
                👣
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
                className="bg-rose/10 border border-rose/25 rounded-2xl p-4 mt-4"
              >
                <div className="text-3xl mb-2">💗</div>
                <p className="font-display text-xl font-semibold text-rose">6 Weeks and Growing</p>
                <p className="text-white/50 text-xs font-body mt-1">Tiny heartbeat. Infinite love.</p>

                <div className="flex flex-wrap gap-2 justify-center mt-3">
                  <span className="bg-gold/10 border border-gold/25 rounded-full px-3 py-1 text-gold text-xs font-body">
                    👑 Mom-to-Be
                  </span>
                  <span className="bg-mint/10 border border-mint/25 rounded-full px-3 py-1 text-mint text-xs font-body">
                    🏆 Future Supermom
                  </span>
                  <span className="bg-rose/10 border border-rose/20 rounded-full px-3 py-1 text-rose text-xs font-body">
                    ⭐ {WIFE_NAME}'s Year
                  </span>
                </div>
              </motion.div>
            </GlassCard>

            <GlassCard delay={0.3}>
              <p className="font-body text-white/80 text-base mb-4">
                Quick question: Who is the cutest person? 🥰
              </p>
              <div className="flex flex-col gap-2">
                {['Madhu 😍', 'Future Baby 👶', 'Both ❤️ (correct!)'].map((opt) => (
                  <button
                    key={opt}
                    onClick={handleQuiz}
                    disabled={quizAnswered}
                    className="px-5 py-2.5 rounded-xl border border-gold/25 text-white/80 font-body text-sm hover:bg-gold/5 hover:border-gold/50 transition-all disabled:opacity-50"
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {quizAnswered && (
                <motion.p
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="text-gold text-sm mt-3 font-body"
                >
                  ✅ Correct Answer: Both ❤️ Obviously!
                </motion.p>
              )}
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
