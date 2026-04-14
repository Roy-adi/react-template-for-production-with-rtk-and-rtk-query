import { apiSlice } from '../app/apiSlice';
import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../feature/auth/authSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [apiSlice.reducerPath]: apiSlice.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware)
});