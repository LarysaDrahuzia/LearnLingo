import { configureStore, combineReducers } from '@reduxjs/toolkit';
import filtersReducer from './filters/slice.js';
import teachersReducer from './teachers/slice.js';
import authReducer from './auth/slice.js';

import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
// за замовчуванням використовує localStorage
import storage from 'redux-persist/lib/storage';

const rootPersistConfig = {
  key: 'root',
  storage,
  whitelist: ['favorites'], // тільки favorites буде збережено
};

const rootReducer = combineReducers({
  teachers: teachersReducer,
  filters: filtersReducer,
  auth: authReducer,
});

const persistedReducer = persistReducer(rootPersistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
