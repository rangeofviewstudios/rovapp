import { router } from 'expo-router';

import { CloseButton } from '@/components/close-button';
import { Placeholder } from '@/components/kit';

export default function VantageComplete() {
  return (
    <Placeholder
      safe
      eyebrow="Complete"
      title="Session saved."
      blurb="A summary saved to your history, feeding the You tab."
    >
      {/* Dismiss the whole Vantage modal back to where it was launched. */}
      <CloseButton onPress={() => router.dismissAll()} label="Done" />
    </Placeholder>
  );
}
