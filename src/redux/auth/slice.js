import { createSlice } from '@reduxjs/toolkit';
import {
  loginUser, // thunk логіну (Firebase SDK: signInWithEmailAndPassword)
  registerUser, // thunk реєстрації (Firebase SDK: createUserWithEmailAndPassword)
  logOut,
  refreshUser, // thunk, що читає поточного користувача (onAuthStateChanged або getIdToken)
  addToFavorite,
  removeFromFavorites,
} from './operations';

const initialState = {
  user: {
    uid: null,
    name: null,
    email: null,
    favorites: [],
  },

  error: null,
  isLoggedIn: false,
  isRefreshing: false,
};

const handlePending = state => {
  state.isRefreshing = true;
  state.error = null;
};

const handleRejected = (state, { payload }) => {
  state.isRefreshing = false;
  state.error = payload || 'Error';
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: builder =>
    builder
      // REGISTER
      .addCase(registerUser.pending, handlePending)
      .addCase(registerUser.fulfilled, (state, { payload }) => {
        state.user.uid = payload.uid || null;
        state.user.email = payload.email || null;
        state.user.name = payload.name || null;
        state.user.favorites = Array.isArray(payload.favorites)
          ? payload.favorites
          : [];
        state.isLoggedIn = true;
        state.isRefreshing = false;
        state.error = null;
      })
      .addCase(registerUser.rejected, handleRejected)

      // LOGIN
      .addCase(loginUser.pending, handlePending)
      .addCase(loginUser.fulfilled, (state, { payload }) => {
        state.user.uid = payload.uid || null;
        state.user.email = payload.email || null;
        state.user.name = payload.name || null;
        state.user.favorites = Array.isArray(payload.favorites)
          ? payload.favorites
          : [];
        state.isLoggedIn = true;
        state.isRefreshing = false;
        state.error = null;
      })
      .addCase(loginUser.rejected, handleRejected)

      // LOGOUT
      .addCase(logOut.pending, handlePending)
      .addCase(logOut.fulfilled, state => {
        state.user = { uid: null, name: null, email: null, favorites: [] };
        state.isLoggedIn = false;
        state.isRefreshing = false;
        state.error = null;
      })
      .addCase(logOut.rejected, handleRejected)

      // REFRESH (onAuthStateChanged)
      .addCase(refreshUser.pending, handlePending)
      .addCase(refreshUser.fulfilled, (state, { payload }) => {
        state.isRefreshing = false;
        if (!payload) {
          state.user = { uid: null, name: null, email: null, favorites: [] };
          state.isLoggedIn = false;
          state.error = null;
          return;
        }
        state.user.uid = payload.uid ?? state.user.uid;
        state.user.email = payload.email ?? state.user.email;
        state.user.name = payload.name ?? state.user.name;
        if (Array.isArray(payload.favorites)) {
          state.user.favorites = payload.favorites;
        }
        state.isLoggedIn = Boolean(payload.uid);
        state.error = null;
      })
      .addCase(refreshUser.rejected, handleRejected)

      // FAVORITES (локальне оновлення списку)
      .addCase(addToFavorite.pending, state => {
        state.error = null;
      })
      .addCase(addToFavorite.fulfilled, (state, { payload }) => {
        state.error = null;
        state.user.favorites = Array.isArray(payload) ? payload : [];
      })
      .addCase(addToFavorite.rejected, handleRejected)

      .addCase(removeFromFavorites.pending, state => {
        state.error = null;
      })
      .addCase(removeFromFavorites.fulfilled, (state, { payload }) => {
        state.error = null;
        state.user.favorites = Array.isArray(payload) ? payload : [];
      })
      .addCase(removeFromFavorites.rejected, handleRejected),
});

export default authSlice.reducer;
