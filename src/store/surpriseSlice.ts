import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SurpriseState, Phase } from '../types';

const initialState: SurpriseState = {
  currentPhase: 0,
  completedPhases: [],
  bugsFound: 0,
  puzzlesSolved: [false, false, false],
  memoryMatchDone: false,
  quotesRevealed: [],
  giftOpened: false,
  soundEnabled: true,
};

const surpriseSlice = createSlice({
  name: 'surprise',
  initialState,
  reducers: {
    setPhase(state, action: PayloadAction<Phase>) {
      state.currentPhase = action.payload;
      if (!state.completedPhases.includes(action.payload)) {
        state.completedPhases.push(action.payload);
      }
    },
    completePhase(state, action: PayloadAction<Phase>) {
      if (!state.completedPhases.includes(action.payload)) {
        state.completedPhases.push(action.payload);
      }
    },
    findBug(state) {
      if (state.bugsFound < 5) state.bugsFound += 1;
    },
    solvePuzzle(state, action: PayloadAction<number>) {
      state.puzzlesSolved[action.payload] = true;
    },
    setMemoryMatchDone(state) {
      state.memoryMatchDone = true;
    },
    revealQuote(state, action: PayloadAction<number>) {
      if (!state.quotesRevealed.includes(action.payload)) {
        state.quotesRevealed.push(action.payload);
      }
    },
    openGift(state) {
      state.giftOpened = true;
    },
    toggleSound(state) {
      state.soundEnabled = !state.soundEnabled;
    },
  },
});

export const {
  setPhase,
  completePhase,
  findBug,
  solvePuzzle,
  setMemoryMatchDone,
  revealQuote,
  openGift,
  toggleSound,
} = surpriseSlice.actions;

export default surpriseSlice.reducer;
