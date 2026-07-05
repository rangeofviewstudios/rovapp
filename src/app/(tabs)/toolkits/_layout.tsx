import { Stack } from 'expo-router';

import { StackHeaderOptions } from '@/constants/theme';

export default function ToolkitsStack() {
  return (
    <Stack screenOptions={StackHeaderOptions}>
      <Stack.Screen name="index" options={{ title: 'Toolkits' }} />
      <Stack.Screen name="category" options={{ title: 'Category' }} />
      <Stack.Screen name="pick" options={{ title: 'Pick' }} />
      <Stack.Screen name="guide" options={{ title: 'Guide' }} />
    </Stack>
  );
}
