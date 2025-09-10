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

const sliceTeachers = createSlice({
  name: 'teachers',
  initialState: {
    items: [],
    isLoading: false,
    error: null,
    page: 1,
    favorites: [],
  },
  reducers: {
    addToFavorites(state, action) {
      if (
        !state.favorites.some(teacher => teacher._id === action.payload._id)
      ) {
        state.favorites.push(action.payload);
      }
    },
    removeFromFavorites(state, action) {
      state.favorites = state.favorites.filter(
        teacher => teacher._id !== action.payload
      );
    },
    resetTeachers(state) {
      state.items = [];
      state.page = 1;
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchTeachers.pending, handlePending)

      .addCase(fetchTeachers.fulfilled, (state, action) => {
        state.isLoading = false;

        const { teachers, totalPages } = action.payload;
        const page = Number(action.payload.page);

        if (page > 1) {
          const existingIds = new Set(state.items.map(teacher => teacher._id));
          const newTeachers = teachers.filter(
            teacher => !existingIds.has(teacher._id)
          );
          state.items = [...state.items, ...newTeachers];
        } else {
          state.items = teachers;
        }

        // state.totalTeachers = totalTeachers;
        state.totalPages = totalPages;
        state.page = page;
        // state.hasMore = page < totalPages;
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
  resetCars, // ← додали для скидання, якщо фільтри міняються
} = sliceTeachers.actions;

export default sliceTeachers.reducer;
