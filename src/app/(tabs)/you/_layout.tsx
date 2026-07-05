import { Stack } from 'expo-router';

import { StackHeaderOptions } from '@/constants/theme';

export default function YouStack() {
  return (
    <Stack screenOptions={StackHeaderOptions}>
      <Stack.Screen name="index" options={{ title: 'You' }} />
      <Stack.Screen name="settings" options={{ title: 'Settings' }} />
    </Stack>
  );
}
