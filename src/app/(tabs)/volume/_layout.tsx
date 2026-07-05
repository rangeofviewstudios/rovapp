import { Stack } from 'expo-router';

import { StackHeaderOptions } from '@/constants/theme';

export default function VolumeStack() {
  return (
    <Stack screenOptions={StackHeaderOptions}>
      <Stack.Screen name="index" options={{ title: 'Vol. 01' }} />
      <Stack.Screen name="feature" options={{ title: 'The Feature' }} />
      <Stack.Screen name="craft" options={{ title: 'Craft Note' }} />
      <Stack.Screen name="music" options={{ title: 'On Repeat' }} />
      <Stack.Screen name="closing" options={{ title: 'Closing Note' }} />
      <Stack.Screen name="archive" options={{ title: 'Archive' }} />
    </Stack>
  );
}
