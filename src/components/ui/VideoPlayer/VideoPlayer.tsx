import { Box, CircularProgress } from '@mui/material';
import classNames from 'classnames';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { useGetVideosQuery } from '../../../services/kinopoiskApi.ts';

export const VideoPlayer = () => {
  const { id } = useParams();

  const responseVideo = useGetVideosQuery(id);

  if (responseVideo.isLoading) {
    return (
      <Box display="flex" justifyContent="center" margin="auto">
        <CircularProgress size="10rem"></CircularProgress>
      </Box>
    );
  }

  console.log(responseVideo.data);

  return (
    <div>
      <h4>Данная функция находится в процессе разработки...</h4>
      <p>Трейлер к фильму можете посмотреть по ссылке:</p>

      {responseVideo.data.items.length > 0 ? (
        <a href={responseVideo.data.items[0].url} target="_blank">
          {responseVideo.data.items[0].url}
        </a>
      ) : (
        'Доступа к трейлеру нет по техническим причинам :('
      )}
    </div>
  );
};
