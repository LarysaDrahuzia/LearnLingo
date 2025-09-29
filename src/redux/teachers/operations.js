import axios from 'axios';
import { createAsyncThunk } from '@reduxjs/toolkit';

const RTDB_ROOT =
  'https://learnlingo-e308d-default-rtdb.europe-west1.firebasedatabase.app';
const TEACHERS_URL = `${RTDB_ROOT}/learnlingo/v1/teachers.json`;
const LIMIT = 4;

// нормалізація під назви полів
const normalize = (t = {}, fallbackId) => {
  const price_per_hour = t.price_per_hour ?? t.pricePerHour ?? 0;
  const lessons_done = t.lessons_done ?? t.lessonsDone ?? 0;
  const avatar_url = t.avatar_url ?? t.avatarUrl ?? '';
  const lesson_info = t.lesson_info ?? t.lessonInfo ?? t.about ?? '';

  return {
    _id: t._id ?? t.id ?? fallbackId ?? '',
    name: t.name ?? '',
    surname: t.surname ?? '',
    languages: Array.isArray(t.languages) ? t.languages : [],
    levels: Array.isArray(t.levels) ? t.levels : [],
    rating: Number(t.rating ?? 0),

    // snake_case (для існуючої картки)
    price_per_hour,
    lessons_done,
    avatar_url,
    lesson_info,

    // camelCase 
    pricePerHour: Number(price_per_hour),
    lessonsDone: Number(lessons_done),
    avatarUrl: avatar_url,
    lessonInfo: lesson_info,

    conditions: Array.isArray(t.conditions) ? t.conditions : [],
    reviews: Array.isArray(t.reviews) ? t.reviews : [],
    experience: t.experience ?? '',
  };
};

// Витягуємо короткий код рівня з "B1 Intermediate" → "B1"
const shortLevel = s =>
  (String(s || '').match(/^(A1|A2|B1|B2|C1|C2)/i)?.[1] || '').toUpperCase();

export const fetchTeachers = createAsyncThunk(
  'teachers/fetchTeachers',
  async (
    {
      page = 1,
      languages = [],
      levels = '',
      pricePerHour = '',
      limit = LIMIT,
    } = {},
    { rejectWithValue }
  ) => {
    try {
      // 1) забираємо колекцію
      const { data } = await axios.get(TEACHERS_URL);
      let all = Array.isArray(data)
        ? data.filter(Boolean)
        : Object.values(data || {});

      // 2) ФІЛЬТРИ
      if (languages.length) {
        const need = languages.map(s => String(s).toLowerCase());
        all = all.filter(t => {
          const have = (t.languages || []).map(s => String(s).toLowerCase());
          return need.every(l => have.includes(l)); // AND; для OR -> some()
        });
      }

      if (levels) {
        const need = shortLevel(levels);
        all = all.filter(
          t =>
            Array.isArray(t.levels) &&
            t.levels.some(lv => shortLevel(lv) === need)
        );
      }

      if (pricePerHour !== '' && pricePerHour != null) {
        const p = Number(pricePerHour);
        all = all.filter(t => Number(t.pricePerHour ?? t.price_per_hour) === p);
      }

      // 3) ПАГІНАЦІЯ
      const L = Number(limit) || LIMIT;
      const currentPage = Number(page) || 1;
      const totalPages = Math.max(1, Math.ceil(all.length / L));
      const start = (currentPage - 1) * L;
      const items = all.slice(start, start + L);

      return { items, page: currentPage, totalPages };
    } catch (e) {
      return rejectWithValue(e?.message || 'Error fetching teachers');
    }
  }
);

export const fetchTeacherById = createAsyncThunk(
  'teachers/fetchTeacherById',
  async (id, thunkAPI) => {
    try {
      const { data } = await axios.get(TEACHERS_URL);
      const arr = Array.isArray(data) ? data : [];
      const found = arr.find(
        (t, i) =>
          t?._id === id || t?.id === id || `${t.name || 'teacher'}-${i}` === id
      );
      if (!found) throw new Error('Teacher not found');
      return normalize(found);
    } catch (e) {
      return thunkAPI.rejectWithValue(e.message || 'Failed to fetch teacher');
    }
  }
);

export const fetchFavoriteTeachers = createAsyncThunk(
  'teachers/fetchFavoriteTeachers',
  async (_, { getState, rejectWithValue }) => {
    try {
      const fav = getState().auth?.user?.favorites || [];
      const want = new Set(fav.map(String));
      if (want.size === 0) return [];

      const { data } = await axios.get(TEACHERS_URL);
      const arr = Array.isArray(data)
        ? data.filter(Boolean)
        : Object.values(data || {});

      const normalized = arr.map((t, i) =>
        normalize(t, `${t?.id ?? t?._id ?? t?.name ?? 'teacher'}-${i}`)
      );

      return normalized.filter(t => want.has(String(t._id)));
    } catch (e) {
      return rejectWithValue(e?.message || 'Failed to load favorite teachers');
    }
  }
);
