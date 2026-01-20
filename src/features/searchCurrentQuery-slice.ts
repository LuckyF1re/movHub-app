import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  countries: '',
  genreId: '',
  order: 'NUM_VOTE',
  type: '',
  year: '',
  page: 1,
  keyword: '',
};

export const searchQuerySlice = createSlice({
  name: 'currentQuerySlice',
  initialState,
  reducers: {
    // somethink dark side
    setSearchQuery: (state, action) => ({
      ...state,
      ...action.payload,
    }),
  },
});

export const { setSearchQuery } = searchQuerySlice.actions;

export const searchQueryReducer = searchQuerySlice.reducer;
