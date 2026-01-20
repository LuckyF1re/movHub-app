import { ArrowBack } from '@mui/icons-material';
import { Button, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { TOP_LISTS } from '../../../constants.ts';
import { useGetFilmsTopQuery } from '../../../services/kinopoiskApi.ts';
import { ErrorMessage } from '../../ui/ErrorMessage/ErrorMessage.tsx';
import { MoviesList } from '../../ui/MoviesList/MoviesList.tsx';
import { MoviesListTopSkeleton } from './MoviesListTopSkeleton.tsx';

export const MoviesListTop = () => {
  const location = useLocation();
  const [page, setPage] = useState(1);
  const movieType = TOP_LISTS.find(el => el.url === location.pathname);
  const navigate = useNavigate();

  const { data, error, isLoading } = useGetFilmsTopQuery({
    type: movieType?.value,
    page: page,
  });

  useEffect(() => {
    setPage(1);
  }, [location]);

  if (error) return <ErrorMessage />;

  if (isLoading) return <MoviesListTopSkeleton />;

  return (
    <>
      <Stack flexDirection="row" sx={{ mt: 2, mb: 2 }}>
        <Button startIcon={<ArrowBack />} onClick={() => navigate(-1)} />
        <Typography variant="h4">{movieType?.title}</Typography>
      </Stack>
      <MoviesList
        movies={data.items}
        totalPages={data.totalPages}
        page={page}
        setPage={setPage}
      />
    </>
  );
};
