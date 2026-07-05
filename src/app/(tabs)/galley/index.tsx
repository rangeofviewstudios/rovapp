import { NavButton, Placeholder } from '@/components/kit';

// Cookbook + Events share this tab: both are "life around the work."
export default function Galley() {
  return (
    <Placeholder
      eyebrow="Galley"
      title="The community cookbook & ATL events."
      blurb="A crowd-sourced cookbook (chef of the moment, leave something in the fridge) and this weekend's Atlanta events. Past events hide themselves."
    >
      <NavButton href="/galley/recipe" label="A recipe" />
      <NavButton href="/galley/event" label="An event" />
    </Placeholder>
  );
}
