import { createSlice } from '@reduxjs/toolkit';
import { fetchTeachers, fetchTeacherById } from './operations.js';

const handlePending = state => {
  state.isLoading = true;
  state.error = null;
};

const handleRejected = (state, { payload }) => {
  state.isLoading = false;
  state.error = payload;
};

const loadFavorites = () => {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem('favorites_teachers') || '[]');
  } catch {
    return [];
  }
};

const saveFavorites = favorites => {
  try {
    localStorage.setItem('favorites_teachers', JSON.stringify(favorites));
  } catch {
    return false;
  }
};

const sliceTeachers = createSlice({
  name: 'teachers',
  initialState: {
    items: [],
    isLoading: false,
    error: null,
    page: 1,
    totalPages: 1,
    favorites: loadFavorites(),
    hasMore: true,
    selectedTeacher: null,
  },
  reducers: {
    addToFavorites(state, { payload: teacher }) {
      const inFavorites = state.favorites.some(
        favorite => favorite._id === teacher._id
      );
      if (!inFavorites) {
        state.favorites.push(teacher);
        saveFavorites(state.favorites);
      }
    },
    removeFromFavorites(state, { payload: teacherId }) {
      state.favorites = state.favorites.filter(
        favorite => favorite._id !== teacherId
      );
    },
    resetTeachers(state) {
      state.items = [];
      state.page = 1;
      state.totalPages = 1; // ← скидаємо
      state.hasMore = true; // ← обов’язково!
      state.error = null;
    },
    setFavorites(state, { payload }) {
      state.favorites = Array.isArray(payload) ? payload : [];
      saveFavorites(state.favorites);
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchTeachers.pending, handlePending)

      .addCase(fetchTeachers.fulfilled, (state, action) => {
        state.isLoading = false;

        const {
          items = [],
          totalPages = 1,
          page: payloadPage,
        } = action.payload || {};
        const page = Number(payloadPage ?? 1);

        if (page > 1) {
          const existingIds = new Set(state.items.map(teacher => teacher._id));
          const newTeachers = items.filter(
            teacher => !existingIds.has(teacher._id)
          );
          state.items = [...state.items, ...newTeachers];
        } else {
          state.items = items;
        }

        state.totalPages = totalPages;
        state.page = page;

        state.hasMore = page < totalPages && items.length > 0;
      })
      .addCase(fetchTeachers.rejected, handleRejected)
      .addCase(fetchTeacherById.fulfilled, (state, action) => {
        state.selectedTeacher = action.payload;
      });
  },
});

export const {
  addToFavorites,
  removeFromFavorites,
  resetTeachers,
  setFavorites,
} = sliceTeachers.actions;

export default sliceTeachers.reducer;
