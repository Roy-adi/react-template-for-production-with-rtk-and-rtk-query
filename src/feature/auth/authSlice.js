import { createSlice } from '@reduxjs/toolkit';

// No localStorage, no token storage — cookies handle it
const initialState = {
  user: null,
  isAuthenticated: false,
  isInitializing: true, // true until we've checked auth on app load
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.user = action.payload.user;
      state.isAuthenticated = true;
      state.isInitializing = false;
    },
    clearCredentials: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.isInitializing = false;
    },
    setInitialized: (state) => {
      state.isInitializing = false;
    },
  },
});

export const { setCredentials, clearCredentials, setInitialized } = authSlice.actions;

export const selectCurrentUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectIsInitializing = (state) => state.auth.isInitializing;

export default authSlice.reducer;