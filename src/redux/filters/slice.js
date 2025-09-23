import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  languages: [],
  pricePerHour: '',
  levels: '',
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setFilters: (state, { payload }) => ({ ...state, ...payload }),

    resetFilters: () => initialState,
  },
});

export const { setFilters, resetFilters } = filtersSlice.actions;
export default filtersSlice.reducer;
