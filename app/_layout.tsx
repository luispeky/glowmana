import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
      {/* Tela inicial: login */}
      <Stack.Screen name="login" />
      {/* Tela de cadastro */}
      <Stack.Screen name="register" />
      {/* Grupo de abas após login */}
      <Stack.Screen name="(tabs)" />
    </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
  
}
