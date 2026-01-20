import { useSelector } from 'react-redux';

import type { RootState } from '../app/store.ts';
import { TOP_LISTS } from '../constants.ts';
import { currentQuerySlice } from '../features/currentQuery-slice.ts';
import {
  useGetFilmsQuery,
  useGetFilmsTopQuery,
} from '../services/kinopoiskApi.ts';

export const useMoviesQuery = () => {
  const { countries, genreId, order, type, year, page } = useSelector(
    (state: RootState) => state.currentQuery,
  );

  const responsePopular = useGetFilmsTopQuery({
    type: TOP_LISTS[0].value,
    page: page,
  });

  const responseBest = useGetFilmsTopQuery({
    type: TOP_LISTS[1].value,
    page: page,
  });

  const responseFilms = useGetFilmsQuery({
    type: 'FILM',
    countries: countries,
    genreId: '1',
    order: order,
    year: year,
    page: page,
  });

  const responseSerials = useGetFilmsQuery({
    type: 'TV_SERIES',
    countries: countries,
    genreId: '1',
    order: order,
    year: year,
    page: page,
  });

  const responseCartoons = useGetFilmsQuery({
    type: 'FILM',
    countries: countries,
    genreId: '18',
    order: order,
    year: year,
    page: page,
  });

  const isLoading =
    responsePopular.isFetching ||
    responseBest.isFetching ||
    responseFilms.isFetching ||
    responseSerials.isFetching ||
    responseCartoons.isFetching;

  const hasError =
    responsePopular.error ||
    responseBest.error ||
    responseFilms.error ||
    responseSerials.error ||
    responseCartoons.error;

  return {
    isLoading,
    hasError,
    responsePopular,
    responseBest,
    responseFilms,
    responseSerials,
    responseCartoons,
  };
};
