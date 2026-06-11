import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppDispatch } from '../hooks/redux';
import { setPhase, solvePuzzle, setMemoryMatchDone } from '../store/surpriseSlice';
import { useConfetti } from '../hooks/useConfetti';
import GlassCard from './GlassCard';

interface MemCard {
  id: number;
  emoji: string;
  pairId: number;
  flipped: boolean;
  matched: boolean;
}

const PAIRS = ['👰', '👨', '👶', '❤️', '🌟'];

function buildDeck(): MemCard[] {
  const cards = PAIRS.flatMap((e, i) => [
    { emoji: e, pairId: i },
    { emoji: e, pairId: i },
  ]);
  return cards
    .sort(() => Math.random() - 0.5)
    .map((c, idx) => ({ ...c, id: idx, flipped: false, matched: false }));
}

const FAMILY_STEPS = ['20%', '40%', '60%', '80%', '100%'];

export default function Phase5() {
  const dispatch = useAppDispatch();
  const { fire, fireSides } = useConfetti();

  // Use local state — avoids Redux timing issues for the "allSolved" gate
  const [p1solved, setP1solved] = useState(false);
  const [p2solved, setP2solved] = useState(false);
  const [memDone, setMemDone] = useState(false);

  const [deck, setDeck] = useState<MemCard[]>(buildDeck());
  const [selected, setSelected] = useState<number[]>([]);
  const [locked, setLocked] = useState(false);
  const [matchCount, setMatchCount] = useState(0);
  const [famStep, setFamStep] = useState(-1);
  const [showFinale, setShowFinale] = useState(false);

  const [p1wrong, setP1wrong] = useState(false);
  const [p2wrong, setP2wrong] = useState(false);

  // Track solved count ref to avoid stale closure in setTimeout
  const solvedRef = useRef({ p1: false, p2: false, mem: false });

  const checkAllSolved = (p1: boolean, p2: boolean, mem: boolean) => {
    if (p1 && p2 && mem) {
      setTimeout(() => setShowFinale(true), 4500); // after family loader
    }
  };

  useEffect(() => {
    if (memDone) {
      let i = 0;
      const iv = setInterval(() => {
        setFamStep(i);
        i++;
        if (i >= FAMILY_STEPS.length) {
          clearInterval(iv);
          checkAllSolved(solvedRef.current.p1, solvedRef.current.p2, true);
        }
      }, 800);
      return () => clearInterval(iv);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [memDone]);

  const handleP1Correct = () => {
    setP1solved(true);
    solvedRef.current.p1 = true;
    dispatch(solvePuzzle(1));
    fire();
    if (solvedRef.current.p2 && solvedRef.current.mem) setShowFinale(true);
  };

  const handleP2Correct = () => {
    setP2solved(true);
    solvedRef.current.p2 = true;
    dispatch(solvePuzzle(2));
    fire();
    if (solvedRef.current.p1 && solvedRef.current.mem) setShowFinale(true);
  };

  const flipCard = (id: number) => {
    if (locked) return;
    const card = deck.find((c) => c.id === id);
    if (!card || card.flipped || card.matched) return;

    const newSel = [...selected, id];
    setDeck((d) => d.map((c) => (c.id === id ? { ...c, flipped: true } : c)));
    setSelected(newSel);

    if (newSel.length === 2) {
      setLocked(true);
      const [a, b] = newSel.map((sid) => deck.find((c) => c.id === sid)!);
      setTimeout(() => {
        if (a.pairId === b.pairId) {
          setDeck((d) =>
            d.map((c) => (newSel.includes(c.id) ? { ...c, matched: true } : c))
          );
          const newCount = matchCount + 1;
          setMatchCount(newCount);
          fire();
          if (newCount === PAIRS.length) {
            setMemDone(true);
            solvedRef.current.mem = true;
            dispatch(setMemoryMatchDone());
            fireSides();
          }
        } else {
          setDeck((d) =>
            d.map((c) => (newSel.includes(c.id) ? { ...c, flipped: false } : c))
          );
        }
        setSelected([]);
        setLocked(false);
      }, 700);
    }
  };

  return (
    <div className="flex flex-col items-center pt-16 pb-20 px-4 min-h-screen">
      <div className="w-full max-w-sm space-y-4">

        {/* Puzzle 1 */}
        <GlassCard>
          <h2 className="font-display text-2xl text-gold mb-3">🧩 Puzzle 1 – Unscramble</h2>
          <div className="bg-gold/8 border border-gold/20 rounded-xl p-4 mb-4 text-center">
            <p className="font-display text-3xl font-bold text-gold tracking-[0.3em]">UOY EVOL I</p>
          </div>
          <p className="text-white/50 text-sm font-body mb-3">Unscramble the words above...</p>
          {!p1solved ? (
            <div className="flex flex-wrap gap-2 justify-center">
              {['LOVE YOU I', 'I LOVE YOU', 'YOU I LOVE'].map((opt) => (
                <button
                  key={opt}
                  onClick={() => {
                    if (opt === 'I LOVE YOU') {
                      handleP1Correct();
                    } else {
                      setP1wrong(true);
                      setTimeout(() => setP1wrong(false), 1200);
                    }
                  }}
                  className={`px-5 py-2 rounded-xl border font-body text-sm transition-all ${
                    opt === 'I LOVE YOU'
                      ? 'border-gold/40 text-gold hover:bg-gold/5'
                      : 'border-white/15 text-white/60 hover:border-rose/40'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          ) : (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-mint text-sm font-body text-center">
              ✅ Of course it's "I LOVE YOU"! Always. ❤️
            </motion.p>
          )}
          {p1wrong && <p className="text-rose text-xs font-body text-center mt-2">Try again! Think harder 😄</p>}
        </GlassCard>

        {/* Puzzle 2 */}
        <GlassCard delay={0.1}>
          <h2 className="font-display text-2xl text-gold mb-3">🧩 Puzzle 2 – Riddle</h2>
          <div className="bg-rose/8 border border-rose/20 rounded-xl p-4 mb-4">
            <p className="font-display text-base italic text-white/80 leading-relaxed">
              "I grow stronger every day.<br />
              I will kick one day.<br />
              I already stole your heart.<br />
              Who am I?"
            </p>
          </div>
          {!p2solved ? (
            <div className="flex flex-wrap gap-2 justify-center">
              {['Love', 'Our Baby 👶', 'Time'].map((opt) => (
                <button
                  key={opt}
                  onClick={() => {
                    if (opt === 'Our Baby 👶') {
                      handleP2Correct();
                    } else {
                      setP2wrong(true);
                      setTimeout(() => setP2wrong(false), 1200);
                    }
                  }}
                  className={`px-5 py-2 rounded-xl border font-body text-sm transition-all ${
                    opt === 'Our Baby 👶'
                      ? 'border-rose/40 text-rose hover:bg-rose/5'
                      : 'border-white/15 text-white/60'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          ) : (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-mint text-sm font-body text-center">
              ✅ Our baby — already the star of our world! 👶
            </motion.p>
          )}
          {p2wrong && <p className="text-rose text-xs font-body text-center mt-2">Hmm, try again! 😄</p>}
        </GlassCard>

        {/* Puzzle 3 Memory */}
        <GlassCard delay={0.2}>
          <h2 className="font-display text-2xl text-gold mb-1">🧩 Puzzle 3 – Memory Match</h2>
          <p className="text-white/40 text-sm font-body mb-4">Match the pairs! Tap two cards</p>
          <div className="grid grid-cols-5 gap-2 justify-items-center">
            {deck.map((card) => (
              <motion.div
                key={card.id}
                whileTap={{ scale: 0.92 }}
                onClick={() => flipCard(card.id)}
                className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl cursor-pointer transition-all duration-300 border ${
                  card.matched
                    ? 'border-mint/50 bg-mint/15'
                    : card.flipped
                    ? 'border-gold/50 bg-gold/10'
                    : 'border-white/15 bg-white/[0.04] hover:border-gold/30'
                }`}
              >
                <AnimatePresence mode="wait">
                  {(card.flipped || card.matched) ? (
                    <motion.span key="face" initial={{ scale: 0 }} animate={{ scale: 1 }}>
                      {card.emoji}
                    </motion.span>
                  ) : (
                    <motion.span key="back" className="text-white/20 text-lg">?</motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {memDone && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-5">
              <p className="text-white/60 text-sm font-body mb-2 text-center">Family Loading...</p>
              <div className="bg-gold/10 rounded-full h-2 overflow-hidden border border-gold/15">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: famStep >= 0 ? `${(famStep + 1) * 20}%` : '0%' }}
                  transition={{ duration: 0.6 }}
                  className="h-full bg-gradient-to-r from-gold to-rose rounded-full"
                />
              </div>
              <p className="text-gold text-sm font-body mt-2 text-center">
                {famStep >= 0 ? (famStep >= 4 ? '100% ❤️' : `${(famStep + 1) * 20}%`) : ''}
              </p>
            </motion.div>
          )}
        </GlassCard>

        {/* Grand Finale Button — appears after ALL 3 puzzles done */}
        <AnimatePresence>
          {showFinale && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, type: 'spring' }}
              className="text-center py-4"
            >
              <p className="text-white/50 text-sm font-body mb-3">🎊 All puzzles complete!</p>
              <button
                onClick={() => dispatch(setPhase(6))}
                className="px-10 py-4 rounded-full bg-gradient-to-r from-gold to-amber-400 text-[#1a0a00] font-body font-bold text-base shadow-[0_0_30px_rgba(255,215,100,0.4)] hover:scale-105 active:scale-95 transition-transform"
              >
                Grand Finale 🎆
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
