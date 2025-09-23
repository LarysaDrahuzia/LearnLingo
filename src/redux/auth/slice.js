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
  token: null, // зберігай тут idToken ТІЛЬКИ якщо він реально потрібен для твого бекенду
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
        // очікуємо payload: { uid, email, name, idToken? }
        state.user.uid = payload.uid || null;
        state.user.email = payload.email || null;
        state.user.name = payload.name || null;
        if (payload.idToken) state.token = payload.idToken; // якщо ти повертаєш токен з thunk
        state.isLoggedIn = true;
        state.isRefreshing = false;
        state.error = null;
      })
      .addCase(registerUser.rejected, handleRejected)

      // LOGIN
      .addCase(loginUser.pending, handlePending)
      .addCase(loginUser.fulfilled, (state, { payload }) => {
        // очікуємо payload: { uid, email, name, idToken? }
        state.user.uid = payload.uid || null;
        state.user.email = payload.email || null;
        state.user.name = payload.name || null;
        if (payload.idToken) state.token = payload.idToken;
        state.isLoggedIn = true;
        state.isRefreshing = false;
        state.error = null;
      })
      .addCase(loginUser.rejected, handleRejected)

      // LOGOUT
      .addCase(logOut.pending, handlePending)
      .addCase(logOut.fulfilled, state => {
        // повертаємося до initialState
        state.user = { uid: null, name: null, email: null, favorites: [] };
        state.token = null;
        state.isLoggedIn = false;
        state.isRefreshing = false;
        state.error = null;
      })
      .addCase(logOut.rejected, handleRejected)

      // REFRESH (onAuthStateChanged)
      .addCase(refreshUser.pending, handlePending)
      .addCase(refreshUser.fulfilled, (state, { payload }) => {
        // очікуємо payload: null або { uid, email, name, favorites?, idToken? }
        state.isRefreshing = false;
        if (!payload) {
          state.user = { uid: null, name: null, email: null, favorites: [] };
          state.token = null;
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
        if (payload.idToken) state.token = payload.idToken;
        state.isLoggedIn = Boolean(payload.uid);
        state.error = null;

        // ⚠️ Не роби side-effects у ред’юсерах (типу axios.defaults...)
        // Якщо треба підставляти токен у axios — зроби інтерсептор або роби це всередині thunk.
      })
      .addCase(refreshUser.rejected, handleRejected)

      // FAVORITES (локальне оновлення списку)
      .addCase(addToFavorite.pending, handlePending)
      .addCase(addToFavorite.fulfilled, (state, { payload: id }) => {
        state.isRefreshing = false;
        state.error = null;
        if (!state.user.favorites) state.user.favorites = [];
        if (!state.user.favorites.includes(id)) state.user.favorites.push(id);
      })
      .addCase(addToFavorite.rejected, handleRejected)

      .addCase(removeFromFavorites.pending, handlePending)
      .addCase(removeFromFavorites.fulfilled, (state, { payload: id }) => {
        state.isRefreshing = false;
        state.error = null;
        state.user.favorites = (state.user.favorites || []).filter(
          x => x !== id
        );
      })
      .addCase(removeFromFavorites.rejected, handleRejected),
});

export default authSlice.reducer;
