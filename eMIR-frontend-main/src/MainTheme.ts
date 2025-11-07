import "@mui/material/styles";
import { PaletteOptions, createTheme } from "@mui/material/styles";

//typescript doesn't allow easy custom color making.
//https://mui.com/material-ui/customization/palette/
declare module "@mui/material/styles" {
  interface Palette {
    accent?: Palette["primary"];
    filler?: Palette["primary"];
  }
  interface PaletteOptions {
    accent?: PaletteOptions["primary"];
    filler?: PaletteOptions["primary"];
  }
}

//the button component now can use the color:"accent" expression
declare module "@mui/material/Button" {
  interface ButtonPropsColorOverrides {
    accent: true;
  }
}

export enum ThemeMode {
  Light = "light",
  Dark = "dark",
}
const { palette } = createTheme();

const lightTheme: PaletteOptions = {
  primary: {
    main: "#F9972F",
  },
  secondary: {
    main: "#e3754f",
  },
  accent: palette.augmentColor({
    color: {
      main: "#DB6633",
    },
  }),
  filler: palette.augmentColor({
    color: {
      main: "#ffbf52",
    },
  }),
  text: {
    primary: "#BD8700",
    secondary: "#BD8700",
  },
  background: {
    default:"#e5e8e3",
  },
  success: {
    main: "#ffca42",
  }
};

const darkTheme: PaletteOptions = {
  primary: {
    main: "#D06E06",
  },
  secondary: {
    main: "#1c0a01", 
  },
  accent: palette.augmentColor({
    color: {
      main: "#CC5624",
    },
  }),
  filler: palette.augmentColor({
    color: {
      main: "#cc801f",
    },
  }),
  text: {
    primary: "#FFCA42",
    secondary: "#FFCA42",
  },
  success: {
    main: "#cfb52d",
  },
};

export const selectTheme = (mode: ThemeMode) => ({
  palette: {
    mode,
    ...(mode === ThemeMode.Light ? lightTheme : darkTheme),
  },
});
