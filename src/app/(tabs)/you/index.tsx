import { NavButton, Placeholder } from '@/components/kit';

export default function You() {
  return (
    <Placeholder
      eyebrow="You"
      title="Saved, sessions, settings."
      blurb="Saved picks, recipes and events; your Vantage session history; and settings."
    >
      <NavButton href="/vantage" label="◐  Enter Vantage" />
      <NavButton href="/you/settings" label="Settings" />
    </Placeholder>
  );
}
