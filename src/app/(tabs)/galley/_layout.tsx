import { Stack } from 'expo-router';

import { StackHeaderOptions } from '@/constants/theme';

export default function GalleyStack() {
  return (
    <Stack screenOptions={StackHeaderOptions}>
      <Stack.Screen name="index" options={{ title: 'Galley' }} />
      <Stack.Screen name="recipe" options={{ title: 'Recipe' }} />
      <Stack.Screen name="event" options={{ title: 'Event' }} />
    </Stack>
  );
}
