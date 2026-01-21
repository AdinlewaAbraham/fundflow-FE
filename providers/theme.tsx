import React from 'react';
import { PaperProvider, MD3DarkTheme, MD3LightTheme, MD3Theme } from 'react-native-paper';
import { useColorScheme } from 'react-native';

const light = {
  colors: {
    primary: 'rgb(245, 207, 1)',
    onPrimary: 'rgb(255, 255, 255)',
    primaryLight: 'rgb(255, 249, 217)',
    primaryContainer: 'rgba(255, 247, 204, 0.5)',
    onPrimaryContainer: 'rgb(38, 26, 0)',
    secondary: 'rgb(107, 92, 63)',
    onSecondary: 'rgb(255, 255, 255)',
    secondaryContainer: 'rgb(245, 224, 187)',
    onSecondaryContainer: 'rgb(36, 26, 4)',
    tertiary: 'rgb(74, 101, 70)',
    onTertiary: 'rgb(255, 255, 255)',
    tertiaryContainer: 'rgb(204, 235, 196)',
    onTertiaryContainer: 'rgb(8, 32, 8)',
    error: 'rgb(186, 26, 26)',
    onError: 'rgb(255, 255, 255)',
    errorContainer: 'rgb(255, 218, 214)',
    onErrorContainer: 'rgb(65, 0, 2)',
    background: 'rgb(255, 255, 255)',
    onBackground: 'rgb(30, 27, 22)',
    surface: 'rgb(255, 255, 255)',
    onSurface: 'rgb(30, 27, 22)',
    surfaceVariant: 'rgb(237, 225, 207)',
    onSurfaceVariant: 'rgb(77, 70, 57)',
    outline: 'rgb(248, 189, 42)',
    outlineVariant: 'rgb(216, 218, 220)',
    shadow: 'rgb(0, 0, 0)',
    scrim: 'rgb(0, 0, 0)',
    inverseSurface: 'rgb(52, 48, 42)',
    inverseOnSurface: 'rgb(248, 239, 231)',
    inversePrimary: 'rgb(248, 189, 42)',
    elevation: {
      level0: 'transparent',
      level1: 'rgb(248, 243, 242)',
      level2: 'rgb(244, 238, 235)',
      level3: 'rgb(240, 233, 227)',
      level4: 'rgb(239, 232, 224)',
      level5: 'rgb(236, 228, 219)',
    },
    surfaceDisabled: 'rgb(222, 224, 227)',
    onSurfaceDisabled: 'rgb(162, 166, 170)',
    backdrop: 'rgba(54, 48, 36, 0.4)',
    muted: 'rgb(136, 136, 136)',
    onMuted: 'rgb(59, 47, 21)',
    mutedContainer: 'rgb(240, 240, 240)',
    onMutedContainer: 'rgb(245, 224, 187)',
    green: 'rgb(0, 196, 43)',
  },
};

const dark = {
  colors: {
    primary: 'rgb(245, 207, 1)',
    onPrimary: 'rgb(255, 255, 255)',
    primaryLight: 'rgb(255, 249, 217)',
    primaryContainer: 'rgba(255, 247, 204, 0.5)',
    onPrimaryContainer: 'rgb(38, 26, 0)',
    secondary: 'rgb(107, 92, 63)',
    onSecondary: 'rgb(255, 255, 255)',
    secondaryContainer: 'rgb(245, 224, 187)',
    onSecondaryContainer: 'rgb(36, 26, 4)',
    tertiary: 'rgb(74, 101, 70)',
    onTertiary: 'rgb(255, 255, 255)',
    tertiaryContainer: 'rgb(204, 235, 196)',
    onTertiaryContainer: 'rgb(8, 32, 8)',
    error: 'rgb(186, 26, 26)',
    onError: 'rgb(255, 255, 255)',
    errorContainer: 'rgb(255, 218, 214)',
    onErrorContainer: 'rgb(65, 0, 2)',
    background: 'rgb(255, 255, 255)',
    onBackground: 'rgb(30, 27, 22)',
    surface: 'rgb(255, 255, 255)',
    onSurface: 'rgb(30, 27, 22)',
    surfaceVariant: 'rgb(237, 225, 207)',
    onSurfaceVariant: 'rgb(77, 70, 57)',
    outline: 'rgb(248, 189, 42)',
    outlineVariant: 'rgb(216, 218, 220)',
    shadow: 'rgb(0, 0, 0)',
    scrim: 'rgb(0, 0, 0)',
    inverseSurface: 'rgb(52, 48, 42)',
    inverseOnSurface: 'rgb(248, 239, 231)',
    inversePrimary: 'rgb(248, 189, 42)',
    elevation: {
      level0: 'transparent',
      level1: 'rgb(248, 243, 242)',
      level2: 'rgb(244, 238, 235)',
      level3: 'rgb(240, 233, 227)',
      level4: 'rgb(239, 232, 224)',
      level5: 'rgb(236, 228, 219)',
    },
    surfaceDisabled: 'rgb(222, 224, 227)',
    onSurfaceDisabled: 'rgb(162, 166, 170)',
    backdrop: 'rgba(54, 48, 36, 0.4)',
    muted: 'rgb(136, 136, 136)',
    onMuted: 'rgb(59, 47, 21)',
    mutedContainer: 'rgb(240, 240, 240)',
    onMutedContainer: 'rgb(245, 224, 187)',
    green: 'rgb(0, 196, 43)',
  },
};

export type Theme = MD3Theme & {
  colors: { [K in keyof MD3Theme['colors']]: MD3Theme['colors'][K] } & {
    muted: string;
    onMuted: string;
    mutedContainer: string;
    onMutedContainer: string;
    primaryLight: string;
    green: string;
  };
};

function ThemeProvider({ children }: { children: React.ReactNode }): React.JSX.Element {
  const colorScheme = useColorScheme();
  const paperTheme: Theme =
    colorScheme === 'dark' ? { ...MD3DarkTheme, colors: dark.colors } : { ...MD3LightTheme, colors: light.colors };

  return <PaperProvider theme={paperTheme}>{children}</PaperProvider>;
}

export default ThemeProvider;
