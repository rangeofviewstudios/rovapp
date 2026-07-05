import { NavButton, Placeholder } from '@/components/kit';

// Emphasis #1. Evergreen libraries versioned by month, not owned by a volume.
export default function ToolkitsHub() {
  return (
    <Placeholder
      eyebrow="Toolkits"
      title="What we reach for."
      blurb="Three living libraries — Music, Web Dev, Design — refreshed each month."
    >
      <NavButton href="/toolkits/category" label="Music" />
      <NavButton href="/toolkits/category" label="Web Dev" />
      <NavButton href="/toolkits/category" label="Design" />
    </Placeholder>
  );
}
