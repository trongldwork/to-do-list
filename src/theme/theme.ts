import type { ThemeOptions } from '@mui/material/styles';
import { createTheme } from '@mui/material/styles';


export const themeOptions: ThemeOptions = {
  palette: {
    mode: 'light',
    primary: {
      main: '#e853a7',
    },
    secondary: {
      main: '#53e893',
    },
    info: {
      main: '#de53e8',
    },
    error: {
      main: '#e8535d',
    },
    warning: {
      main: '#e89353',
    },
    success: {
      main: '#a7e853',
    },
  },
  typography: {
    button: {
      letterSpacing: '0.15em',
    },
  },
};

export const theme = createTheme(themeOptions);