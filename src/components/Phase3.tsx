import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { setPhase, findBug as findBugAction } from '../store/surpriseSlice';
import GlassCard from './GlassCard';

const BUGS = [
  { id: 0, label: 'Button says "Submt"', desc: 'Submit form — broken label', icon: '🔲' },
  { id: 1, label: '"Lofin" instead of "Login"', desc: 'Spelling error on auth page', icon: '🔲' },
  { id: 2, label: 'Broken image 🖼️❌', desc: 'Logo not loading on homepage', icon: '🔲' },
  { id: 3, label: 'Date shows "2025" in 2026', desc: 'Hardcoded wrong year in footer', icon: '🔲' },
  { id: 4, label: 'Text overflows card', desc: 'Misaligned element breaks layout', icon: '🔲' },
];

const QA_CASES = [
  { expected: 'Husband gives surprise gift', actual: 'Husband built an entire website', note: 'PASS ✅ (Overachievement)' },
  { expected: 'One birthday wish', actual: 'Six phases of love delivered', note: 'PASS ✅' },
  { expected: 'Madhu smiles a little', actual: 'Madhu smiles non-stop', note: 'PASS ✅ (Critical Requirement Met)' },
  { expected: 'Good marriage', actual: 'The most amazing marriage', note: 'PASS ✅ (Beyond Expectations)' },
  { expected: 'Growing family', actual: 'Perfect little one on the way 👶', note: 'PASS ✅' },
];

export default function Phase3() {
  const dispatch = useAppDispatch();
  const bugsFound = useAppSelector((s) => s.surprise.bugsFound);
  const [foundIds, setFoundIds] = useState<number[]>([]);

  const handleFindBug = (id: number) => {
    if (foundIds.includes(id)) return;
    setFoundIds((prev) => [...prev, id]);
    dispatch(findBugAction());
  };

  return (
    <div className="flex flex-col items-center pt-16 pb-20 px-4 min-h-screen">
      <div className="w-full max-w-sm space-y-4">
        {/* Bug Hunt */}
        <GlassCard>
          <h2 className="font-display text-2xl text-gold mb-1">🐞 Bug Hunt Challenge</h2>
          <p className="text-white/50 text-sm font-body mb-4">You're a QA legend. Find all 5 bugs!</p>
          <div className="space-y-2">
            {BUGS.map((bug) => {
              const found = foundIds.includes(bug.id);
              return (
                <motion.div
                  key={bug.id}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleFindBug(bug.id)}
                  className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all duration-300 ${
                    found
                      ? 'border-mint/40 bg-mint/10 pointer-events-none'
                      : 'border-white/8 bg-white/[0.03] hover:border-rose/40 hover:bg-rose/5'
                  }`}
                >
                  <span className="text-xl flex-shrink-0">{found ? '✅' : bug.icon}</span>
                  <div>
                    <p className="text-sm font-body font-medium text-white/90">{bug.label}</p>
                    <p className="text-xs text-white/40 font-body">{bug.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
          <div className="mt-4 text-center">
            {bugsFound < 5 ? (
              <p className="text-gold text-sm font-body">Found: {bugsFound} / 5</p>
            ) : (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-mint font-body text-sm">
                🏆 Excellent QA Skills 😎 All bugs found!
              </motion.p>
            )}
          </div>
        </GlassCard>

        {/* QA Test Cases */}
        <GlassCard delay={0.2}>
          <h2 className="font-display text-2xl text-gold mb-1">📋 QA Test Report</h2>
          <p className="text-white/40 text-xs font-body mb-4">Official results — certified by your husband</p>
          <div className="space-y-3">
            {QA_CASES.map((tc, i) => (
              <div key={i} className="bg-white/[0.03] border border-gold/10 rounded-xl p-3 text-left">
                <p className="text-[10px] text-white/30 font-body mb-1">TEST CASE #{i + 1}</p>
                <p className="text-xs text-white/70 font-body"><span className="text-white/40">Expected:</span> {tc.expected}</p>
                <p className="text-xs text-white/70 font-body"><span className="text-white/40">Actual:</span> {tc.actual}</p>
                <p className="text-xs text-mint font-body font-medium mt-1">Status: {tc.note}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 text-center">
            <button
              onClick={() => dispatch(setPhase(4))}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-gold to-amber-400 text-[#1a0a00] font-body font-semibold text-sm shadow-lg shadow-gold/25 hover:scale-105 active:scale-95 transition-transform"
            >
              Next Phase 🏆
            </button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
