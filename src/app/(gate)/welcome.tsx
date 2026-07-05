import { Placeholder, NavButton } from '@/components/kit';

// The pitch screen: what CTRL-A is, before the gate.
export default function Welcome() {
  return (
    <Placeholder
      safe
      eyebrow="CTRL-A"
      title="A monthly field guide for working creatives."
      blurb="Read this month's volume. Stay for the toolkits, the galley, and a room to focus in. New volume every month."
    >
      <NavButton href="/login" label="Enter" />
    </Placeholder>
  );
}
