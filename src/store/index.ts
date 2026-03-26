import { configureStore } from '@reduxjs/toolkit';

// reducers
import authReducer from './slices/authSlice';
import courseReducer from './slices/courseSlice';
import purchaseReducer from './slices/purchaseSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    course: courseReducer,
    purchase: purchaseReducer,
  },
  devTools: import.meta.env.DEV, // assuming you're using :contentReference[oaicite:0]{index=0}
});

// ─── Types (so TS stops complaining) ─────────────────────────

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;