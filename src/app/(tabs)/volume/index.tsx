import { NavButton, Placeholder } from '@/components/kit';

// The front door. In v1 this becomes the current volume's cover + TOC.
export default function VolumeHome() {
  return (
    <Placeholder
      eyebrow="This month"
      title="The cover goes here."
      blurb="Volume home: cover + table of contents. The monthly drop is the heartbeat everything else refreshes around."
    >
      <NavButton href="/volume/feature" label="Deep feature" />
      <NavButton href="/volume/craft" label="Craft note" />
      <NavButton href="/volume/music" label="On Repeat" />
      <NavButton href="/volume/closing" label="Closing note" />
      <NavButton href="/volume/archive" label="Archive" />
      <NavButton href="/vantage" label="◐  Enter Vantage" />
    </Placeholder>
  );
}
