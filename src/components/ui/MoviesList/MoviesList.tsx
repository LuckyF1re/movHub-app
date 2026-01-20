import { Link, Pagination, Stack, Typography } from '@mui/material';

import { MovieCard } from '../MovieCard/MovieCard.tsx';

export const MoviesList = props => {
  const { movies, totalPages, page, setPage } = props;

  // Защита от undefined/empty массива
  if (!movies || movies.length === 0) {
    return (
      <Typography variant="h6" align="center" sx={{ py: 4 }}>
        Нет фильмов для отображения
      </Typography>
    );
  }

  return (
    <>
      <Stack direction="row" justifyContent="center" flexWrap="wrap">
        {movies.map(movie => (
          <MovieCard key={movie.kinopoiskId} movie={movie} />
        ))}
      </Stack>
      <Stack alignItems="center">
        <Pagination
          count={totalPages}
          color="primary"
          variant="outlined"
          shape="rounded"
          size="large"
          page={page}
          onChange={(_, value) => setPage(value)}
        />
      </Stack>
    </>
  );
};
