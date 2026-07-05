import { router } from 'expo-router';

import { NavButton, Placeholder } from '@/components/kit';
import { CloseButton } from '@/components/close-button';

// World select — "the belt." v1 target is the fallback: one drifting
// gradient world + one looping track + a timer. Built last (Phase 4).
export default function VantageWorldSelect() {
  return (
    <Placeholder
      safe
      eyebrow="Vantage"
      title="Pick a world."
      blurb="Root · Sacral · Heart · Third Eye · Crown. A focus space: color, sound, and a timer."
    >
      <NavButton href="/vantage/setup" label="Enter a world" />
      <CloseButton onPress={() => router.back()} label="Close" />
    </Placeholder>
  );
}
