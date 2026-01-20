import { Stack, Typography } from '@mui/material';

export const Footer = () => {
  return (
    <Stack
      component="footer"
      sx={{
        paddingTop: 4,
        paddingBottom: 4,
        flexDirection: { sm: 'row' },
        justifyContent: { sm: 'space-between' },
        alignItems: { sm: 'center' },
        marginTop: 'auto',
      }}
    >
      <Typography variant="body2" color="textSecondary">
        &copy; {new Date().getFullYear()} &laquo;MovHub&raquo; 18+ <br />
        Данный сайт создан исключительно в обучающих целях и не пытается кого-то
        оскорбить. <br />
        Все права принадлежат правообладателям.
      </Typography>
      <Typography variant="h4" color="primary.main">
        MovHub
      </Typography>
    </Stack>
  );
};
