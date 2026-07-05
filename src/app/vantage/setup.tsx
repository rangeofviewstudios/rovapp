import { NavButton, Placeholder } from '@/components/kit';

export default function VantageSetup() {
  return (
    <Placeholder
      safe
      eyebrow="Session setup"
      title="How long, and with sound?"
      blurb="Choose a duration and whether ambient audio plays."
    >
      <NavButton href="/vantage/session" label="Begin session" />
    </Placeholder>
  );
}
