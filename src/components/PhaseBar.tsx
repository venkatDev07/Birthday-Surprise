import { useAppSelector } from '../hooks/redux';

const PHASE_LABELS = ['', 'Love', 'Baby', 'QA', 'Quotes', 'Puzzles', 'Finale'];

export default function PhaseBar() {
  const { currentPhase, completedPhases } = useAppSelector((s) => s.surprise);

  if (currentPhase === 0) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-[#010a14]/90 backdrop-blur-md border-b border-gold/10 px-4 py-2 flex items-center gap-2">
      {[1, 2, 3, 4, 5, 6].map((p) => (
        <div key={p} className="flex items-center gap-1">
          <div
            className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${
              p === currentPhase
                ? 'bg-gold shadow-[0_0_8px_#FFD764] scale-125'
                : completedPhases.includes(p as any)
                ? 'bg-gold/70'
                : 'bg-white/10'
            }`}
          />
          {p === currentPhase && (
            <span className="text-[10px] text-gold/70 hidden sm:inline">{PHASE_LABELS[p]}</span>
          )}
        </div>
      ))}
      <span className="ml-auto text-[11px] text-white/30 font-body">
        Phase {currentPhase} of 6
      </span>
    </div>
  );
}
