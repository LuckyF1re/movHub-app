import { createTheme, ThemeProvider } from '@mui/material';
import React, {
  createContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

type ThemeMode = 'light' | 'dark';

type ColorModeContextType = {
  mode: ThemeMode;
  toggleColorMode: () => void;
};

type ToggleColorModeProps = {
  children: ReactNode;
};

export const ColorModeContext = createContext<ColorModeContextType>({
  mode: 'dark',
  toggleColorMode: () => {},
});

export const ToggleColorMode: React.FC<ToggleColorModeProps> = ({
  children,
}) => {
  const [mode, setMode] = useState<ThemeMode>('dark');

  const theme = createTheme({ palette: { mode } });

  useEffect(() => {
    const modeFromLocalStorage = localStorage.getItem('theme') as ThemeMode;
    if (modeFromLocalStorage) {
      setMode(modeFromLocalStorage);
    } else {
      localStorage.setItem('theme', 'dark');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', mode);
  }, [mode]);

  const toggleColorMode = () => {
    setMode(prevState => (prevState === 'light' ? 'dark' : 'light'));
  };

  return (
    <ColorModeContext.Provider value={{ mode, toggleColorMode }}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ColorModeContext.Provider>
  );
};
