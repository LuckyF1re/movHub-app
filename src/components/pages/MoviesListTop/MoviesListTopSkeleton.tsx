import { Skeleton, Stack } from '@mui/material';
import React from 'react';

export const MoviesListTopSkeleton = () => {
  return (
    <>
      <Skeleton
        animation="wave"
        variant="rectangular"
        height="32px"
        width="200px"
        sx={{ mt: 2, mb: 2 }}
      />
      <Stack direction="row" justifyContent="center" flexWrap="wrap">
        {Array(15)
          .fill(null)
          .map((el, index) => (
            <React.Fragment key={index}>
              <Stack flexGrow="column">
                <Skeleton
                  animation="wave"
                  variant="rectangular"
                  height="322px"
                  width="215px"
                />

                <Skeleton animation="wave" variant="text" width="120px" />
                <Skeleton animation="wave" variant="text" width="120px" />
              </Stack>
            </React.Fragment>
          ))}
      </Stack>
    </>
  );
};
