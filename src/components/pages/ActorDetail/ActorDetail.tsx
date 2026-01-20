import { ArrowBack } from '@mui/icons-material';
import {
  Box,
  Button,
  CircularProgress,
  Grid,
  Link,
  Stack,
  Typography,
} from '@mui/material';
import { Link as RouterLink, useNavigate, useParams } from 'react-router-dom';

import { useGetStaffByIdQuery } from '../../../services/kinopoiskApi.ts';
import { ErrorMessage } from '../../ui/ErrorMessage/ErrorMessage.tsx';

export const ActorDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data, isLoading, error } = useGetStaffByIdQuery(id);
  console.log(data);

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" margin="auto">
        <CircularProgress size="8rem" />
      </Box>
    );
  }

  if (error) return <ErrorMessage />;

  return (
    <>
      <Grid container spacing={4} pt={1}>
        <Grid size={{ xs: 12, md: 4 }}>
          <img
            src={data.posterUrl}
            alt={data.nameRu}
            style={{ width: '100%' }}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 8 }}>
          <Stack flexDirection="row">
            <Button
              startIcon={<ArrowBack />}
              onClick={() => navigate(-1)}
              color="primary"
            ></Button>
            <Stack flexDirection="column">
              <Typography variant="h5">{data.nameRu}</Typography>
              <Typography>{data.nameEn}</Typography>
            </Stack>
          </Stack>
          <Typography gutterBottom variant="h5">
            Об актёре:
          </Typography>
          <Grid container>
            <Grid size={{ xs: 6 }}>
              <Typography>Карьера:</Typography>
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Typography>{data.profession}</Typography>
            </Grid>

            <Grid size={{ xs: 6 }}>
              <Typography>Рост:</Typography>
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Typography>{data.growth}</Typography>
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Typography>Дата рождения:</Typography>
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Typography>
                {data.birthday} ({data.age} лет)
              </Typography>
            </Grid>

            <Grid size={{ xs: 6 }}>
              <Typography>Всего фильмов:</Typography>
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Typography>{data.films.length}</Typography>
            </Grid>

            <Grid size={{ xs: 6 }}>
              <Typography gutterBottom>Факты:</Typography>
            </Grid>
            <Grid size={{ xs: 12 }}>
              {data.facts.map((fact, index) => (
                <Typography key={fact} gutterBottom>
                  {index + 1}. {fact}
                </Typography>
              ))}
            </Grid>
          </Grid>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Typography variant="h5">Фильмы:</Typography>
        </Grid>
      </Grid>
      <Stack>
        {data.films
          .filter(
            (item, index, self) =>
              index === self.findIndex(el => el.filmId === item.filmId),
          )
          .map((film, index) => (
            <Stack
              key={film.filmId}
              flexDirection="row"
              justifyContent="space-between"
            >
              <Typography>{index + 1}</Typography>
              <Link
                component={RouterLink}
                to={`/movie/${film.filmId}`}
                sx={{ flexGrow: 1, textAlign: 'left', ml: 3 }}
              >
                {film.nameRu ? film.nameRu : film.nameEn}
              </Link>
              <Typography>{film.rating ? film.rating : '—'}</Typography>
            </Stack>
          ))}
      </Stack>
    </>
  );
};
