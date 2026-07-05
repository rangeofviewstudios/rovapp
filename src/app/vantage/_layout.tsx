import { Stack } from 'expo-router';

// The focus space. No tab bar, headers hidden — chrome would break the spell.
export default function VantageStack() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
