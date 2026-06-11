export type Phase = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface SurpriseState {
  currentPhase: Phase;
  completedPhases: Phase[];
  bugsFound: number;
  puzzlesSolved: boolean[];
  memoryMatchDone: boolean;
  quotesRevealed: number[];
  giftOpened: boolean;
  soundEnabled: boolean;
}

export interface MemoryCard {
  id: number;
  emoji: string;
  pairId: number;
  flipped: boolean;
  matched: boolean;
}

export interface BugItem {
  id: number;
  label: string;
  description: string;
  found: boolean;
}

export interface QuoteItem {
  id: number;
  text: string;
  reveal: string;
}

export interface QATestCase {
  id: number;
  expected: string;
  actual: string;
  status: string;
}
