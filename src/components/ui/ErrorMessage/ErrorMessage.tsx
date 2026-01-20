import { Box, Typography } from '@mui/material';

export const ErrorMessage = () => {
  return (
    <Box
      display="flex"
      flexDirection="column"
      margin="auto"
      alignItems="center"
    >
      <Typography variant="h6" color="red">
        Ебейший караул! Произошла ошибка!!!
      </Typography>
    </Box>
  );
};
