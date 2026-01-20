import { ArrowBack, Language, Movie } from '@mui/icons-material';
import {
  Box,
  Button,
  ButtonGroup,
  CircularProgress,
  Grid,
  Link,
  Stack,
  Typography,
} from '@mui/material';
import { Link as RouterLink, useNavigate, useParams } from 'react-router-dom';

import {
  useGetFilmQuery,
  useGetSequelsAndPrequelsQuery,
  useGetStaffQuery,
} from '../../../services/kinopoiskApi.ts';
import { ErrorMessage } from '../../ui/ErrorMessage/ErrorMessage.tsx';
import { MovieCard } from '../../ui/MovieCard/MovieCard.tsx';
import { VideoPlayer } from '../../ui/VideoPlayer/VideoPlayer.tsx';

export const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const responseFilm = useGetFilmQuery(id);
  const responseSequelsAndPrequels = useGetSequelsAndPrequelsQuery(id);
  const responseStaff = useGetStaffQuery(id);

  if (
    responseFilm.isLoading ||
    responseSequelsAndPrequels.isLoading ||
    responseStaff.isLoading
  ) {
    return (
      <Box display="flex" justifyContent="center" margin="auto">
        <CircularProgress size="10rem"></CircularProgress>
      </Box>
    );
  }

  if (
    responseFilm.error ||
    // responseSequelsAndPrequels.error ||
    responseStaff.error
  ) {
    return <ErrorMessage />;
  }

  return (
    <>
      <Grid container spacing={2} sx={{ mt: { md: 2 } }}>
        <Grid size={{ md: 4, sm: 12 }}>
          <img
            src={responseFilm.data.posterUrl}
            alt={responseFilm.data.nameRu}
            width="100%"
          />
        </Grid>
        <Grid size={{ md: 6, sm: 12 }}>
          <Grid container>
            <Grid size={{ xs: 2 }}>
              <Button startIcon={<ArrowBack />} onClick={() => navigate(-1)} />
            </Grid>
            <Grid size={{ xs: 4 }} alignContent="center">
              <Typography variant="h5">{responseFilm.data.nameRu}</Typography>
            </Grid>
          </Grid>
          <Grid container>
            <Grid size={{ xs: 6 }}>
              <Typography>Год</Typography>
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Typography gutterBottom>{responseFilm.data.year}</Typography>
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Typography>Страна</Typography>
            </Grid>
            <Grid size={{ xs: 6 }}>
              {responseFilm.data.countries.map(({ country }) => (
                <Typography gutterBottom key={country}>
                  {country}
                </Typography>
              ))}
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Typography>Жанр</Typography>
            </Grid>
            <Grid size={{ xs: 6 }}>
              {responseFilm.data.genres.map(({ genre }) => (
                <Typography gutterBottom key={genre}>
                  {genre}
                </Typography>
              ))}
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Typography>Режиссер</Typography>
            </Grid>
            <Grid size={{ xs: 6 }}>
              {responseStaff.data
                .filter(el => el.professionText === 'Режиссеры')
                .map(({ nameRu }) => (
                  <Typography gutterBottom key={nameRu}>
                    {nameRu}
                  </Typography>
                ))}
            </Grid>

            <Grid size={{ xs: 6 }}>
              <Typography>Время</Typography>
            </Grid>
            <Grid size={{ xs: 6 }}>
              <Typography gutterBottom>
                {responseFilm.data.filmLength} мин.
              </Typography>
            </Grid>

            <Grid size={{ xs: 12 }}>
              <Typography>Описание:</Typography>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <Typography>
                {responseFilm.data.description
                  ? responseFilm.data.description
                  : 'Описание отсутствует'}
              </Typography>
            </Grid>
          </Grid>
        </Grid>
        <Grid size={{ md: 2, sm: 12 }}>
          <Typography variant="h6">В ролях:</Typography>
          {responseStaff.data
            .filter(el => el.professionText === 'Актеры')
            .slice(0, 10)
            .map(({ nameRu, staffId }) => (
              <div key={nameRu}>
                <Link
                  component={RouterLink}
                  to={`/actor/${staffId}`}
                  gutterBottom
                >
                  {nameRu}
                </Link>
              </div>
            ))}
        </Grid>
      </Grid>
      <Grid
        container
        spacing={2}
        sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
      >
        <Grid
          size={{ xs: 12 }}
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <ButtonGroup variant="outlined" size="small">
            <Button
              target="_blank"
              href={responseFilm.data.webUrl}
              endIcon={<Language />}
            >
              Кинопоиск
            </Button>
            <Button
              target="_blank"
              href={`https://www.imdb.com/title/${responseFilm.data.imdbId}`}
              endIcon={<Movie />}
            >
              IMDb
            </Button>
          </ButtonGroup>
        </Grid>

        <Grid
          sx={{
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Typography
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
            variant="h5"
          >
            Смотреть онлайн
          </Typography>
          <VideoPlayer />
        </Grid>
      </Grid>

      <Stack alignItems="center">
        <Typography variant="h6">Сиквелы и приквелы:</Typography>
        <Stack
          direction="row"
          flexWrap="wrap"
          justifyContent="center"
          spacing={2}
        >
          {responseSequelsAndPrequels.data
            ? responseSequelsAndPrequels.data.map(el => (
                <MovieCard key={el.id} movie={el} />
              ))
            : 'у выбранного фильма нет приквелов и сиквелов'}
        </Stack>
      </Stack>
    </>
  );
};
