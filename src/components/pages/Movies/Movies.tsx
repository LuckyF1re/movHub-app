import AcroolCarousel, { AcroolSlideCard } from '@acrool/react-carousel';
import { Link, Stack } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

import { useMoviesQuery } from '../../../hooks/useMoviesQuery.tsx';
import { ErrorMessage } from '../../ui/ErrorMessage/ErrorMessage.tsx';
import { MoviesSkeleton } from './MoviesSkeleton.tsx';

export const Movies = () => {
  const {
    isLoading,
    hasError,
    responsePopular,
    responseBest,
    responseFilms,
    responseSerials,
    responseCartoons,
  } = useMoviesQuery();

  if (isLoading) {
    return <MoviesSkeleton />;
  }

  if (hasError) {
    return <ErrorMessage />;
  }

  const serializedDataForCarousel = data =>
    data.map(row => {
      return (
        <RouterLink key={row.id} to={`/movie/${row.kinopoiskId}`}>
          <AcroolSlideCard>
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '10px',
              }}
            >
              <img
                src={row.posterUrlPreview}
                alt={row.name || row.title}
                style={{
                  width: 'auto',
                  height: 'auto',
                  maxWidth: '100%',
                  maxHeight: '100%',
                  objectFit: 'contain',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.80)',
                }}
              />
            </div>
          </AcroolSlideCard>
        </RouterLink>
      );
    });

  const carouselArr = [
    {
      title: 'Популярные фильмы',
      url: '/popular',
      data: serializedDataForCarousel(responsePopular.data.items),
    },
    {
      title: 'Лучшие фильмы',
      url: '/best',
      data: serializedDataForCarousel(responseBest.data.items),
    },
    {
      title: 'Фильмы',
      url: '/films',
      data: serializedDataForCarousel(responseFilms.data.items),
    },
    {
      title: 'Сериалы',
      url: '/serials',
      data: serializedDataForCarousel(responseSerials.data.items),
    },
    {
      title: 'Мультфильмы',
      url: '/cartoons',
      data: serializedDataForCarousel(responseCartoons.data.items),
    },
  ];

  return (
    <div style={{ padding: '20px 0' }}>
      {carouselArr.map(item => {
        return (
          <div
            key={item.title}
            style={{
              marginBottom: '60px', // Большой отступ между блоками
              position: 'relative', // Для правильного позиционирования
            }}
          >
            {/* Заголовок */}
            <div
              style={{
                marginBottom: '20px',
                padding: '0 20px', // Отступы по бокам
                position: 'relative', // Чтобы был выше карусели
                zIndex: 2, // Поверх карусели
              }}
            >
              <Link
                variant="h4"
                component={RouterLink}
                to={item.url}
                sx={{
                  fontSize: '24px',
                  fontWeight: 'bold',
                  display: 'inline-block',
                  backgroundColor: 'background.paper', // Фон чтобы перекрыть
                  padding: '8px 16px',
                  borderRadius: '4px',
                }}
              >
                {item.title}
              </Link>
            </div>

            {/* Карусель */}
            <div
              style={{
                width: '100%',
                height: '400px', // Фиксированная высота
                position: 'relative',
                zIndex: 1,
              }}
            >
              <AcroolCarousel
                height="100%"
                data={item.data}
                isEnableAutoPlay={true}
                autoPlayTime={3000}
                isEnableNavButton
                slidesPerView={1}
                slidesPerGroup={1}
                breakpoints={{
                  375: {
                    isEnableAutoPlay: false,
                  },
                  768: {
                    slidesPerView: 5,
                  },
                }}
                style={{
                  padding: '0 20px', // Отступы по бокам для карусели
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
