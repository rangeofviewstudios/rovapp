import { DarkTheme, ThemeProvider } from 'expo-router';
import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { CtrlA, FontAssets } from '@/constants/theme';
import { AuthProvider, useAuth } from '@/lib/auth';

// Hold the native splash until fonts + the auth flag are both ready.
SplashScreen.preventAutoHideAsync();

// Dark-locked navigation theme so container / headers / cards are all the
// CTRL-A ground — no white flashes between screens.
const CtrlANavTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: CtrlA.ground,
    card: CtrlA.ground,
    text: CtrlA.paper,
    border: CtrlA.hair,
    primary: CtrlA.gold,
    notification: CtrlA.rose,
  },
};

export default function RootLayout() {
  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}

function RootNavigator() {
  const [fontsLoaded, fontError] = useFonts(FontAssets);
  const { isSubscribed } = useAuth();

  const ready = (fontsLoaded || !!fontError) && isSubscribed !== null;

  useEffect(() => {
    if (ready) SplashScreen.hideAsync().catch(() => {});
  }, [ready]);

  if (!ready) return null; // splash stays visible

  return (
    <ThemeProvider value={CtrlANavTheme}>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: CtrlA.ground },
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="(gate)" />
        <Stack.Screen name="(tabs)" />
        {/* Vantage escapes the tab bar — it presents full-screen as a modal. */}
        <Stack.Screen name="vantage" options={{ presentation: 'modal' }} />
      </Stack>
      <StatusBar style="light" />
    </ThemeProvider>
  );
}
