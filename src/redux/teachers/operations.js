import axios from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';

axios.defaults.baseURL = 'https://firebase.google.com/';

export const fetchTeachers = createAsyncThunk(
  'teachers/fetchTeachers',
  async (
    {
      page = 1,
      totalPages = '',
      languages = '',
      levels = '',
      price = '',
      query = '',
    } = {},
    thunkAPI
  ) => {
    try {
      const response = await axios.get('/teachers', {
        params: {
          page,
          totalPages,
          languages,
          levels,
          price,
          query,
        },
      });
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || 'Error fetching teachers'
      );
    }
  }
);

export const fetchTeacherById = createAsyncThunk(
  'teachers/fetchTeacherById',
  async (_id, thunkAPI) => {
    try {
      const response = await axios.get(`/teachers/${_id}`);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
