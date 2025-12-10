import { configureStore } from '@reduxjs/toolkit';
import profileReducer from './slices/profileSlice';
import toastMessageReducer from './slices/toastMessageSlice';

export const store = configureStore({
  reducer: {
    profile: profileReducer,
    toastMessage: toastMessageReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
