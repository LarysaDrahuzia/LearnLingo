import { createSlice } from '@reduxjs/toolkit';
import {
  fetchTeachers,
  fetchTeacherById,
  fetchFavoriteTeachers,
} from './operations.js';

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
    totalPages: 1,
    hasMore: true,
    selectedTeacher: null,
  },
  reducers: {
    resetTeachers(state) {
      state.items = [];
      state.page = 1;
      state.totalPages = 1;
      state.hasMore = true;
      state.error = null;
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
          const existingIds = new Set(
            state.items.map(teacher => String(teacher._id))
          );
          const newTeachers = items.filter(
            teacher => !existingIds.has(String(teacher._id))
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
        state.isLoading = false;
        state.error = null;

        const id = String(action.payload?._id);
        if (id) {
          const idx = state.items.findIndex(t => String(t._id) === id);
          if (idx === -1) state.items.push(action.payload);
          else state.items[idx] = action.payload;
        }
      })
      .addCase(fetchFavoriteTeachers.pending, handlePending)
      .addCase(fetchFavoriteTeachers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = null;

        const favs = Array.isArray(action.payload) ? action.payload : [];
        if (!favs.length) return;

        const existing = new Map(state.items.map(t => [String(t._id), t]));
        for (const t of favs) {
          const id = String(t._id);
          existing.set(id, t);
        }
        state.items = Array.from(existing.values());
      })
      .addCase(fetchFavoriteTeachers.rejected, handleRejected);
  },
});

export const { resetTeachers } = sliceTeachers.actions;

export default sliceTeachers.reducer;
