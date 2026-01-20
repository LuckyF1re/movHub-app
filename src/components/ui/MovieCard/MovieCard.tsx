import { Box, Link, Rating, Stack, Tooltip, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

import styles from './MovieCard.module.css';

export const MovieCard = props => {
  const { movie } = props;

  return (
    <Stack>
      <RouterLink to={`/movie/${movie.kinopoiskId}`}>
        <img
          src={movie.posterUrlPreview}
          alt={movie.nameRu}
          className={styles.img}
        />
      </RouterLink>
      <Link
        component={RouterLink}
        to={`/movie/${movie.kinopoiskId}`}
        textAlign="center"
        sx={{ width: '200px' }}
      >
        {movie.nameRu ? movie.nameRu : movie.nameEn}
      </Link>
      {movie.ratingKinopoisk && (
        <Stack alignItems="center">
          <Tooltip title={`${movie.ratingKinopoisk} / 10`}>
            <Box>
              <Rating
                name="read-only"
                readOnly
                value={movie.ratingKinopoisk / 2}
                precision={0.25}
              />
            </Box>
          </Tooltip>
        </Stack>
      )}
    </Stack>
  );
};
