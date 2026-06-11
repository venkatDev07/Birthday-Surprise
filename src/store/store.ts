import { configureStore } from '@reduxjs/toolkit';
import surpriseReducer from './surpriseSlice';

export const store = configureStore({
  reducer: {
    surprise: surpriseReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
