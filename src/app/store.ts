import { configureStore } from '@reduxjs/toolkit';

import { currentQueryReducer } from '../features/currentQuery-slice.ts';
import { searchQueryReducer } from '../features/searchCurrentQuery-slice.ts';
import { kinopoiskApi } from '../services/kinopoiskApi.ts';

export const store = configureStore({
  reducer: {
    [kinopoiskApi.reducerPath]: kinopoiskApi.reducer,
    currentQuery: currentQueryReducer,
    searchQuerySlice: searchQueryReducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(kinopoiskApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
