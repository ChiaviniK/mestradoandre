import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { GameProvider } from '../context/GameContext';
import { Colors } from '../constants/Colors';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  return (
    <ThemeProvider value={DarkTheme}>
      <GameProvider>
        <Stack screenOptions={{ 
            headerStyle: { backgroundColor: Colors.surface }, 
            headerTintColor: Colors.textPrimary 
          }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="quiz/[id]" options={{ presentation: 'modal', title: 'Cenário Prático' }} />
        </Stack>
        <StatusBar style="light" />
      </GameProvider>
    </ThemeProvider>
  );
}
